import { expect, test } from '@playwright/test';

test('le monde en l’an X : panneau, territoires, changement d’année et retour à un empire', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('/?world=1&year=1279&e2e');
  const panel = page.getByRole('complementary', { name: /En l'an 1279/ });
  await expect(panel).toContainText('Empire mongol');
  await expect(page.locator('.world-year__value')).toHaveText('1279');
  await page.waitForFunction(
    () => {
      const m = (window as any).__map;
      return m?.getLayer('world-china-fill') && m.querySourceFeatures('world-china').length > 0 && m.querySourceFeatures('world-mongols').length > 0;
    },
    undefined,
    { timeout: 40_000 },
  );
  await page.getByRole('button', { name: /Étape suivante/ }).click();
  await expect(page).toHaveURL(/year=(?!1279)-?\d+/);
  await page
    .getByRole('complementary', { name: /En l'an/ })
    .getByRole('button', { name: /Voir dans cet empire/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/[a-z-]+\/[a-z0-9-]+\/(\?|$)/);
  await expect(page).not.toHaveURL(/world=1/);
});

test('le monde en l’an X : nom d’empire de la frise surligné au survol, puis ouvert au clic', async ({ page }) => {
  await page.goto('/?world=1&year=1279&e2e');
  const name = page.locator('.world-tl__names').getByRole('button', { name: 'Empire mongol' });
  await name.hover();
  await expect(page.locator('.world-tl__row.is-hl')).toHaveCount(1);
  await name.click();
  // Étape des Mongols en vigueur en 1279 : /mongols/<étape>/, vue monde quittée.
  await expect(page).toHaveURL(/\/mongol[a-z-]*\/[a-z0-9-]+\/(\?|$)/);
  await expect(page).not.toHaveURL(/world=1/);
});
