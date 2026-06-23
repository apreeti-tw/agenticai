const playwright = require('playwright');

(async () => {
  console.log('Starting Playwright Firefox launch test...');
  try {
    const browser = await playwright.firefox.launch({ headless: false });
    console.log('Browser launched');
    const context = await browser.newContext();
    const page = await context.newPage();
    console.log('Navigating to login page');
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log('Page title:', await page.title());
    await page.waitForTimeout(5000);
    await browser.close();
    console.log('Browser closed');
  } catch (err) {
    console.error('Error launching browser:', err);
    process.exitCode = 1;
  }
})();
