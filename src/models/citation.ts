import { SOURCES, type SourceId } from "@/data/shared/sources";

type SourceWith<Key extends string> = {
  [Id in SourceId]: Key extends keyof (typeof SOURCES)[Id] ? Id : never;
}[SourceId];

export interface Citation {
  source: SourceId;
  /** Hadith number, or volume and page */
  ref: string;
  url: string;
  /** The source has only some of the words, similar words, or the practice rather than the words */
  partial?: true;
  /** The source also gives the time or situation the Khulasah has the dhikr for */
  occasion?: true;
  /** A scholar graded the report fabricated, so it must not be quoted as a hadith */
  fabricated?: true;
}

/** Cites hadith by sunnah.com's own numbering, which differs from other sites and printed editions. */
export function hadith(
  source: SourceWith<"onSunnah">,
  ...numbers: string[]
): Citation[] {
  return numbers.map((ref) => ({
    source,
    ref,
    url: `https://sunnah.com/${source}:${ref}`,
  }));
}

/**
 * Cites a page of the edition on shamela.ws.
 *
 * @param ref - The printed volume and page, e.g. "29/512".
 * @param pageId - The page's ID in its shamela.ws URL, which is not the printed page number.
 */
export function shamelaPage(
  source: SourceWith<"shamelaBook">,
  ref: string,
  pageId: number,
): Citation {
  return {
    source,
    ref,
    url: `https://shamela.ws/book/${SOURCES[source].shamelaBook}/${pageId}`,
  };
}

/**
 * Cites a page of the scan on archive.org.
 *
 * @param ref - The printed page, e.g. "p. 154".
 * @param scan - The scan's index in its archive.org URL, counted from 0.
 */
export function archivePage(
  source: SourceWith<"archiveItem">,
  ref: string,
  scan: number,
): Citation {
  return {
    source,
    ref,
    url: `https://archive.org/details/${SOURCES[source].archiveItem}/page/n${scan}/mode/1up`,
  };
}

export function partial(...citations: Citation[]): Citation[] {
  return citations.map((citation) => ({ ...citation, partial: true }));
}

export function occasion(...citations: Citation[]): Citation[] {
  return citations.map((citation) => ({ ...citation, occasion: true }));
}

export function fabricated(...citations: Citation[]): Citation[] {
  return citations.map((citation) => ({ ...citation, fabricated: true }));
}

const RANK = Object.keys(SOURCES);

/** Puts citations in the order of {@link SOURCES}, keeping the given order within each source. */
export function rankCitations(citations: readonly Citation[]): Citation[] {
  return citations.toSorted(
    (a, b) => RANK.indexOf(a.source) - RANK.indexOf(b.source),
  );
}
