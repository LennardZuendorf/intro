import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';

// Production build, nothing published: every trace of projects is gone. Skipped once a project is published,
// at which point the project UI is expected to come back on its own.
const dir = path.join(process.cwd(), 'content', 'projects');
const anyPublished = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith('.mdx'))
  .some((f) => /published:\s*true/.test(fs.readFileSync(path.join(dir, f), 'utf8')));

test.skip(anyPublished, 'a project is published');

for (const [lang, prefix] of [
  ['en', ''],
  ['de', '/de']
] as const) {
  test(`${lang} home has no project links, section or nav entry`, async ({ page }) => {
    const errors: string[] = [];
    // Vercel's analytics scripts only exist on Vercel itself, so their 404s here are expected
    const vercel = (t: string) => t.includes('/_vercel/');
    page.on(
      'console',
      (m) => m.type() === 'error' && !m.text().includes('404') && errors.push(m.text())
    );
    page.on(
      'response',
      (r) => r.status() >= 400 && !vercel(r.url()) && errors.push(`${r.status()} ${r.url()}`)
    );
    page.on('pageerror', (e) => errors.push(e.message));
    const res = await page.goto(prefix || '/');
    expect(res?.status()).toBe(200);
    await expect(page.locator('a[href*="/projects"]')).toHaveCount(0);
    await expect(page.locator('#projects')).toHaveCount(0);
    await expect(page.locator('nav a[href*="#projects"]')).toHaveCount(0);
    await expect(page.locator('nav a[href*="#about"]')).toHaveCount(1);
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
  });

  test(`${lang} command menu has no projects group`, async ({ page }) => {
    await page.goto(prefix || '/');
    await page.waitForLoadState('networkidle');
    await page.keyboard.press(process.platform === 'darwin' ? 'Meta+k' : 'Control+k');
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.locator('[cmdk-item]').first()).toBeVisible();
    await expect(page.locator('[cmdk-item][data-value*="/projects"]')).toHaveCount(0);
    await expect(page.locator('[cmdk-item][data-value^="Projects "]')).toHaveCount(0);
    await expect(page.locator('[cmdk-item][data-value^="Projekte "]')).toHaveCount(0);
    await expect(
      page.locator('[cmdk-group-heading]', { hasText: /^(Projects|Projekte)$/ })
    ).toHaveCount(0);
  });

  test(`${lang} project routes 404`, async ({ page }) => {
    for (const slug of ['indexed', 'shards', 'vibe-kit', 'shiplog', 'nope']) {
      const res = await page.goto(`${prefix}/projects/${slug}`);
      expect(res?.status(), slug).toBe(404);
    }
  });
}

test('sitemap lists no project URLs, robots points to it', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).not.toContain('/projects');
  expect(sitemap).toContain('/legal');
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('sitemap.xml');
});

test('language switching works with projects hidden', async ({ page }) => {
  await page.goto('/');
  await page.locator('footer a[href="/de"]').click();
  await expect(page).toHaveURL(/\/de$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await page.locator('footer a[href="/"]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('404 page renders in the layout', async ({ page }) => {
  const res = await page.goto('/de/projects/indexed');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('footer')).toBeVisible();
});

test('building cards link out and the nav reaches the section', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('nav a[href="/#building"]')).toHaveCount(1);
  await expect(page.locator('#building li a')).toHaveCount(3);
});
