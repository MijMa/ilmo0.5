import type { Page } from '@playwright/test';
import { test, expect, buildFields, EMAIL_FIELD, NAME_FIELD } from './helpers/fixtures';
import { formInput, submitSignup } from './helpers/pages';
import { addToCurrentDate } from '../testData/testDateFunctions';

const MISSING_FORM_ID = '00000000-0000-4000-8000-000000000000'; // valid, but not in the database

// An event's row on the public front page
const eventRow = (page: Page, name: string) => page.locator('.tapahtuma-link', { hasText: name });

// Not logged in: these are the pages anyone can open
test('a visitor can open events from the front page and sign up', async ({ page, testEvents }) => {
  const fields = buildFields(NAME_FIELD, EMAIL_FIELD);
  // The front page lists ten events per list, soonest first. These dates keep the events near the top
  const soon = { startDate: addToCurrentDate(0, 0, 0, 1), signupEnds: addToCurrentDate(0, 0, 0, 0, 50) };
  const upcoming = await testEvents.create('avautuu pian', fields, {
    ...soon, signupStarts: addToCurrentDate(0, 0, 0, 0, 10),
  });
  const full = await testEvents.create('täynnä', fields, { ...soon, maxParticipants: 1 });
  await testEvents.signUp(full.formId, 'Eka Ehtijä', ['Eka Ehtijä', 'e2e@example.com']);
  const open = await testEvents.create('auki', fields, soon);

  await test.step('an event whose sign-up has not started', async () => {
    await page.goto('/');
    await eventRow(page, upcoming.name).click();
    await expect(page.getByText('Ilmoittautuminen ei ole vielä alkanut')).toBeVisible();
    await expect(page.locator('.form-container-signup')).toHaveCount(0);
  });

  await test.step('an event that does not exist', async () => {
    await page.goto(`/ilmoittautuminen/${MISSING_FORM_ID}`);
    await expect(page.getByText('Etsimääsi sivua ei löydy')).toBeVisible();
  });

  await test.step('an event that is full', async () => {
    await page.goto('/');
    await expect(eventRow(page, full.name).locator('.tapahtumaosallistujat')).toHaveText('1/1');
    await eventRow(page, full.name).click();
    await expect(page.getByText('Tapahtuma on saavuttanut täyden osallistujamäärän')).toBeVisible();
    await expect(page.locator('.form-container-signup')).toHaveCount(0);
  });

  await test.step('signing up to an open event', async () => {
    await page.goto('/');
    await eventRow(page, open.name).click();
    await expect(page.locator('.participantnumber')).toHaveText('0/5');
    await formInput(page, 'Nimi').fill('Ville Vierailija');
    await formInput(page, 'Sähköpostiosoite').fill('e2e@example.com');
    await submitSignup(page);
  });

  await test.step('the sign-up shows in the count and the names', async () => {
    await page.getByRole('button', { name: 'Takaisin ilmoittautumislomakkeelle' }).click();
    await expect(page.locator('.participantnumber')).toHaveText('1/5');
    await expect(page.locator('.enrolled-header')).toHaveText('Ilmoittautuneet 1/5');
    await expect(page.locator('.enrolledname')).toHaveText(['Ville Vierailija']);
  });
});
