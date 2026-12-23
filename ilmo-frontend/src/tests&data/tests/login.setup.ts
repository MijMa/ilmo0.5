import { test as setup, expect } from '@playwright/test';
import { AUTH_FILE } from './helpers/fixtures';

// The defaults are the values the login page fills in by itself
const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? 'admin@admin.fi';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? 'StrongPassword123!';

// Runs before all other tests, which reuse the saved session instead of logging in again
setup('admin can log in', async ({ page }) => {
  await page.goto('/admin/kirjaudu');
  await page.locator('input[name="login-email"]').fill(ADMIN_EMAIL);
  await page.locator('input[name="login-username"]').fill(ADMIN_PASSWORD); // the password input
  await page.getByRole('button', { name: 'Kirjaudu', exact: true }).click();

  await expect(page.getByText('Uusimmat luodut tapahtumat:')).toBeVisible({ timeout: 10_000 });
  await page.context().storageState({ path: AUTH_FILE });
});
