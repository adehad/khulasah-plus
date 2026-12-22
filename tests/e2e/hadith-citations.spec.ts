import { expect, test } from "@playwright/test";

test("a dhikr names its soundest work, and lists every source on request", async ({
  page,
}) => {
  await page.goto("/khulasah/after-every-prayer");
  const citations = page
    .locator(".dhikr-container", { hasText: "none can withhold" })
    .locator(".citation");
  const summary = citations.locator("summary");
  await expect(summary).toContainText("Ṣaḥīḥ al-Bukhārī");
  await expect(citations.getByRole("link")).toHaveCount(0);

  await summary.click();
  await expect(
    citations.getByRole("link", { name: "844", exact: true }),
  ).toHaveAttribute("href", "https://sunnah.com/bukhari:844");
  await expect(
    citations.getByRole("link", { name: "593a", exact: true }),
  ).toHaveAttribute("href", "https://sunnah.com/muslim:593a");
});

test("a work's name leads to its bibliography entry", async ({ page }) => {
  await page.goto("/khulasah/after-every-prayer");
  const citations = page
    .locator(".dhikr-container", { hasText: "none can withhold" })
    .locator(".citation");
  await citations.locator("summary").click();
  await citations.getByRole("link", { name: "Ṣaḥīḥ Muslim" }).click();

  await expect(
    page.getByRole("heading", { name: "Ṣaḥīḥ Muslim" }),
  ).toBeInViewport();
});

test("a clock marks the numbers whose source gives the time of the dhikr", async ({
  page,
}) => {
  await page.goto("/khulasah/after-every-prayer");
  const citations = page
    .locator(".dhikr-container", { hasText: "after the ṣalāh of Fajr" })
    .locator(".citation");
  await citations.locator("summary").click();
  const reference = (number: string) =>
    citations.locator(".reference").filter({
      has: page.getByRole("link", { name: number, exact: true }),
    });

  await expect(
    reference("3474").getByRole("img", { name: "Gives the occasion" }),
  ).toBeVisible();
  await expect(reference("6403")).toBeVisible();
  await expect(
    reference("6403").getByRole("img", { name: "Gives the occasion" }),
  ).toHaveCount(0);
});

test("the bibliography searches titles and authors, or only the one picked in the filter", async ({
  page,
}) => {
  await page.goto("/bibliography");
  const search = page.getByRole("searchbox", { name: "Search the works" });
  const scope = page.getByRole("combobox", { name: "Search in" });
  const works = page.getByRole("article");
  const headings = works.getByRole("heading");
  const total = await works.count();

  await search.fill("bukhari mufrad");
  await expect(headings).toHaveText(["al-Adab al-Mufrad"]);
  await expect(page.getByRole("status")).toHaveText(`1 of ${total} works`);
  await expect(page.getByRole("heading", { name: "Other works" })).toBeHidden();

  await search.fill("bukhari");
  await scope.selectOption("Title");
  await expect(headings).toHaveText([
    "Ṣaḥīḥ al-Bukhārī",
    "al-Madkhal ilā Ṣaḥīḥ al-Bukhārī",
  ]);
  await scope.selectOption("Author");
  await expect(headings).toHaveText(["Ṣaḥīḥ al-Bukhārī", "al-Adab al-Mufrad"]);

  await search.fill("mufrad");
  await expect(page.getByRole("status")).toHaveText("No author matches");

  await search.fill("");
  await expect(works).toHaveCount(total);
});

test("the bibliography filter stays in view, and shows its first result from far down the page", async ({
  page,
}) => {
  await page.goto("/bibliography");
  const filter = page.getByRole("searchbox", { name: "Search the works" });
  await page.getByRole("article").last().scrollIntoViewIfNeeded();
  await expect(filter).toBeInViewport();

  await filter.fill("bukhari");
  await expect(
    page.getByRole("heading", { name: "Hadith collections" }),
  ).toBeInViewport();
  await expect(filter).toBeInViewport();
});

test("an entry's works button shows that many works by its author", async ({
  page,
}) => {
  await page.goto("/bibliography");
  const works = page.getByRole("article");
  const labels = await page
    .getByRole("button", { name: /^Show the \d+ works by/ })
    .evaluateAll((all) => [...new Set(all.map((b) => b.ariaLabel ?? ""))]);
  expect(labels).not.toHaveLength(0);

  for (const label of labels) {
    await page.getByRole("searchbox", { name: "Search the works" }).fill("");
    await page.getByRole("button", { name: label }).first().click();
    await expect(works).toHaveCount(Number(label.match(/\d+/)?.[0]));
  }
});
