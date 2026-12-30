import { expect, test } from '@playwright/test';

// Structure only: status codes, redirects, landmarks and interactions. No article copy.

test('/ renders English home', async ({ page }) => {
  const res = await page.goto('/');
  expect(res?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toHaveCount(1);
});

test('/de renders German home', async ({ page }) => {
  const res = await page.goto('/de');
  expect(res?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
});

test('/en redirects to /', async ({ page }) => {
  await page.goto('/en');
  expect(new URL(page.url()).pathname).toBe('/');
  await page.goto('/en/legal');
  expect(new URL(page.url()).pathname).toBe('/legal');
});

test('unknown paths 404, in both languages', async ({ page }) => {
  for (const p of ['/definitely-not-a-page', '/de/definitely-not-a-page']) {
    const res = await page.goto(p);
    expect(res?.status()).toBe(404);
  }
});

test('legal page renders', async ({ page }) => {
  const res = await page.goto('/legal');
  expect(res?.status()).toBe(200);
  await expect(page.locator('h1')).toHaveCount(1);
});

test('a project page renders from the home grid', async ({ page }) => {
  await page.goto('/');
  const link = page.locator('a[href^="/projects/"]').first();
  const href = await link.getAttribute('href');
  expect(href).toBeTruthy();
  const res = await page.goto(href!);
  expect(res?.status()).toBe(200);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('article, main').first()).toBeVisible();
});

test('German project page keeps the /de prefix', async ({ page }) => {
  await page.goto('/de');
  const href = await page.locator('a[href^="/de/projects/"]').first().getAttribute('href');
  expect(href).toBeTruthy();
  const res = await page.goto(href!);
  expect(res?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
});

test('command menu opens with the keyboard shortcut', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  const combo = process.platform === 'darwin' ? 'Meta+k' : 'Control+k';
  await page.keyboard.press(combo);
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.locator('[cmdk-input]')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
});

test('no horizontal scroll at phone width', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  for (const p of ['/', '/de', '/legal']) {
    await page.goto(p);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow, p).toBeLessThanOrEqual(0);
  }
});

test('footer language link switches language and keeps the page', async ({ page }) => {
  await page.goto('/');
  await page.locator('footer a[href="/de"]').click();
  await expect(page).toHaveURL(/\/de$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');

  await page.locator('footer a[href="/"]').click();
  await expect(page).toHaveURL(/localhost:\d+\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');

  await page.goto('/legal');
  await page.locator('footer a[href="/de/legal"]').click();
  await expect(page).toHaveURL(/\/de\/legal$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
});

test('German legal page has German title and canonical', async ({ page }) => {
  await page.goto('/de/legal');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/de\/legal$/);
  expect(await page.title()).not.toBe('Legal & Privacy');
});

test('the role term explains itself on focus and closes with Escape', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.locator('#top button').focus();
  await expect(page.getByRole('tooltip')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('tooltip')).toBeHidden();
});

test('profile README banners are served as SVG', async ({ request }) => {
  for (const p of ['/readme.svg', '/readme-dark.svg']) {
    const res = await request.get(p);
    expect(res.status(), p).toBe(200);
    expect(res.headers()['content-type']).toContain('image/svg+xml');
  }
});

test('the site icon files are linked and served', async ({ page, request }) => {
  await page.goto('/');
  const hrefs = await page
    .locator('link[rel="icon"], link[rel="apple-touch-icon"], link[rel="manifest"]')
    .evaluateAll((els) => els.map((el) => el.getAttribute('href')!.split('?')[0]));
  expect(hrefs).toEqual(
    expect.arrayContaining(['/favicon.ico', '/favicon.svg', '/apple-touch-icon.png'])
  );
  const manifest = hrefs.find((h) => h.endsWith('.webmanifest'))!;
  const icons = (await (await request.get(manifest)).json()).icons.map(
    (i: { src: string }) => i.src
  );
  for (const p of [...hrefs, ...icons]) expect((await request.get(p)).status(), p).toBe(200);
});

test('the page draws edge to edge on phones', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('meta[name="viewport"]')).toHaveAttribute(
    'content',
    /viewport-fit=cover/
  );
});

test.describe('with a dark system and the site switched to light', () => {
  test.use({ colorScheme: 'dark' });
  // Safari paints the area around its toolbar with theme-color
  test('theme-color follows the site theme, not the system', async ({ page }) => {
    const colors = () =>
      page
        .locator('meta[name="theme-color"]')
        .evaluateAll((els) => [...new Set(els.map((el) => el.getAttribute('content')))]);
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await expect.poll(colors).toEqual(['#0c0c0c']);
    await page.locator('header button[aria-label]').last().click();
    await expect.poll(colors).toEqual(['#fafaf9']);
    await page.reload();
    await expect.poll(colors).toEqual(['#fafaf9']);
    await page.locator('footer a[href="/de"]').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await page.waitForLoadState('networkidle');
    await expect.poll(colors).toEqual(['#fafaf9']);
  });
});

test.describe('on a touch screen', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 800 } });
  test('the menu pill is evenly padded and the menu is as wide', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const nav = page.locator('header nav');
    const button = nav.locator('button').first();
    const [n, b] = [(await nav.boundingBox())!, (await button.boundingBox())!];
    expect(Math.round(b.x - n.x)).toBe(Math.round(b.y - n.y));
    await button.click();
    const drawer = page.locator('[data-vaul-drawer]');
    await expect.poll(async () => (await drawer.boundingBox())?.width).toBe(n.width);
  });

  test('a card does not stay lifted after a tap', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('#building .lift').first();
    await card.evaluate((el) => el.addEventListener('click', (e) => e.preventDefault()));
    await card.tap();
    await page.waitForTimeout(300);
    await expect(card).toHaveCSS('transform', 'none');
  });
});
