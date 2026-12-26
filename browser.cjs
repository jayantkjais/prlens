const { chromium } = require("playwright-core");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 960 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(
      process.argv.includes("--live")
        ? "https://praveen-tripathi0.github.io/prlens/demo.html"
        : pathToFileURL("report/index.html").href,
    );
    await page.waitForSelector(".react-flow__edge", { timeout: 5000 });
    assert.equal(await page.locator(".react-flow__node").count(), 8);
    await page.locator(".test").last().click();
    await page.getByText("Evidence from the change").waitFor({ timeout: 3000 });
    assert.equal(await page.locator(".step").count(), 4);
    await page.getByText("Architecture", { exact: true }).click();
    await page.getByPlaceholder("Find a file…").fill("payments");
    await page.locator(".results button").first().click();
    assert.equal(await page.locator("h3").textContent(), "payments.ts");
    await page.locator("input[type=file]").setInputFiles("report/impact.json");
    await page.getByText("Previously 4").waitFor({ timeout: 3000 });
    await page.setViewportSize({ width: 390, height: 840 });
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      390,
    );
    assert.deepEqual(errors, []);
    console.log("Browser checks passed");
  } finally {
    await browser.close();
  }
})();

