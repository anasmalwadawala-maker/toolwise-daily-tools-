const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");

(async () => {
  const html = fs.readFileSync("index.html", "utf8");
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.route("https://**/*", route => route.abort());
    await page.setContent(html, { waitUntil: "domcontentloaded" });
    const open = async name => { const title = await page.evaluate(name => { if (typeof openTool !== "function") throw new Error("Tool UI did not initialise"); openTool(name, false); return document.querySelector("#toolTitle")?.textContent; }, name); assert.equal(title, name, `Could not open ${name}`); };
    const calculate = () => page.locator("#go").click();
    const output = () => page.locator("#out").innerText();

    // Smoke-open every catalogue entry to catch missing handlers, broken
    // render paths, and tool-title/catalogue mismatches across all 50 tools.
    const catalogue = await page.evaluate(() => tools.map(tool => tool[0]));
    assert.equal(catalogue.length, 50, "Expected exactly 50 catalogue tools");
    for (const name of catalogue) {
      await open(name);
      assert.equal(await page.locator("#toolTitle").innerText(), name);
      assert.equal(await page.locator("#toolview").isVisible(), true);
    }
    console.log("All 50 tools opened successfully.");

    await open("Percentage Calculator");
    await page.locator("#a").fill("");
    await page.locator("#b").fill("200");
    await page.locator("#c").fill("50");
    await page.locator("#d").fill("100");
    await calculate();
    assert.match(await output(), /Enter valid numbers in all fields/);

    await page.locator("#a").fill("1e308");
    await page.locator("#b").fill("1e308");
    await page.locator("#c").fill("50");
    await page.locator("#d").fill("100");
    await calculate();
    assert.match(await output(), /Numbers are too large/);

    await page.locator("#a").fill("20");
    await page.locator("#b").fill("200");
    await page.locator("#c").fill("50");
    await page.locator("#d").fill("0");
    await calculate();
    assert.match(await output(), /Total must be greater than zero/);

    await page.locator("#d").fill("100");
    await calculate();
    assert.match(await output(), /50 is 50\.00% of 100/);

    await open("Date Difference Calculator");
    await page.locator("#d1").fill("2024-02-28");
    await page.locator("#d2").fill("2024-03-01");
    assert.equal(await page.locator("#d1").inputValue(), "2024-02-28");
    assert.equal(await page.locator("#d2").inputValue(), "2024-03-01");
    assert.equal(await page.locator("#go").count(), 1);
    await calculate();
    const dateOutput = await output();
    console.log("Date calculator output:", dateOutput);
    assert.match(dateOutput, /Difference: 2 days/);

    await open("Time Duration Calculator");
    await calculate();
    assert.match(await output(), /Choose valid start and end times/);
    await page.locator("#t1").fill("23:30");
    await page.locator("#t2").fill("01:15");
    await calculate();
    assert.match(await output(), /Duration: 1 hours 45 minutes/);

    console.log("Calculator validation browser tests passed (percentage, date, time).");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
