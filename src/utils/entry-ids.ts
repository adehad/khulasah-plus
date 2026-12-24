import type { WirdModel } from "@/models/recitation";
import { slugify } from "./string";

/** Element ID of an entry that stands directly on its page or in an expandable section */
export function entryId(index: number): string {
  return `${index + 1}`;
}

/** Element ID of an entry in a wird; an untitled wird is told apart by its own place on the page */
export function wirdEntryId(
  { title }: Pick<WirdModel, "title">,
  wirdIndex: number,
  entryIndex: number,
): string {
  return `${title ? slugify(title) : wirdIndex}-${entryIndex + 1}`;
}
