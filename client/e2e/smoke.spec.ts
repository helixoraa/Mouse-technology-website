import { expect, test } from '@playwright/test';
import { PUBLIC_ROUTES } from '../src/lib/routes';

/** Every public page (plus the 404 page and the /our-focus alias) opens with one h1, no console errors and no sideways scroll. */
const NOT_FOUND = '/this-page-does-not-exist';
const PAGES = [...PUBLIC_ROUTES.map((r) => r.path), '/our-focus', NOT_FOUND];

for (const path of PAGES) {
  test(`page ${path} renders without console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('pageerror', (e) => errors.push(String(e)));
    // The browser logs the 404 response of the unknown URL itself as a console error; that one is expected.
    const expected404 = (t: string) => path === NOT_FOUND && /status of 404/.test(t);

    const res = await page.goto(path, { waitUntil: 'networkidle' });
    // The unknown URL may be answered with a real 404 (nginx) or the app shell (dev server); both show the 404 page.
    if (path !== NOT_FOUND) expect(res?.status(), 'HTTP status').toBeLessThan(400);

    await expect(page.locator('header').first()).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
    await expect(page.locator('h1')).toHaveCount(1);

    // Scroll through the page so lazy sections, images and videos load.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 700) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 50));
      }
    });
    await page.waitForLoadState('networkidle');

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, 'horizontal overflow (px)').toBeLessThanOrEqual(0);
    expect(
      errors.filter((e) => !expected404(e)),
      'console errors',
    ).toEqual([]);
  });
}

test('/our-focus redirects to /our-vision', async ({ page }) => {
  await page.goto('/our-focus');
  await expect(page).toHaveURL(/\/our-vision$/);
});
