const { test, expect } = require('@playwright/test');

test('login to OrangeHRM and click Admin', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.waitForLoadState('networkidle');

  await page.locator('input[name="username"]').fill('Admin');
  await page.locator('input[name="password"]').fill('admin123');

  await page.locator('button[type="submit"]').click();

  const adminLink = page.locator('a:has-text("Admin")');
  await expect(adminLink).toBeVisible({ timeout: 10000 });
  await adminLink.click();

  await page.waitForLoadState('networkidle');
  await expect(page).toHaveURL(/admin/i);
});
