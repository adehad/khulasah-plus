import { expect, test } from "@playwright/test";

test("every citation on every page is in its work's list, and every listed link leads to its dhikr", async ({
  page,
}) => {
  await page.goto("/bibliography");
  const { listed, shown, ambiguous } = await page.evaluate(async () => {
    const load = async (path: string) =>
      new DOMParser().parseFromString(
        await (await fetch(path)).text(),
        "text/html",
      );
    const paths = [
      ...(await load("/sitemap-0.xml")).querySelectorAll("loc"),
    ].map((loc) => new URL(loc.textContent ?? "").pathname);
    const references = (within: Element) =>
      [...within.querySelectorAll<HTMLAnchorElement>(".source-link")].map(
        (link) => link.href,
      );

    const listed = [...document.querySelectorAll("article")].flatMap((work) =>
      [...work.querySelectorAll(".cited-by li")].map((row) =>
        [
          work.id,
          row.querySelector("a")?.getAttribute("href"),
          ...references(row),
        ].join(" "),
      ),
    );
    const shown: string[] = [];
    const ambiguous: string[] = [];
    await Promise.all(
      paths.map(async (path) => {
        const doc = await load(path);
        for (const link of doc.querySelectorAll<HTMLAnchorElement>(
          ".dhikr-container .work-link",
        )) {
          const { id } = link.closest(".dhikr-container") as HTMLElement;
          const place = `${path}#${id}`;
          if (doc.querySelectorAll(`[id="${id}"]`).length !== 1)
            ambiguous.push(place);
          shown.push(
            [
              new URL(link.href).hash.slice(1),
              place,
              ...references(link.parentElement as Element),
            ].join(" "),
          );
        }
      }),
    );
    return { listed: listed.sort(), shown: shown.sort(), ambiguous };
  });

  expect(shown).not.toHaveLength(0);
  expect(ambiguous).toEqual([]);
  expect(listed).toEqual(shown);
});

test("a work's list leads to a dhikr, and Back returns to the open list", async ({
  page,
}) => {
  await page.goto("/bibliography");
  const work = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: "Ṣaḥīḥ Muslim" }),
  });
  const dhikr = work.getByRole("link", { name: "none can withhold" });
  await work.getByText(/^Cited by/).click();
  await expect(dhikr).toBeHidden();
  await work.getByText("Adkhar after the obligatory prayer").click();
  await dhikr.click();

  await expect(page).toHaveURL(/after-every-prayer\/#/);
  await expect(
    page.locator(".dhikr-container", { hasText: "none can withhold" }),
  ).toBeInViewport();

  await page.goBack();
  await expect(dhikr).toBeVisible();
  // A fresh load has only the address to go by
  await page.reload();
  await expect(dhikr).toBeVisible();
});

test("a link to a work's list opens it, even when the filter hides the work", async ({
  page,
}) => {
  await page.goto("/bibliography#bukhari-cited-by");
  const pages = page.locator("#bukhari-cited-by > details");
  await expect(pages.first()).toBeInViewport();

  await page
    .getByRole("searchbox", { name: "Search the works" })
    .fill("tirmidhi");
  await expect(pages.first()).toBeHidden();
  await page.evaluate(() => {
    location.hash = "#muslim-cited-by";
  });
  await expect(
    page.locator("#muslim-cited-by > details").first(),
  ).toBeInViewport();
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("a work's list still opens", async ({ page }) => {
    await page.goto("/bibliography");
    const list = page.locator("#bukhari-cited-by");
    await list.locator("> summary").click();
    await expect(list.locator("> details").first()).toBeVisible();
  });
});
