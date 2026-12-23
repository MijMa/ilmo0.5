import { test, expect, AUTH_FILE, buildFields, uniqueName, EMAIL_FIELD, NAME_FIELD } from './helpers/fixtures';
import { enableEditing, formInput, openEventOverlay, saveOverlayTab } from './helpers/pages';

test.use({ storageState: AUTH_FILE });

test('every overlay tab saves its changes', async ({ page, testEvents }) => {
  const { formId, name } = await testEvents.create('overlay', buildFields(
    NAME_FIELD, EMAIL_FIELD, { type: 'input', label: ['Allergiat'] },
  ));
  await testEvents.signUp(formId, 'Aino Alku', ['Aino Alku', 'e2e@example.com', 'Pähkinä']);
  const newName = uniqueName('overlay muokattu');

  const overlay = page.locator('.event-overlay-container-outer');
  const attended = overlay.locator('.participantinfo-buttons-container input[type="checkbox"]');
  const participantName = overlay.locator('.participantinfo-name-container');
  await openEventOverlay(page, name);

  await test.step('change the event', async () => {
    await enableEditing(page);
    await overlay.locator('input[name="name"]').fill(newName);
    await overlay.locator('input[name="place"]').fill('Uusi paikka');
    await overlay.locator('textarea[name="description"]').fill('Uusi kuvaus');
    await overlay.locator('input[name="maxParticipants"]').fill('9');
    await overlay.locator('input[name="price"]').fill('12');
    await saveOverlayTab(page, '/event/update');
  });

  await test.step('change a question of the form', async () => {
    await page.locator('#formtab').click();
    await enableEditing(page);
    await overlay.locator('input[name="2"]').fill('Ruokavalio');
    await saveOverlayTab(page, '/form/update');
  });

  await test.step('change a participant', async () => {
    await page.locator('#participanttab').click();
    // Attendance is saved right away, without the send button
    const attendResponse = page.waitForResponse(
      (res) => res.url().includes('/participants/attend/') && res.request().method() === 'PUT'
    );
    await attended.check();
    expect((await attendResponse).status()).toBe(200);

    await enableEditing(page);
    await participantName.click(); // opens the participant's answers
    await formInput(page, 'Nimi').fill('Aino Loppu');
    await formInput(page, 'Ruokavalio').fill('Vegaani');
    await saveOverlayTab(page, '/participants/updatemany');
  });

  // openEventOverlay reloads the page, so everything below comes from the database
  await test.step('all changes are still there after a reload', async () => {
    await openEventOverlay(page, newName);
    await expect(overlay.locator('input[name="name"]')).toHaveValue(newName);
    await expect(overlay.locator('input[name="place"]')).toHaveValue('Uusi paikka');
    await expect(overlay.locator('textarea[name="description"]')).toHaveValue('Uusi kuvaus');
    await expect(overlay.locator('input[name="maxParticipants"]')).toHaveValue('9');
    await expect(overlay.locator('input[name="price"]')).toHaveValue('12');

    await page.locator('#formtab').click();
    await expect(overlay.locator('input[name="2"]')).toHaveValue('Ruokavalio');

    await page.locator('#participanttab').click();
    await expect(participantName).toHaveText('Aino Loppu');
    await expect(attended).toBeChecked();
    await participantName.click();
    await expect(formInput(page, 'Ruokavalio')).toHaveValue('Vegaani');
  });
});
