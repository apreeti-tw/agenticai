const { test, expect } = require('@playwright/test');

test('login, add iPhone X to cart, and checkout', async ({ page }) => {
  const url = 'https://rahulshettyacademy.com/loginpagePractise/';

  // Visit the login page
  await page.goto(url);

  // Hard-coded test credentials visible on the login page
  const username = 'rahulshettyacademy';
  const password = 'Learning@830$3mK2';

  // Fill login form (selectors match the page)
  await page.fill('input#username, input[name="username"]', username);
  await page.fill('input#password, input[name="password"]', password);

  // Click sign-in
  await page.click('input#signInBtn');

  // Wait for navigation to products/shop area
  await page.waitForLoadState('networkidle');
  await page.waitForSelector('.card, .product, .card-body', { timeout: 15000 });

  // Find product card that contains 'iphone X' (case-insensitive)
  const product = page.locator('.card:has-text("iphone X"), .product:has-text("iphone X")');
  await expect(product.first()).toBeVisible({ timeout: 10000 });

  // Click Add To Cart inside that product card (try several safe selectors)
  const addButtonExact = product.locator('button:has-text("Add")');
  if (await addButtonExact.count() > 0) {
    await addButtonExact.first().click();
  }

  // Navigate to cart / checkout
  // The site uses 'Checkout' button with class 'btn' inside nav; try several options
  if (await page.locator('text=Checkout').count() > 0) {
    await page.click('text=Checkout');
  } else if (await page.locator('a:has-text("Checkout")').count() > 0) {
    await page.click('a:has-text("Checkout")');
  } else {
    // try cart icon link
    await page.click('a[href*="/cart"], a[title*="Cart"]');
  }

  // Wait for checkout/cart view and assert product present
  await page.waitForLoadState('networkidle');
  const cartContainsProduct = page.locator('text=iphone X');
  if (await cartContainsProduct.count() > 0) {
    await expect(cartContainsProduct.first()).toBeVisible({ timeout: 10000 });
  } else {
    const cartContainsProductRegex = page.locator('text=/iphone\\s*x/i');
    await expect(cartContainsProductRegex.first()).toBeVisible({ timeout: 10000 });
  }
});
