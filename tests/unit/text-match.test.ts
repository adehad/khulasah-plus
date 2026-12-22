import { expect, test } from "bun:test";
import { matchTexts } from "@/utils/text-match";

const asqalani = "Ibn Ḥajar al-ʿAsqalānī";
const nataij = "Natāʾij al-Afkār";

function matchedText(texts: string[], query: string) {
  return matchTexts(texts, query)?.map((ranges, index) =>
    ranges.map(([start, end]) => texts[index].slice(start, end)),
  );
}

test("a name matches without accents, hyphens or the ayn sign", () => {
  expect(matchedText([asqalani], "al-asqalani")).toEqual([["al", "Asqalānī"]]);
  expect(matchedText([asqalani], "hajar IBN")).toEqual([["Ḥajar", "Ibn"]]);
});

test("an Arabic title matches whatever the hamza or vowel marks", () => {
  expect(matchedText(["نتائج الأفكار"], "الافكار")).toEqual([["الأفكار"]]);
  expect(matchedText(["نتائج الأفكار"], "الأَفْكَار")).toEqual([["الأفكار"]]);
});

test("the words of a query can be spread over the texts", () => {
  expect(matchedText([asqalani, nataij], "hajar nataij")).toEqual([
    ["Ḥajar"],
    ["Natāʾij"],
  ]);
});

test("a query can mix English and Arabic words", () => {
  for (const query of ["Natāʾij الأَفْكَار", "Natāʾij-الأَفْكَار"])
    expect(matchedText([nataij, "نتائج الأفكار"], query)).toEqual([
      ["Natāʾij"],
      ["الأفكار"],
    ]);
});

test("every word must be in one of the texts", () => {
  expect(matchTexts([asqalani, nataij], "ibn hajar haytami")).toBeNull();
});

test("an empty query matches everything", () => {
  expect(matchTexts([asqalani], " ")).toEqual([[]]);
});
