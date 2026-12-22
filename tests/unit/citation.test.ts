import { expect, test } from "bun:test";
import { hadith, rankCitations, shamelaPage } from "@/models/citation";

test("the soundest source leads, whatever order the citations were written in", () => {
  const ranked = rankCitations([
    shamelaPage("qutAlQulub", "1/16", 10),
    ...hadith("ibnmajah", "924"),
    ...hadith("muslim", "592a", "591"),
    ...hadith("bukhari", "844"),
  ]);

  expect(ranked.map(({ source, ref }) => `${source} ${ref}`)).toEqual([
    "bukhari 844",
    "muslim 592a",
    "muslim 591",
    "ibnmajah 924",
    "qutAlQulub 1/16",
  ]);
});
