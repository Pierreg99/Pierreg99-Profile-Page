import { test, expect } from "@playwright/test";
import { ctaEntries } from "../../src/data/cta.js";

test("CTA atlas renders all artwork and links to real local destinations", async ({
  page,
}) => {
  await page.goto("./");
  const tiles = page.locator("#cta-atlas [data-cta]");
  await expect(tiles).toHaveCount(12);
  for (const entry of ctaEntries) {
    const tile = page.locator(`[data-cta="${entry.id}"]`);
    await expect(tile).toHaveAttribute(
      "href",
      entry.href.startsWith("https://") ? entry.href : "./" + entry.href,
    );
    const image = tile.locator("img");
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate((img) => img.complete && img.naturalWidth > 0),
      )
      .toBe(true);
    if (!entry.href.startsWith("https://")) {
      const url = new URL(entry.href, page.url());
      const response = await page.request.get(url.href);
      expect(response.ok()).toBe(true);
    }
  }
  await page.locator('[data-locale="de"]').click();
  await expect(tiles.first()).toContainText(ctaEntries[0].de);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
