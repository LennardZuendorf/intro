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

test('pages start in the browser without errors', async ({ page }) => {
  // React reports it here when the browser renders something else than the server did
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(`${page.url()} ${e.message}`));
  for (const p of ['/', '/de/legal', '/projects/shards', '/nope']) {
    await page.goto(p);
    await page.waitForLoadState('networkidle');
  }
  expect(errors).toEqual([]);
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
  const input = page.getByRole('combobox');
  await expect(input).toBeFocused();
  await expect(page.getByRole('option').first()).toHaveAttribute('data-highlighted');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
});

test('command menu filters, runs the first match and steps back', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.keyboard.press(process.platform === 'darwin' ? 'Meta+k' : 'Control+k');
  const input = page.getByRole('combobox');
  await expect(input).toBeFocused();
  const rootCount = await page.getByRole('option').count();
  await page.keyboard.type('zzz');
  await expect(page.getByRole('option')).toHaveCount(0);
  await input.fill('palette');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('option')).toHaveCount(4);
  await expect(input).toHaveValue('');
  await page.keyboard.press('Backspace');
  await expect(page.getByRole('option')).toHaveCount(rootCount);
  await input.fill('dark');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page.locator('html')).toHaveClass(/dark/);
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

test('the role term explains itself on Enter and closes with Escape', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  const term = page.locator('#top button');
  await term.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(term).toBeFocused();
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
    const drawer = page.getByRole('dialog');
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
