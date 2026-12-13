const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
let server, browser, page;
const pageErrors = [];

test.before(async () => {
  server = http.createServer((req, res) => {
    if (req.url === "/" || req.url === "/index.html") {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(html);
      return;
    }
    res.writeHead(404);
    res.end("Not found");
  });
  await new Promise(resolve => server.listen(4173, "127.0.0.1", resolve));
  browser = await chromium.launch({ headless: true });
  page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
  await page.locator(".toolcard").first().waitFor();
});

test.after(async () => {
  if (browser) await browser.close();
  if (server) await new Promise(resolve => server.close(resolve));
});

test("all 50 tool cards open a real tool interface", async () => {
  const cards = page.locator(".toolcard");
  assert.equal(await cards.count(), 50);
  for (let i = 0; i < 50; i++) {
    await cards.nth(i).click();
    assert.equal(await page.locator("#toolview").evaluate(el => el.classList.contains("active")), true);
    const text = await page.locator("#workarea").innerText();
    assert.ok(text.trim().length > 0, "Tool " + i + " rendered an empty work area");
    assert.ok(!text.includes("This tool is being prepared."), "Tool " + i + " is not implemented");
    await page.locator("#back").click();
    await page.locator(".toolcard").first().waitFor();
  }
  assert.deepEqual(pageErrors, []);
});

test("percentage, GST, discount and time calculators return expected values", async () => {
  await page.locator("#search").fill("Percentage Calculator");
  await page.locator(".toolcard").first().click();
  await page.locator("#a").fill("20");
  await page.locator("#b").fill("500");
  await page.locator("#c").fill("25");
  await page.locator("#d").fill("100");
  await page.getByRole("button", { name: "Calculate" }).click();
  let output = await page.locator("#out").innerText();
  assert.match(output, /20% of 500 = 100/);
  assert.match(output, /25\.00%/);
  await page.locator("#d").fill("0");
  await page.getByRole("button", { name: "Calculate" }).click();
  assert.match(await page.locator("#out").innerText(), /Total must not be zero/);

  await page.locator("#back").click();
  await page.locator("#search").fill("GST Calculator");
  await page.locator(".toolcard").first().click();
  await page.locator("#amt").fill("1000");
  await page.locator("#rate").fill("18");
  await page.getByRole("button", { name: "Calculate" }).click();
  output = await page.locator("#out").innerText();
  assert.match(output, /GST: ₹180\.00/);
  assert.match(output, /Total: ₹1180\.00/);

  await page.locator("#back").click();
  await page.locator("#search").fill("Discount Calculator");
  await page.locator(".toolcard").first().click();
  await page.locator("#amt").fill("1000");
  await page.locator("#rate").fill("20");
  await page.getByRole("button", { name: "Calculate" }).click();
  output = await page.locator("#out").innerText();
  assert.match(output, /You save: 200\.00/);
  assert.match(output, /Final price: 800\.00/);

  await page.locator("#back").click();
  await page.locator("#search").fill("Time Duration Calculator");
  await page.locator(".toolcard").first().click();
  await page.locator("#t1").fill("23:30");
  await page.locator("#t2").fill("01:15");
  await page.getByRole("button", { name: "Calculate" }).click();
  assert.match(await page.locator("#out").innerText(), /1 hours 45 minutes/);
});

test("Wi-Fi QR escapes reserved characters in SSID and password", async () => {
  await page.locator("#back").click();
  await page.locator("#search").fill("Wi-Fi QR Generator");
  await page.locator(".toolcard").first().click();
  await page.locator("#ssid").fill("Home;Guest:WiFi");
  await page.locator("#pass").fill("pa:ss;word,foo");
  await page.evaluate(() => {
    window.__qrPayload = null;
    window.QRCode = function (_element, options) { window.__qrPayload = options.text; };
  });
  await page.getByRole("button", { name: "Generate QR" }).click();
  const payload = await page.evaluate(() => window.__qrPayload);
  assert.equal(payload, "WIFI:T:WPA;S:Home\\;Guest\\:WiFi;P:pa\\:ss\\;word\\,foo;H:false;;");
});

test("mobile layout has no horizontal overflow and browser back restores the listing", async () => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.locator("#back").click();
  await page.locator("#search").fill("");
  await page.locator(".toolcard").first().click();
  await page.goBack();
  await page.locator("#listing").waitFor({ state: "visible" });
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth
  }));
  assert.ok(dimensions.content <= dimensions.viewport, JSON.stringify(dimensions));
});


test("image resizer processes an uploaded image and downloads the result", async () => {
  // Start from a known listing state; earlier tests may leave a tool view active.
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
  await page.locator(".toolcard").first().waitFor();
  await page.locator("#search").fill("Image Resizer");
  await page.locator(".toolcard").first().click();
  // Generate a valid PNG fixture in Chromium instead of relying on a
  // hand-copied 1×1 PNG whose decoder compatibility can vary.
  await page.evaluate(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 4; canvas.height = 4;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#315EE8"; ctx.fillRect(0, 0, 4, 4);
    canvas.toBlob(blob => {
      const file = new File([blob], "tiny.png", { type: "image/png" });
      const transfer = new DataTransfer();
      transfer.items.add(file);
      const input = document.querySelector("#file");
      input.files = transfer.files;
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }, "image/png");
  });
  await page.waitForFunction(() => {
    const output = document.querySelector("#out")?.textContent || "";
    return output.startsWith("Loaded ") || output.startsWith("Something went wrong:");
  }, null, { timeout: 10000 });
  assert.match(await page.locator("#out").innerText(), /^Loaded /);
  await page.locator("#preview").waitFor({ state: "visible" });
  await page.locator("#width").fill("2");
  await page.locator("#height").fill("2");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Process image" }).click();
  const download = await downloadPromise;
  assert.equal(download.suggestedFilename(), "toolwise-image.jpg");
});

test("PDF merge combines two uploaded PDFs into a download", async () => {
  // Reset instead of relying on the previous test to leave the app on its listing.
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
  await page.locator(".toolcard").first().waitFor();
  await page.locator("#search").fill("Merge PDF");
  await page.locator(".toolcard").first().click();
  await page.waitForFunction(() => !!window.PDFLib, null, { timeout: 15000 });
  const pdfArrays = await page.evaluate(async () => {
    const output = [];
    for (let i = 0; i < 2; i++) {
      const pdf = await window.PDFLib.PDFDocument.create();
      pdf.addPage();
      output.push(Array.from(await pdf.save()));
    }
    return output;
  });
  const files = pdfArrays.map((bytes, i) => ({
    name: "sample-" + i + ".pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from(bytes)
  }));
  await page.locator("#file").setInputFiles(files);
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Process PDF" }).click();
  const download = await downloadPromise;
  assert.equal(download.suggestedFilename(), "merged.pdf");
});

test("oversized image uploads are rejected and clear the previous selection", async () => {
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
  await page.locator("#search").fill("Image Resizer");
  await page.locator(".toolcard").first().click();
  const oversized = { name: "too-large.png", mimeType: "image/png", buffer: Buffer.alloc(20 * 1024 * 1024 + 1) };
  await page.locator("#file").setInputFiles(oversized);
  await page.waitForFunction(() => /20 MB or smaller/.test(document.querySelector("#out")?.textContent || ""));
  assert.match(await page.locator("#out").innerText(), /20 MB or smaller/);
  assert.equal(await page.locator("#preview").count(), 0);
});

test("PDF page ranges reject reversed, malformed and out-of-range input", async () => {
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
  await page.locator("#search").fill("Split PDF");
  await page.locator(".toolcard").first().click();
  await page.waitForFunction(() => !!window.PDFLib, null, { timeout: 15000 });
  await page.locator("#file").waitFor({ state: "visible" });
  const bytes = await page.evaluate(async () => {
    const pdf = await window.PDFLib.PDFDocument.create();
    pdf.addPage(); pdf.addPage(); pdf.addPage();
    return Array.from(await pdf.save());
  });
  const pdfInput = page.locator("#file");
  await pdfInput.setInputFiles({ name: "three-pages.pdf", mimeType: "application/pdf", buffer: Buffer.from(bytes) });
  assert.equal(await pdfInput.evaluate(input => input.files.length), 1, "PDF fixture must be attached before processing");
  for (const [value, expected] of [["3-1", /ascending order/], ["1,,2", /empty page-range/], ["1-4", /between 1 and 3/], ["one", /page numbers and ranges/]]) {
    await page.locator("#pages").fill(value);
    assert.equal(await pdfInput.evaluate(input => input.files.length), 1, "PDF selection must remain attached before every page-range validation");
    assert.equal(await page.locator("#go").evaluate(button => typeof button.onclick === "function"), true, "PDF processing handler must be attached");
    await page.getByRole("button", { name: "Process PDF" }).click();
    await page.waitForFunction(pattern => new RegExp(pattern).test(document.querySelector("#out")?.innerText || ""), expected.source, { timeout: 5000 });
    assert.match(await page.locator("#out").innerText(), expected);
  }
});

test("tool cards are native buttons and open with the keyboard", async () => {
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
  const first = page.locator(".toolcard").first();
  assert.equal(await first.evaluate(el => el.tagName), "BUTTON");
  await first.focus();
  assert.equal(await first.evaluate(el => el.matches(":focus-visible")), true);
  await page.keyboard.press("Enter");
  assert.equal(await page.locator("#toolview").evaluate(el => el.classList.contains("active")), true);
});
