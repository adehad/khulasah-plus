import { expect, test } from "bun:test";
import { findCitingPages } from "@/components/astro/bibliography/cited-by";
import { hadith, partial } from "@/models/citation";
import {
  DhikrEntryModel,
  DhikrModel,
  ExpandModel,
  QasidaModel,
  WirdModel,
} from "@/models/recitation";

const dhikr = (translation: string, ...citations: DhikrModel["citations"]) =>
  new DhikrModel({
    entries: [
      new DhikrEntryModel({ arabic: "ذكر", translit: "", translation }),
    ],
    citations,
  });

test("a dhikr shown on two pages is listed under both, with only the work's own references", () => {
  const shared = dhikr(
    "shared",
    ...hadith("muslim", "1"),
    ...partial(...hadith("bukhari", "2")),
    ...hadith("bukhari", "3"),
  );
  const wird = new WirdModel({ title: "Wird", entries: [shared] });
  const pages = findCitingPages([
    { path: "fajr", title: "After Fajr", content: [] },
    { path: "fajr/wird", title: "The wird", content: [wird] },
    { path: "isha/wird", title: "The wird", content: [wird] },
  ]).get("bukhari");

  expect(pages?.map(({ path, parent }) => [path, parent])).toEqual([
    ["fajr/wird", "After Fajr"],
    ["isha/wird", ""],
  ]);
  expect(
    pages?.[0].sections[0].dhikr[0].citations.map(({ ref, partial }) => [
      ref,
      partial,
    ]),
  ).toEqual([
    ["2", true],
    ["3", undefined],
  ]);
});

test("a page's sections are named only when it has several", () => {
  const cited = dhikr("cited", ...hadith("bukhari", "1"));
  const sectionTitles = (...titles: string[]) =>
    findCitingPages([
      {
        path: "page",
        title: "Page",
        content: titles.map(
          (title) => new WirdModel({ title, entries: [cited] }),
        ),
      },
    ])
      .get("bukhari")?.[0]
      .sections.map(({ title }) => title);

  expect(sectionTitles("Only")).toEqual([""]);
  expect(sectionTitles("First", "Second")).toEqual(["First", "Second"]);
});

test("a dhikr folded away inside a wird or a poem is still found", () => {
  const folded = () =>
    new ExpandModel({
      title: "Optional",
      entries: [dhikr("folded", ...hadith("bukhari", "1"))],
    });
  const pages = findCitingPages([
    {
      path: "wird",
      title: "Wird",
      content: [new WirdModel({ title: "Wird", entries: [folded()] })],
    },
    {
      path: "poem",
      title: "Poem",
      content: [new QasidaModel({ title: "Poem", entries: [folded()] })],
    },
  ]).get("bukhari");

  expect(pages?.map(({ path }) => path)).toEqual(["wird", "poem"]);
});
