import { readFile } from 'node:fs/promises';
import { test, expect, AUTH_FILE, buildFields, groupedInputs, EMAIL_FIELD, NAME_FIELD } from './helpers/fixtures';
import { enableEditing, formInput, openEventOverlay, saveOverlayTab, submitSignup } from './helpers/pages';

// Forms with a header among the fields. These describe the right behaviour, but the bugs in the
// named issues break it, so test.fail expects them to fail. Once a bug is fixed its test is
// reported as failed: change that test.fail to test.

const HEADER = { type: 'header', label: ['Otsikko'] };

test.fail('#14: grouped inputs after a header lock each other', async ({ page, testEvents }) => {
  const { formId } = await testEvents.create('ryhmä otsikon jälkeen', buildFields(
    NAME_FIELD, EMAIL_FIELD, HEADER, ...groupedInputs(3, ['Liha', 'Kala', 'Kasvis']),
  ));
  await page.goto(`/ilmoittautuminen/${formId}`);

  await expect(formInput(page, 'Liha')).toBeVisible(); // the bug crashes the page as it opens
  await formInput(page, 'Liha').fill('Kyllä kiitos');
  await expect(formInput(page, 'Liha')).toBeEnabled();
  await expect(formInput(page, 'Kala')).toBeDisabled();
  await expect(formInput(page, 'Kasvis')).toBeDisabled();
});

test.fail('#14: sign-up works with a header above name and email', async ({ page, testEvents }) => {
  const { formId } = await testEvents.create('otsikko ensin', buildFields(
    HEADER, NAME_FIELD, EMAIL_FIELD,
  ));
  await page.goto(`/ilmoittautuminen/${formId}`);

  await formInput(page, 'Nimi').fill('Olli Otsikko');
  await formInput(page, 'Sähköpostiosoite').fill('e2e@example.com');
  await submitSignup(page);
});

test.fail('#15: a form can end in a header', async ({ page, testEvents }) => {
  const { formId } = await testEvents.create('otsikko lopussa', buildFields(
    NAME_FIELD, EMAIL_FIELD, HEADER,
  ));
  await page.goto(`/ilmoittautuminen/${formId}`);

  await expect(page.locator('.form-header')).toHaveText('Otsikko');
  await expect(formInput(page, 'Nimi')).toBeVisible();
});

test.describe('in the admin overlay', () => {
  test.use({ storageState: AUTH_FILE });

  test.fail('#16: the CSV export keeps answers under their own question', async ({ page, testEvents }) => {
    const { formId, name } = await testEvents.create('csv', buildFields(
      NAME_FIELD, EMAIL_FIELD, HEADER, { type: 'input', label: ['Allergiat'] },
    ));
    await testEvents.signUp(formId, 'Olli Otsikko', ['Olli Otsikko', 'e2e@example.com', 'Pähkinä']);
    await openEventOverlay(page, name);

    const [download] = await Promise.all([
      page.waitForEvent('download', { timeout: 10_000 }),
      page.getByTitle('Avaa exelissä').click(),
    ]);
    const csv = await readFile(await download.path(), 'utf8');
    // The first row has the questions, the second the only participant's answers
    const [questions, answers] = csv.split('\r\n').map((row) => row.split(';'));
    expect(answers[questions.indexOf('"Allergiat"')]).toBe('"Pähkinä"');
  });

  test.fail('#16: participant edits save with a header above name and email', async ({ page, testEvents }) => {
    const { formId, name } = await testEvents.create('osallistujan muokkaus', buildFields(
      HEADER, NAME_FIELD, EMAIL_FIELD,
    ));
    await testEvents.signUp(formId, 'Olli Otsikko', ['Olli Otsikko', 'e2e@example.com']);
    await openEventOverlay(page, name);

    await page.locator('#participanttab').click();
    await enableEditing(page);
    await page.locator('.participantinfo-name-container').click();
    await formInput(page, 'Nimi').fill('Outi Otsikko');
    await saveOverlayTab(page, '/participants/updatemany');
    await expect(page.locator('.participantinfo-name-container')).toHaveText('Outi Otsikko');
  });
});
