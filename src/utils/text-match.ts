import { normalizeForSearch } from "./search-normalize";

/** Start and end offsets in the original text */
export type MatchRange = [start: number, end: number];

/** Works letter by letter, because normalizeForSearch treats a text with both scripts as Arabic only */
function simplify(text: string): string {
  return Array.from(text, normalizeForSearch)
    .join("")
    .replaceAll("'", "")
    .replaceAll("-", " ");
}

function findWord(text: string, word: string): MatchRange | null {
  let simplified = "";
  const origins: number[] = [];
  for (let index = 0; index < text.length; index++) {
    for (const letter of simplify(text[index])) {
      simplified += letter;
      origins.push(index);
    }
  }
  const at = simplified.indexOf(word);
  return at === -1 ? null : [origins[at], origins[at + word.length - 1] + 1];
}

/**
 * Finds every word of the query in at least one of the texts, ignoring case, accents, hyphens,
 * ayn or hamza signs and Arabic vowel marks.
 * Returns the matches in each text, or null when a word is in none of them.
 */
export function matchTexts(
  texts: readonly string[],
  query: string,
): MatchRange[][] | null {
  const matches = texts.map((): MatchRange[] => []);
  for (const word of simplify(query).split(/\s+/).filter(Boolean)) {
    const found = texts.map((text) => findWord(text, word));
    if (found.every((range) => range === null)) return null;
    found.forEach((range, index) => {
      if (range) matches[index].push(range);
    });
  }
  return matches;
}
