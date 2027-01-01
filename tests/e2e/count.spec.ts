// Cloudflare Web Analytics: nur auf der echten Domain, ohne Cookies, abschaltbar. Anfragen an Cloudflare werden abgefangen.
import { test, expect, type Page } from '@playwright/test';

const cf = /cloudflareinsights\.com/;

async function track(page: Page) {
  const hits: string[] = [];
  await page.route(cf, (route) => { hits.push(route.request().url()); return route.fulfill({ contentType: 'text/javascript', body: '' }); });
  return hits;
}
/** Liefert den lokalen Build unter der echten Adresse aus. */
async function asLive(page: Page, baseURL: string) {
  await page.route('https://freimoser.github.io/**', async (route) => {
    const u = new URL(route.request().url());
    const res = await page.request.get(new URL(baseURL).origin + u.pathname);
    await route.fulfill({ response: res });
  });
}

test('Lokale Vorschau wird nicht gezählt', async ({ page }) => {
  const hits = await track(page);
  await page.goto('ratgeber/');
  await page.waitForTimeout(500);
  expect(hits).toEqual([]);
});

test('Echte Domain: Zählskript lädt ohne CSP-Fehler und ohne Cookies, Widerspruch schaltet es ab', async ({ page, baseURL }) => {
  const errors: string[] = [];
  page.on('console', (m) => { if (/Content Security Policy/i.test(m.text())) errors.push(m.text()); });
  const hits = await track(page);
  await asLive(page, baseURL!);
  await page.goto('https://freimoser.github.io/ics-editor/datenschutz/');
  await expect.poll(() => hits).toEqual(['https://static.cloudflareinsights.com/beacon.min.js']);
  expect(await page.evaluate(() => document.cookie)).toBe('');
  expect(errors).toEqual([]);
  await page.getByRole('button', { name: 'Zählung in diesem Browser ausschalten' }).click();
  await expect(page.getByRole('button', { name: /wieder einschalten/ })).toBeVisible();
  hits.length = 0;
  await page.reload();
  await page.waitForTimeout(500);
  expect(hits).toEqual([]);
  await page.getByRole('button', { name: /wieder einschalten/ }).click();
  await page.reload();
  await expect.poll(() => hits.length).toBe(1);
});
