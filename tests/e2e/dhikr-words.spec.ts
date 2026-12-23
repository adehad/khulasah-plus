import { expect, test } from "@playwright/test";

test("each breath of Allah's Names stays on one row on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/khulasah/last-part-of-night/adhkar-before-dawn");
  const names = page.locator(
    "div#supplications-using-allah-s-most-beautiful-names-6",
  );
  await expect(names.locator(".word")).toHaveCount(101);

  const wrapped = await names
    .locator(".words")
    .evaluateAll((rows) =>
      rows
        .filter(
          (row) =>
            new Set(
              [...row.children].map((word) => (word as HTMLElement).offsetTop),
            ).size > 1,
        )
        .map((row) => row.textContent),
    );
  expect(wrapped).toEqual([]);
});

test("the largest Arabic size does not make the Names wider than a narrow phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/khulasah/last-part-of-night/adhkar-before-dawn");
  await page.evaluate(() =>
    document.documentElement.style.setProperty("--arabic-font-size", "5rem"),
  );
  const overflowing = await page
    .locator(".words")
    .evaluateAll((rows) =>
      rows
        .filter((row) => row.scrollWidth > row.clientWidth)
        .map((row) => row.textContent),
    );
  expect(overflowing).toEqual([]);
});
