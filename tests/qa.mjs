import { readFileSync } from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const match = html.match(/const tools = (\[[\s\S]*?\n\]);/);
assert.ok(match, "Tool registry must exist");
assert.match(html, /<button class="toolcard" type="button"[^>]*aria-label="Open \$\{t\[0\]\}"/, "Tool cards must be native keyboard-operable buttons with accessible names");
assert.match(html, /\.toolcard:focus-visible[^}]*outline:[^}]+}/, "Interactive cards must expose visible keyboard focus");
const tools = vm.runInNewContext(match[1]);
assert.equal(tools.length, 50, "Exactly 50 tools must be preserved");
assert.equal(new Set(tools.map(t => t[0])).size, 50, "Tool names must be unique");
const expected = ["PDF", "Image", "Text", "Calculators", "Creator & SEO"];
assert.deepEqual([...new Set(tools.map(t => t[1]))].sort(), [...expected].sort());
for (const category of expected) {
  assert.equal(tools.filter(t => t[1] === category).length, 10, category + " must contain 10 tools");
  assert.ok(tools.filter(t => t[1] === category).every(t => t[2].trim()), category + " descriptions must be present");
}

const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
assert.ok(scripts.length, "Application script must exist");
new vm.Script(scripts.at(-1)[1], { filename: "index.html:inline-script" });

for (const cdn of [
  "https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"
]) assert.ok(html.includes(cdn), "Pinned dependency missing: " + cdn);

for (const phrase of [
  "Total must not be zero.",
  "GST rate from 0 to 100.",
  "discount from 0 to 100%.",
  "Number.isSafeInteger(a)",
  "Choose both times.",
  "const wifiEscape=value=>String(value).replace",
  "MAX_UPLOAD_BYTES=20*1024*1024",
  "MAX_IMAGE_PIXELS=40000000",
  "Page ranges must be in ascending order"
]) assert.ok(html.includes(phrase), "Expected validation/escaping fix missing: " + phrase);

for (const color of ["#101B35", "#315EE8", "#F4F5F1", "#D7F36C", "#647188"])
  assert.ok(html.toLowerCase().includes(color.toLowerCase()), "Brand color missing: " + color);

assert.match(html, /@media\(max-width:850px\)/, "Tablet layout breakpoint missing");
assert.match(html, /@media\(max-width:480px\)/, "Mobile layout breakpoint missing");
assert.match(html, /function buildTool\(n\)[\s\S]*?w\.innerHTML="";/, "Each tool must clear stale controls before registering new handlers");
const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert.ok(jsonLd, "JSON-LD structured data must exist");
const structured = JSON.parse(jsonLd[1]);
assert.equal(structured["@context"], "https://schema.org");
assert.ok(structured["@graph"].some(item => item["@type"] === "SoftwareApplication"));
assert.ok(structured["@graph"].some(item => item["@type"] === "FAQPage"));
assert.equal((html.match(/<details>/g) || []).length, 5, "Five visible answer-first FAQs must be present");

console.log("PASS: 50 unique tools, 5 categories × 10, inline JS syntax, pinned libraries, validation patches, brand palette and responsive breakpoints, valid SoftwareApplication and FAQPage JSON-LD, and five visible FAQs.");
