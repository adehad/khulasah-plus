import type { Citation } from "./citation";

/**
 * Configuration for audio playback associated with a recitation.
 */
export interface AudioConfig {
  /** URL to the audio file (typically OPUS format) */
  url: string;
  /** Optional title for the audio (falls back to filename if not provided) */
  title?: string;
  /** Start playback from this time in seconds */
  startTime?: number;
  /** Pause playback when reaching this time in seconds */
  endTime?: number;
}

/** Repeat count above which a dhikr counter widget is shown instead of just text */
export const DHIKR_COUNTER_THRESHOLD = 50;

/**
 * Represents a single recitation entry containing the original Arabic text,
 * its transliteration, and its translation.
 *
 * @property arabic - The original Arabic text of the recitation.
 * @property translit - The transliteration of the Arabic text.
 * @property translation - The translation of the recitation into another language.
 */
export interface RecitationEntry {
  arabic: string;
  translit: string;
  translation: string;
}

/**
 * Represents a single dhikr (remembrance) entry with its Arabic text, transliteration,
 * translation, and the number of times it should be repeated.
 *
 * @implements {RecitationEntry}
 */
export class DhikrEntryModel implements RecitationEntry {
  arabic: string;
  translit: string;
  translation: string;
  repeat: number;
  enableCounter?: boolean;

  constructor({
    arabic,
    translit,
    translation,
    repeat = 1,
    enableCounter,
  }: {
    arabic: string;
    translit: string;
    translation: string;
    repeat?: number;
    enableCounter?: boolean;
  }) {
    this.arabic = arabic;
    this.translit = translit;
    this.translation = translation;
    this.repeat = repeat;
    this.enableCounter = enableCounter;
  }
}

/** One word or short phrase, with its own transliteration and meaning */
export type DhikrWord = [arabic: string, translit: string, translation: string];

/**
 * A line of a dhikr whose words are each shown with their own meaning, such as a list of Allah's Names.
 * The line is what is recited in one breath, so its words stay together in one row.
 *
 * @implements {RecitationEntry}
 */
export class DhikrWordsEntryModel implements RecitationEntry {
  words: DhikrWord[];

  constructor(words: DhikrWord[]) {
    this.words = words;
  }

  get arabic() {
    return this.words.map(([arabic]) => arabic).join(" ");
  }

  get translit() {
    return this.words.map(([, translit]) => translit).join(" ");
  }

  get translation() {
    return this.words.map(([, , translation]) => translation).join(", ");
  }
}

/**
 * Represents a single entry of Quran recitation, including the Arabic text,
 * its transliteration, translation, and verse number.
 *
 * @implements {RecitationEntry}
 */
export class QuranEntryModel implements RecitationEntry {
  arabic: string;
  translit: string;
  translation: string;
  verse: number;
  /** Only needed outside a QuranModel (e.g. inside a QasidaVerseModel), where no parent carries the surah */
  surah?: number;

  constructor({
    arabic,
    translit,
    translation,
    verse,
    surah,
  }: {
    arabic: string;
    translit: string;
    translation: string;
    verse: number;
    surah?: number;
  }) {
    this.arabic = arabic;
    this.translit = translit;
    this.translation = translation;
    this.verse = verse;
    this.surah = surah;
  }
}

/**
 * Represents a Quranic verse that appears inside a DhikrModel.
 * Unlike QuranEntryModel (used inside QuranModel), this carries its own
 * surah context since there is no parent QuranModel to provide it.
 * Surah name is looked up from SURAH_NAMES at render time.
 *
 * @implements {RecitationEntry}
 */
export class QuranDhikrEntryModel implements RecitationEntry {
  arabic: string;
  translit: string;
  translation: string;
  verse: number;
  surah: number;
  repeat: number;
  enableCounter?: boolean;

  constructor({
    arabic,
    translit,
    translation,
    verse,
    surah,
    repeat = 1,
    enableCounter,
  }: {
    arabic: string;
    translit: string;
    translation: string;
    verse: number;
    surah: number;
    repeat?: number;
    enableCounter?: boolean;
  }) {
    this.arabic = arabic;
    this.translit = translit;
    this.translation = translation;
    this.verse = verse;
    this.surah = surah;
    this.repeat = repeat;
    this.enableCounter = enableCounter;
  }
}

/**
 * Represents a single entry of Qasida verse.
 *
 * @implements {RecitationEntry}
 */
export class QasidaEntryModel implements RecitationEntry {
  arabic: string;
  translit: string;
  translation: string;

  constructor({
    arabic,
    translit,
    translation,
  }: {
    arabic: string;
    translit: string;
    translation: string;
  }) {
    this.arabic = arabic;
    this.translit = translit;
    this.translation = translation;
  }
}

export class QasidaVerseModel {
  entries: (QasidaEntryModel | QuranEntryModel)[];
  chorus: boolean;
  /** Times the verse is recited, as hadrahs prescribe for litany lines */
  repeat: number;

  constructor({
    entries,
    chorus = false,
    repeat = 1,
  }: {
    entries: (QasidaEntryModel | QuranEntryModel)[];
    chorus?: boolean;
    repeat?: number;
  }) {
    this.entries = entries;
    this.chorus = chorus;
    this.repeat = repeat;
  }
}

/**
 * Base class for recitation models.
 *
 * Represents a generic recitation item, such as a dhikr or a Quran recitation.
 *
 * @property title - The title of the recitation.
 * @property instruction - Optional instructions for the recitation; multi-line text is folded (see foldText).
 */
export abstract class BaseRecitationModel {
  public instruction?: string;

  constructor(
    public title: string,
    instruction?: string,
  ) {
    this.instruction = instruction && foldText(instruction);
  }
}

/**
 * Reads prose the way a YAML folded block does, so long text can be written as an indented template literal:
 * indentation is ignored, single line breaks join into spaces, and blank lines separate paragraphs.
 */
export function foldText(text: string): string {
  return text
    .split(/\n[ \t]*\n/)
    .map((paragraph) =>
      paragraph
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .join(" "),
    )
    .filter(Boolean)
    .join("\n\n");
}

/**
 * A collapsible wrapper for grouping recitation content.
 *
 * Useful for optional sections or logically grouping content on a single page.
 *
 * @extends BaseRecitationModel
 *
 * @property {BaseRecitationModel[]} entries - The content to show when expanded.
 * @property {boolean} startExpanded - Whether to start in expanded state (default: false).
 *
 * @example
 * new ExpandModel({
 *   title: "Optional Istighfar",
 *   entries: [new DhikrModel(...)],
 *   startExpanded: false,
 * })
 */
export class ExpandModel extends BaseRecitationModel {
  entries: BaseRecitationModel[];
  startExpanded: boolean;

  constructor({
    title,
    entries,
    startExpanded = false,
  }: {
    title: string;
    entries: BaseRecitationModel[];
    startExpanded?: boolean;
  }) {
    super(title, "");
    this.entries = entries;
    this.startExpanded = startExpanded;
  }
}

/**
 * Represents a model for a Dhikr recitation.
 *
 * @extends BaseRecitationModel
 *
 * @property {DhikrEntryModel[]} entries - The list of Dhikr entries associated with this model.
 */
export class DhikrModel extends BaseRecitationModel {
  /** Number of times to repeat the entire dhikr (all entries together) */
  repeat: number;
  entries: (DhikrEntryModel | DhikrWordsEntryModel | QuranDhikrEntryModel)[];
  /** Where the dhikr is found or draws from; the wording there can differ */
  citations: Citation[];

  constructor({
    entries,
    instruction,
    title,
    repeat = 1,
    citations = [],
  }: {
    entries?: (DhikrEntryModel | DhikrWordsEntryModel | QuranDhikrEntryModel)[];
    instruction?: string;
    title?: string;
    repeat?: number;
    citations?: Citation[];
  }) {
    super(title ?? "", instruction);
    this.entries = entries ?? [];
    this.repeat = repeat;
    this.citations = citations;
  }
}

export class WirdModel extends BaseRecitationModel {
  entries: (DhikrModel | QuranModel | ExpandModel)[];
  audio?: AudioConfig;

  constructor({
    title,
    entries,
    instruction,
    audio,
  }: {
    title: string;
    entries: (DhikrModel | QuranModel | ExpandModel)[];
    instruction?: string;
    audio?: AudioConfig;
  }) {
    super(title, instruction);
    this.entries = entries;
    this.audio = audio;
  }
}

/** A rubric that stands alone between links or sections, with nothing to recite under it */
export function only_instruction(instruction: string) {
  return new WirdModel({ title: "", instruction, entries: [] });
}

/**
 * Represents a Quran recitation model.
 *
 * @extends BaseRecitationModel
 *
 * @property {string} title - The title of the recitation.
 * @property {number} surah - The surah number associated with the recitation.
 * @property {QuranEntryModel[]} entries - The list of Quran entry models.
 */
export class QuranModel extends BaseRecitationModel {
  surah: number;
  entries: QuranEntryModel[];
  basmallah: boolean;
  repeat: number;

  constructor({
    title,
    surah,
    entries,
    instruction,
    basmallah = false,
    repeat = 1,
  }: {
    title: string;
    surah: number;
    entries: QuranEntryModel[];
    instruction?: string;
    basmallah?: boolean;
    repeat?: number;
  }) {
    super(title, instruction);
    this.surah = surah;
    this.entries = entries;
    this.basmallah = basmallah;
    this.repeat = repeat;
  }
}

/**
 * Represents a chapter within a Qasida.
 *
 * @extends BaseRecitationModel
 */
export class QasidaChapterModel extends BaseRecitationModel {
  number: number;
  entries: (QasidaVerseModel | QasidaChapterModel | ExpandModel)[];

  constructor({
    number,
    title,
    entries,
    instruction,
  }: {
    number: number;
    title: string;
    entries: (QasidaVerseModel | QasidaChapterModel | ExpandModel)[];
    instruction?: string;
  }) {
    super(title, instruction);
    this.number = number;
    this.entries = entries;
  }
}

/**
 * Represents a Qasida recitation model.
 *
 * @extends BaseRecitationModel
 *
 * @property {string} title - The title of the recitation.
 * @property {(QasidaChapterModel | QasidaVerseModel | ExpandModel)[]} entries - The list of Qasida entry models.
 */
export class QasidaModel extends BaseRecitationModel {
  entries: (QasidaVerseModel | QasidaChapterModel | ExpandModel)[];
  audio?: AudioConfig;

  constructor({
    title,
    entries,
    instruction,
    audio,
  }: {
    title: string;
    entries: (QasidaVerseModel | QasidaChapterModel | ExpandModel)[];
    instruction?: string;
    audio?: AudioConfig;
  }) {
    super(title, instruction);
    this.entries = entries;
    this.audio = audio;
  }
}
