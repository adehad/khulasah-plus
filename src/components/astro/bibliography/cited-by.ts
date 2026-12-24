import type { PageConfig } from "@/config/page-config";
import type { SourceId } from "@/data/shared/sources";
import type { Citation } from "@/models/citation";
import {
  DhikrModel,
  ExpandModel,
  QasidaChapterModel,
  QasidaModel,
  WirdModel,
} from "@/models/recitation";
import { entryId, wirdEntryId } from "@/utils/entry-ids";

/** A dhikr in the place where a page shows it */
interface PlacedDhikr {
  dhikr: DhikrModel;
  elementId: string;
  /** Title of the section around it; empty when it has none */
  section: string;
  /** The number the page shows beside it */
  number?: number;
}

/** One dhikr that cites the work */
export interface CitingDhikr extends Omit<PlacedDhikr, "dhikr"> {
  arabic: string;
  translation: string;
  /** Citations of this one work */
  citations: Citation[];
}

/** One page's dhikr that cite the work, in the page's order */
export interface CitingPage {
  path: string;
  title: string;
  /** Title of the nearest page above it, which tells apart pages that share a title */
  parent: string;
  sections: { title: string; dhikr: CitingDhikr[] }[];
}

export interface SitePage extends Pick<PageConfig, "path" | "title"> {
  content: readonly unknown[];
}

const OPENING_WORDS = 7;

function opening(lines: readonly string[]): string {
  const words = lines.join(" ").split(/\s+/).filter(Boolean);
  return words.length > OPENING_WORDS
    ? `${words.slice(0, OPENING_WORDS).join(" ")}…`
    : words.join(" ");
}

function* dhikrIn(
  items: readonly unknown[],
  section = "",
): Generator<PlacedDhikr> {
  for (const [index, item] of items.entries()) {
    if (item instanceof DhikrModel) {
      yield { dhikr: item, elementId: entryId(index), section };
    } else if (item instanceof WirdModel) {
      for (const [i, entry] of item.entries.entries()) {
        if (entry instanceof DhikrModel)
          yield {
            dhikr: entry,
            elementId: wirdEntryId(item, index, i),
            section: item.title,
            number: i + 1,
          };
        else if (entry instanceof ExpandModel)
          yield* dhikrIn([entry], item.title);
      }
    } else if (
      item instanceof ExpandModel ||
      item instanceof QasidaModel ||
      item instanceof QasidaChapterModel
    ) {
      yield* dhikrIn(item.entries, item.title || section);
    }
  }
}

function parentTitle(path: string, titles: Map<string, string>): string {
  const above = path.slice(0, Math.max(path.lastIndexOf("/"), 0));
  return above ? (titles.get(above) ?? parentTitle(above, titles)) : "";
}

/** Lists, for each cited work, the places that cite it. A dhikr shown on two pages is listed under both. */
export function findCitingPages(
  pages: readonly SitePage[],
): Map<SourceId, CitingPage[]> {
  const titles = new Map(pages.map(({ path, title }) => [path, title]));
  const citingPages = new Map<SourceId, CitingPage[]>();

  for (const { path, title, content } of pages) {
    const placed = [...dhikrIn(content)];
    const hasSections = new Set(placed.map(({ section }) => section)).size > 1;
    const bySource = new Map<SourceId, CitingDhikr[]>();
    for (const { dhikr, ...place } of placed) {
      for (const [source, citations] of Map.groupBy(
        dhikr.citations,
        (citation) => citation.source,
      )) {
        const citing = bySource.get(source) ?? [];
        citing.push({
          ...place,
          arabic: opening(dhikr.entries.map((entry) => entry.arabic)),
          translation: opening(dhikr.entries.map((entry) => entry.translation)),
          citations,
        });
        bySource.set(source, citing);
      }
    }

    const parent = parentTitle(path, titles);
    for (const [source, dhikr] of bySource) {
      const sections = [
        ...Map.groupBy(dhikr, ({ section }) => (hasSections ? section : "")),
      ].map(([title, dhikr]) => ({ title, dhikr }));
      const citing = citingPages.get(source) ?? [];
      citing.push({ path, title, parent, sections });
      citingPages.set(source, citing);
    }
  }
  return citingPages;
}
