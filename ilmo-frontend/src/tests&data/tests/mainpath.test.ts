import { test, expect, AUTH_FILE, uniqueName } from './helpers/fixtures';
import { formInput, openEventOverlay, pickOption, submitSignup } from './helpers/pages';

test.use({ storageState: AUTH_FILE }); // logged in by login.setup.ts

test('admin creates an event, a participant signs up and shows up in admin', async ({ page, testEvents }) => {
    const eventName = uniqueName('pääpolku');

    // 1. Open the admin home page
    await page.goto('/admin');

    // 2. Press the main "Create event" button to open event creation
    await page.getByRole('button', { name: /create event|luo tapahtuma/i }).first().click();

    // 3. Edit an input field
    await page.locator('input[name="name"]').fill(eventName);

    // 4. Press "Next"
    await page.getByRole('button', { name: /next|seuraava/i }).first().click();

    // 5. Edit the first editable input field's label
    await page.locator('input[name="2"]').fill('My new test label');

    // 6. Press "Create event" again (final confirmation)
    const createResponse = page.waitForResponse(
        (res) => res.url().endsWith('/event/create') && res.request().method() === 'POST'
    );
    await page.getByRole('button', { name: /create event|luo tapahtuma/i }).last().click();
    const created = await createResponse;
    expect(created.status(), 'creating the event').toBe(201); // a failed one has no id to delete
    testEvents.deleteAfterTest((await created.json()).id);

    // 7. Read the link the page gives back
    const eventLink = page.locator('.confirm-form-link-active');
    await expect(eventLink).toBeVisible({ timeout: 5_000 });
    const href = await eventLink.getAttribute('href');
    expect(href, 'event link should have an href').toBeTruthy();

    // 8. Go to the given link and confirm there is a form on that page
    await page.goto(href!);
    await expect(page.locator('.form-container-signup')).toBeVisible();

    // 9. Answer every field of the default form
    await formInput(page, 'Nimi').fill('Pekka Pääpolku');
    await formInput(page, 'Sähköpostiosoite').fill('e2e@example.com');
    await formInput(page, 'My new test label').fill('Vastaus');
    await formInput(page, 'subinput1').fill('Alivastaus'); // shows once its parent is answered
    await formInput(page, 'Ison syötekentän otsikko').fill('Pitkä vastaus');
    await formInput(page, 'Tiedän mikä on lomake').check();
    await pickOption(page, 'Valitse vaihtoehtosi', 'Kakkosvalinta');

    // 10. Sign up
    await submitSignup(page);

    // 11. The participant is listed in the event's admin view
    await openEventOverlay(page, eventName);
    await page.locator('#participanttab').click();
    await expect(page.locator('.participantinfo-name-container')).toHaveText('Pekka Pääpolku');
});
