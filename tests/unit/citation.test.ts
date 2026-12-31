import { expect, test } from "bun:test";
import {
  archivePage,
  hadith,
  rankCitations,
  shamelaPage,
} from "@/models/citation";

test("the soundest source leads, whatever order the citations were written in", () => {
  const ranked = rankCitations([
    archivePage("wasilatIbad", "p. 234", 117),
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
    "wasilatIbad p. 234",
  ]);
});

test("a scanned page opens at its scan, not at its printed number", () => {
  expect(archivePage("wasilatIbad", "p. 234", 117).url).toBe(
    "https://archive.org/details/sehsy786_gmail_20160208_1403/page/n117/mode/1up",
  );
});
