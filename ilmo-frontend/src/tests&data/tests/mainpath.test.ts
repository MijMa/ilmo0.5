import { test, expect } from '@playwright/test';

test.use({ browserName: 'firefox' });

// DRAFT: the selectors below are guesses because the page couldn't be inspected.
// They accept both English and Finnish labels. Check each TODO against the real page,
// e.g. with `npx playwright codegen http://localhost:5173`.

const BASE_URL = import.meta.env.VITE_FRONTEND_URL;

test('admin can create an event and the shared link shows a form', async ({ page }) => {
    // 1. Open the admin sign-in page
    await page.goto(`${BASE_URL}/admin/kirjaudu`);

    // 2. Press the sign-in button
    await page.getByRole('button', { name: /sign in|kirjaudu/i }).click();

    // 3. Wait for the redirect away from the sign-in page
    await page.waitForURL((url) => !url.pathname.includes('/kirjaudu'), { timeout: 10_000 });

    // 4. Press the main "Create event" button to open event creation
    await page.getByRole('button', { name: /create event|luo tapahtuma/i }).first().click();

    // 5. Edit an input field
    const nameInput = page.locator('input[name="name"]');
    await nameInput.fill(`Playwright test event ${Date.now()}`);

    // 6. Press "Next"
    await page.getByRole('button', { name: /next|seuraava/i }).first().click();

    // 7. edit the first editable input field's label
    await page.locator('input[name="2"]').fill('My new test label');

    // 8. Press "Create event" again (final confirmation)
    await page.getByRole('button', { name: /create event|luo tapahtuma/i }).last().click();

    // 9. Read the link the page gives back
    const eventLink = page.locator('.confirm-form-link-active');
    await expect(eventLink).toBeVisible({ timeout: 5_000 });
    const href = await eventLink.getAttribute('href');
    expect(href, 'event link should have an href').toBeTruthy();

    // 10. Go to the given link
    await page.goto(new URL(href!, BASE_URL).toString());

    // 11. Confirm there is a form on that page
    await expect(page.locator('.form-container-signup')).toBeVisible();
});
