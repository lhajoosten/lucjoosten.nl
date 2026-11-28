import { expect, test } from '@playwright/test';
import { releaseLogRefsUrl } from '../../src/content/release-log-version';

test('each project has its own illustration across cards and case studies', async ({ page }) => {
  await page.route(releaseLogRefsUrl, (route) => route.fulfill({ json: [] }));
  await page.goto('/');
  const homepageArt = await page
    .locator('.project-visual svg')
    .evaluateAll((diagrams) => diagrams.map((diagram) => diagram.innerHTML));
  expect(homepageArt).toHaveLength(7);
  expect(new Set(homepageArt).size).toBe(7);

  await page.goto('/projects');
  const cards = page.getByRole('article');
  await expect(cards).toHaveCount(7);
  for (const [index, card] of (await cards.all()).entries()) {
    await expect(card.locator('.project-visual svg')).toHaveAttribute('aria-hidden', 'true');
    expect(await card.locator('.project-visual svg').innerHTML()).toBe(homepageArt[index]);

    await card.getByRole('link', { name: /read the .* case study/i }).click();
    const heroArt = page.locator('.case-visual svg');
    await expect(heroArt).toHaveAttribute('aria-hidden', 'true');
    expect(await heroArt.innerHTML()).toBe(homepageArt[index]);
    await page.getByRole('link', { name: 'Back to projects' }).first().click();
  }
});
