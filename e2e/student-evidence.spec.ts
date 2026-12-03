import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { boot, openAct } from './gate';

test('a positive model probability stays visible below decimal display precision', async ({ page }) => {
  await boot(page);
  await page.getByLabel('Race clock input').selectOption('a1-qubit');
  const minutes = Number(await page.getByTestId('race-time').innerText());
  const expected = Math.exp(-minutes);
  const smallest = page.getByTestId('race-dogecoin');
  const row = smallest.locator('..');
  await expect(smallest).toHaveText(expected.toExponential(2));
  await expect(row.locator('small')).toHaveText((100 * expected).toExponential(2) + '%');
  await expect(page.getByTestId('race-attribution')).toHaveText('lab derivation');
});

test('recorded bits have a keyboard-readable equivalent throughout ordinary multiplication', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await boot(page);
  await openAct(page, 1);
  await page.getByLabel('Multiplier x', { exact: true }).fill('7');
  await page.getByLabel('Multiplicand y', { exact: true }).fill('11');
  await page.getByRole('button', { name: 'Run dialog', exact: true }).click();
  const readout = page.getByTestId('transcript-prefix');
  await page.getByText('Recorded transcript bits', { exact: true }).press('Enter');
  await expect(readout).toBeVisible();
  await expect(readout).toHaveText('No bits recorded yet.');
  await page.getByRole('button', { name: 'Next dialog step' }).click();
  const cells = page.getByTestId('transcript').locator('.bit-one, .bit-zero');
  const visibleBits = () => cells.evaluateAll(elements =>
    elements.map(element => element.classList.contains('bit-one') ? '1' : '0').join(''));
  await expect(readout).toHaveText(await visibleBits());
  await page.getByRole('button', { name: 'Finish dialog phase' }).click();
  await expect(readout).toHaveText(await visibleBits());
  await page.getByRole('button', { name: 'Replay backward' }).click();
  await page.getByRole('button', { name: 'Finish dialog phase' }).click();
  await expect(page.getByTestId('dialog-output')).toHaveText('77');
  await expect(page.getByTestId('dialog-restored')).toHaveText('7');

  const axe = await new AxeBuilder({ page })
    .include('#act-1')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(axe.violations).toEqual([]);
  await page.getByLabel('Multiplicand y', { exact: true }).fill('12');
  await expect(page.getByTestId('dialog-verdict')).toHaveCount(0);
  await expect(readout).toHaveCount(0);
});

test('the sample estimate is presented as a conditional calculation', async ({ page }) => {
  await boot(page);
  await openAct(page, 2);
  const conditional = page.getByText(/If each of the 28 calls had a failure probability/);
  await expect(conditional).toBeVisible();
  await expect(conditional).toContainText((100 * (1 - 0.99809) * 28).toFixed(2) + '%');
  await expect(conditional).toContainText('does not establish that per-call premise or a full-Shor failure rate');
});
