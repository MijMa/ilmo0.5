import { expect, type Locator, type Page } from '@playwright/test';

// The container of one question on a sign-up form, found by its label. The labels aren't linked
// to their inputs, so getByLabel can't be used. Required fields have a * after the label
export const formField = (page: Page, label: string): Locator => {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return page.locator('.form-label')
    .filter({ hasText: new RegExp(`^${escaped}\\*?$`) })
    .locator('xpath=..');
};

// The question's own input. Its subfields' inputs come after it, so the first one is right
export const formInput = (page: Page, label: string): Locator =>
  formField(page, label).locator('input, textarea').first();

// Clicks a radio option by its text, like a user does
export const pickOption = (page: Page, label: string, option: string) =>
  formField(page, label).locator('.form-label-radio').getByText(option, { exact: true }).click();

// The radio input of an option, for checking if it's selected
export const radioOption = (page: Page, label: string, option: string): Locator =>
  formField(page, label).locator(`input[type="radio"][value="${option}"]`);

// Sends the sign-up form and waits until the page confirms it
export const submitSignup = async (page: Page) => {
  // On 409 someone else signed up at the same moment: the page asks to try again, so do that
  for (let attempt = 0; attempt < 3; attempt++) {
    const [response] = await Promise.all([
      page.waitForResponse(
        (res) => res.url().endsWith('/signup') && res.request().method() === 'POST',
        { timeout: 12_000 },
      ),
      page.getByRole('button', { name: 'ilmoittaudu', exact: true }).click(),
    ]);
    if (response.status() !== 409) break;
  }
  await expect(page.getByText('Olet ilmoittautunut tapahtumaan')).toBeVisible();
};

// Opens an event's overlay from the admin home page. Uses the search, because the lists on the
// page show only five events each. Needs a logged-in page
export const openEventOverlay = async (page: Page, eventName: string) => {
  await page.goto('/admin');
  await page.getByRole('button', { name: 'Etsi', exact: true }).click();
  await page.locator('#tapahtumahaku').fill(eventName);
  await page.locator('.mainitem', { hasText: 'Hakutulokset:' })
    .locator('.tapahtuma', { hasText: eventName })
    .click();
  await expect(page.locator('.event-overlay-container-outer')).toBeVisible();
};

// Turns on editing in the open overlay tab. Every tab starts with editing off
export const enableEditing = (page: Page) =>
  page.getByTitle('Kytke lomakearvojen muokkaaminen päälle/pois').click();

// Saves the open overlay tab and waits for the backend to accept it. The page itself shows
// nothing after saving. path is the end of the request's URL, e.g. "/event/update"
export const saveOverlayTab = async (page: Page, path: string) => {
  const [response] = await Promise.all([
    page.waitForResponse(
      (res) => res.url().endsWith(path) && res.request().method() === 'PUT',
      { timeout: 10_000 },
    ),
    page.getByRole('button', { name: 'Lähetä', exact: true }).click(),
  ]);
  expect(response.status()).toBe(200);
};
