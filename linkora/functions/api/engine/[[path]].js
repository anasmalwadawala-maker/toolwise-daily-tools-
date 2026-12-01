const PREFIX = "/api/engine";
const MAX_REQUEST_BYTES = 10_000;

function json(message, status) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

// Enforce the body limit while reading. Checking Content-Length alone is not
// sufficient because chunked requests may omit that header.
async function readLimitedBody(request, limit) {
  if (!request.body) return new Uint8Array();

  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > limit) {
        await reader.cancel("Request body exceeds configured limit.");
        throw new RangeError("Request is too large.");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return body;
}

export async function onRequest({ request, env }) {
  const backendValue = env.LINKORA_BACKEND_URL;
  const apiKey = env.LINKORA_API_KEY;
  if (!backendValue || !apiKey) {
    return json("LINKORA's download engine is not connected yet.", 503);
  }

  let backend;
  try {
    backend = new URL(backendValue);
  } catch {
    return json("Download engine configuration is invalid.", 503);
  }
  if (backend.protocol !== "https:" || backend.username || backend.password || backend.pathname !== "/") {
    return json("Download engine must use a secure HTTPS address.", 503);
  }

  const incoming = new URL(request.url);
  const path = incoming.pathname.slice(PREFIX.length);
  const allowedPath =
    path === "/info" ||
    path === "/downloads" ||
    /^\/downloads\/[a-f0-9]{32}$/i.test(path) ||
    /^\/downloads\/[a-f0-9]{32}\/(file|cancel|retry)$/i.test(path);
  if (!allowedPath) return json("Unknown download-engine endpoint.", 404);
  if (request.method !== "GET" && request.method !== "POST") {
    return json("Method not allowed.", 405);
  }

  let body;
  if (request.method === "POST") {
    const contentType = (request.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    if (contentType !== "application/json") {
      return json("Only JSON requests are accepted.", 415);
    }
    const declaredLength = request.headers.get("content-length");
    if (declaredLength !== null) {
      const parsedLength = Number(declaredLength);
      if (!Number.isSafeInteger(parsedLength) || parsedLength < 0 || parsedLength > MAX_REQUEST_BYTES) {
        return json("Request is too large or has an invalid Content-Length.", 413);
      }
    }
    try {
      body = await readLimitedBody(request, MAX_REQUEST_BYTES);
    } catch (error) {
      if (error instanceof RangeError) return json("Request is too large.", 413);
      return json("The request body could not be read.", 400);
    }
  }

  const target = new URL("/api" + path + incoming.search, backend.origin);
  const headers = new Headers();
  headers.set("X-LINKORA-API-KEY", apiKey);
  if (request.method === "POST") headers.set("content-type", "application/json");
  const accept = request.headers.get("accept");
  if (accept) headers.set("accept", accept);

  try {
    const upstream = await fetch(target.toString(), {
      method: request.method,
      headers,
      body,
      redirect: "manual",
    });
    const responseHeaders = new Headers();
    for (const name of ["content-type", "content-length", "content-disposition", "cache-control"]) {
      const value = upstream.headers.get(name);
      if (value) responseHeaders.set(name, value);
    }
    responseHeaders.set("cache-control", "no-store");
    return new Response(upstream.body, {
      status: upstream.status,
      headers: responseHeaders,
    });
  } catch {
    return json("The download engine could not be reached. Please try again later.", 502);
  }
}
