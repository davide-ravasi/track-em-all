import { test, expect } from '@playwright/test';

test.describe('episode page', () => {
  test('should show the episode page and its main components', async ({
    page,
  }) => {
    // Cold load: identity comes from the URL (show / season / episode)
    await page.goto('/show/1396/season/1/episode/1');
    await expect(page).toHaveURL(/\/show\/1396\/season\/1\/episode\/1/);
    await expect(page.getByRole('navigation')).toBeVisible();
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('contentinfo')).toBeVisible();

    // Episode Details (wait for content before title — lazy chunk + Helmet)
    await expect(page.getByRole('heading', { name: /pilot/i })).toBeVisible();
    await expect(page).toHaveTitle(/Pilot \| Track'em All/);
    await expect(
      page.getByRole('img', {
        name: /pilot still/i,
      })
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: /s01e01/i })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: /Air date: 2008-01-20/i })
    ).toBeVisible();
    await expect(
      page.getByText(/When an unassuming high school chemistry/i)
    ).toBeVisible();

    const cast = page.getByTestId('section-cast');
    await expect(cast).toBeVisible();
    const castItems = cast.getByRole('article');
    await expect(castItems.first()).toBeVisible();

    const photos = page.getByTestId('section-photos');
    const photosItems = photos.getByRole('img');
    await expect(photos).toBeVisible();
    await expect(photosItems.first()).toBeVisible();
  });
});
