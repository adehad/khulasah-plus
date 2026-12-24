import { matchTexts } from "@/utils/text-match";

// Filters the [data-group], article and [data-field] elements that BibliographySection and BibliographyEntry render
const root = document.querySelector<HTMLElement>(".bibliography");
const input = root?.querySelector<HTMLInputElement>("input[type=search]");
const scope = root?.querySelector<HTMLSelectElement>("search select");
const scopeName = root?.querySelector<HTMLElement>(".scope-name");
const status = root?.querySelector<HTMLElement>("[role=status]");

if (root && input && scope && scopeName && status) {
  const groups = [...root.querySelectorAll<HTMLElement>("[data-group]")];
  const works = [...root.querySelectorAll<HTMLElement>("article")].map(
    (article) => ({
      article,
      indexItem: root.querySelector(`.index a[href="#${article.id}"]`)
        ?.parentElement,
      fields: [...article.querySelectorAll<HTMLElement>("[data-field]")],
    }),
  );

  const applyFilter = () => {
    const query = input.value.trim();
    const highlighted: Range[] = [];

    for (const { article, indexItem, fields } of works) {
      const searched = fields.filter(
        ({ dataset }) => !scope.value || dataset.field === scope.value,
      );
      const matches = matchTexts(
        searched.map((field) => field.textContent),
        query,
      );
      article.hidden = matches === null;
      if (indexItem) indexItem.hidden = matches === null;
      matches?.forEach((ranges, index) => {
        const text = searched[index].firstChild;
        if (!text) return;
        for (const [start, end] of ranges) {
          const range = new Range();
          range.setStart(text, start);
          range.setEnd(text, end);
          highlighted.push(range);
        }
      });
    }
    // Browsers without the Custom Highlight API still filter, but do not mark the matched letters
    if ("highlights" in CSS)
      CSS.highlights.set("filter-match", new Highlight(...highlighted));

    for (const group of groups)
      group.hidden = !group.querySelector("article:not([hidden])");

    const narrowed = scope.value ? scope.selectedOptions[0].text : "";
    scopeName.textContent = narrowed;
    input.placeholder = `Search by ${(narrowed || "title or author").toLowerCase()}`;

    const shown = works.filter(({ article }) => !article.hidden).length;
    if (!query) status.textContent = "";
    else if (shown === 0)
      status.textContent = `No ${(narrowed || "title or author").toLowerCase()} matches`;
    else status.textContent = `${shown} of ${works.length} works`;

    // Typing far down the page can leave the first results above the sticky filter
    const first = groups.find((group) => !group.hidden);
    const filterBottom = input.getBoundingClientRect().bottom;
    if (first && first.getBoundingClientRect().top < filterBottom)
      first.scrollIntoView();
  };

  input.addEventListener("input", applyFilter);
  scope.addEventListener("change", applyFilter);
  // Browsers restore the fields when the page is reloaded or returned to
  window.addEventListener("pageshow", () => {
    if (input.value || scope.value) applyFilter();
  });

  root.addEventListener("click", (event) => {
    const button = (event.target as Element).closest("article button");
    if (!button) return;
    scope.value = "author";
    input.value =
      button.closest("article")?.querySelector("[data-field=author]")
        ?.textContent ?? "";
    applyFilter();
  });

  // The back button can lead to an entry that the filter hides
  window.addEventListener("hashchange", () => {
    const target = document.getElementById(location.hash.slice(1));
    if (!target?.closest("article")?.hidden) return;
    input.value = "";
    applyFilter();
  });
}
