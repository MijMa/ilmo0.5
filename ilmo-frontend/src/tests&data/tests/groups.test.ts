import { test, expect, buildFields, groupedInputs, EMAIL_FIELD, NAME_FIELD } from './helpers/fixtures';
import { formInput, pickOption, radioOption } from './helpers/pages';

test('a radio group keeps only the latest selection', async ({ page, testEvents }) => {
  const { formId } = await testEvents.create('radioryhmä', buildFields(
    NAME_FIELD, EMAIL_FIELD, { type: 'radio', label: ['Väri', 'Punainen', 'Sininen'] },
  ));
  await page.goto(`/ilmoittautuminen/${formId}`);

  await pickOption(page, 'Väri', 'Punainen');
  await expect(radioOption(page, 'Väri', 'Punainen')).toBeChecked();
  await pickOption(page, 'Väri', 'Sininen');
  await expect(radioOption(page, 'Väri', 'Sininen')).toBeChecked();
  await expect(radioOption(page, 'Väri', 'Punainen')).not.toBeChecked();
});

// Expected to fail for now: SignupRadioOption uses the option's index as its id, so every group has
// the same ids and a click in the second group changes the first. Once that is fixed this test is
// reported as failed: change test.fail to test.
test.fail('two radio groups on one form do not affect each other', async ({ page, testEvents }) => {
  const { formId } = await testEvents.create('kaksi radioryhmää', buildFields(
    NAME_FIELD,
    EMAIL_FIELD,
    { type: 'radio', label: ['Väri', 'Punainen', 'Sininen'] },
    { type: 'radio', label: ['Koko', 'Pieni', 'Iso'] },
  ));
  await page.goto(`/ilmoittautuminen/${formId}`);

  await pickOption(page, 'Väri', 'Sininen');
  await pickOption(page, 'Koko', 'Pieni');
  await expect(radioOption(page, 'Väri', 'Sininen')).toBeChecked();
  await expect(radioOption(page, 'Koko', 'Pieni')).toBeChecked();
});

test('only one input of a three input group can have a value', async ({ page, testEvents }) => {
  const labels = ['Liha', 'Kala', 'Kasvis'];
  const { formId } = await testEvents.create('syöteryhmä', buildFields(
    NAME_FIELD, EMAIL_FIELD, ...groupedInputs(2, labels),
  ));
  await page.goto(`/ilmoittautuminen/${formId}`);

  // Each input in turn: filling it locks the other two, emptying it frees them again
  for (const label of labels) {
    const others = labels.filter((other) => other !== label);
    await formInput(page, label).fill('Kyllä kiitos');
    await expect(formInput(page, label)).toBeEnabled();
    for (const other of others) await expect(formInput(page, other)).toBeDisabled();

    await formInput(page, label).fill('');
    for (const other of others) await expect(formInput(page, other)).toBeEnabled();
  }
});
