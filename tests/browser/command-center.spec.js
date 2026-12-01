import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("command center filters, resets, and compares public projects", async ({
  page,
}) => {
  await page.goto("command-center/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Portfolio Command Center",
  );
  const cards = page.locator("[data-command-project]");
  const total = await cards.count();
  expect(total).toBeGreaterThan(1);
  await page.locator("[data-command-search]").fill("not-a-real-project-123");
  await expect(page.locator("[data-command-project]:visible")).toHaveCount(0);
  await page.locator("[data-command-reset]").click();
  await expect(page.locator("[data-command-project]:visible")).toHaveCount(
    total,
  );
  const picks = page.locator("[data-command-pick]");
  await picks.nth(0).selectOption({ index: 1 });
  await picks.nth(1).selectOption({ index: 2 });
  await expect(
    page.locator("[data-command-result] article"),
  ).toHaveCount(2);
  await picks.nth(1).selectOption({ index: 1 });
  await expect(
    page.locator("[data-command-result] article"),
  ).toHaveCount(1);
  await page.locator('[data-locale="de"]').click();
  await expect(page.getByRole("heading", { name: "Projekte vergleichen" })).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});
