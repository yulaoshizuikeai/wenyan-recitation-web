import type { DynastyEra, GenreCategory } from "../data/articleTaxonomy";

export interface ArticlePickerPrefs {
  dynasty: DynastyEra;
  genre: GenreCategory;
  onlyGaoKao72: boolean;
  ignoreGlobalScope: boolean;
  recentArticleIds: string[];
}

export type CatalogMasteryFilter = "ALL" | "UNLEARNED" | "LEARNING" | "MASTERED" | "BOTTLENECK";

export interface CatalogFilterPrefs {
  dynasty: DynastyEra;
  genre: GenreCategory;
  mastery: CatalogMasteryFilter;
  layout: "volumes" | "grid";
}

export type AnkiDeckFilterPref = "ALL" | "REQUIRED" | "SELECTIVE" | "ELECTIVE";

export interface CramFilterPrefs {
  activeModule: string;
  viewStyle: "card" | "list";
  onlyWeak: boolean;
  isShuffled: boolean;
  isListMasked: boolean;
}

export const ARTICLE_PICKER_PREFS_KEY = "wenyan_article_picker_prefs";
export const CATALOG_FILTER_PREFS_KEY = "wenyan_catalog_filter_prefs";
export const ANKI_DECK_FILTER_PREF_KEY = "wenyan_anki_deck_filter_pref";
export const CRAM_FILTER_PREFS_KEY = "wenyan_cram_filter_prefs";

export const PICKER_PREFS_STORAGE_KEYS = [
  ARTICLE_PICKER_PREFS_KEY,
  CATALOG_FILTER_PREFS_KEY,
  ANKI_DECK_FILTER_PREF_KEY,
  CRAM_FILTER_PREFS_KEY
] as const;

const VALID_DYNASTIES = new Set<DynastyEra>([
  "ALL",
  "PRE_QIN",
  "HAN_WEI",
  "TANG_WUDAI",
  "SONG",
  "YUAN_MING_QING"
]);

const VALID_GENRES = new Set<GenreCategory>([
  "ALL",
  "POETRY",
  "CI_QU",
  "FU",
  "PROSE"
]);

const VALID_CATALOG_MASTERY = new Set<CatalogMasteryFilter>([
  "ALL",
  "UNLEARNED",
  "LEARNING",
  "MASTERED",
  "BOTTLENECK"
]);

const VALID_CATALOG_LAYOUTS = new Set<"volumes" | "grid">(["volumes", "grid"]);

const VALID_ANKI_FILTERS = new Set<AnkiDeckFilterPref>([
  "ALL",
  "REQUIRED",
  "SELECTIVE",
  "ELECTIVE"
]);

const VALID_CRAM_VIEW_STYLES = new Set<"card" | "list">(["card", "list"]);

const DEFAULT_ARTICLE_PICKER_PREFS: ArticlePickerPrefs = {
  dynasty: "ALL",
  genre: "ALL",
  onlyGaoKao72: false,
  ignoreGlobalScope: false,
  recentArticleIds: []
};

const DEFAULT_CATALOG_FILTER_PREFS: CatalogFilterPrefs = {
  dynasty: "ALL",
  genre: "ALL",
  mastery: "ALL",
  layout: "volumes"
};

const DEFAULT_ANKI_DECK_FILTER_PREF: AnkiDeckFilterPref = "ALL";

const DEFAULT_CRAM_FILTER_PREFS: CramFilterPrefs = {
  activeModule: "ALL",
  viewStyle: "card",
  onlyWeak: false,
  isShuffled: false,
  isListMasked: true
};

function getStorage(): Storage | null {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return null;
    }
    return window.localStorage;
  } catch {
    return null;
  }
}

function readRawJson(key: string): unknown {
  const storage = getStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function writeRawJson(key: string, value: unknown): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or security errors
  }
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function sanitizeRecentArticleIds(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of raw) {
    if (typeof item !== "string") continue;
    const trimmed = item.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    result.push(trimmed);
  }
  return result;
}

function sanitizeArticlePickerPrefs(raw: unknown): ArticlePickerPrefs {
  if (!isPlainRecord(raw)) {
    return { ...DEFAULT_ARTICLE_PICKER_PREFS, recentArticleIds: [] };
  }
  const dynasty =
    typeof raw.dynasty === "string" && VALID_DYNASTIES.has(raw.dynasty as DynastyEra)
      ? (raw.dynasty as DynastyEra)
      : DEFAULT_ARTICLE_PICKER_PREFS.dynasty;
  const genre =
    typeof raw.genre === "string" && VALID_GENRES.has(raw.genre as GenreCategory)
      ? (raw.genre as GenreCategory)
      : DEFAULT_ARTICLE_PICKER_PREFS.genre;
  const onlyGaoKao72 =
    typeof raw.onlyGaoKao72 === "boolean"
      ? raw.onlyGaoKao72
      : DEFAULT_ARTICLE_PICKER_PREFS.onlyGaoKao72;
  const ignoreGlobalScope =
    typeof raw.ignoreGlobalScope === "boolean"
      ? raw.ignoreGlobalScope
      : DEFAULT_ARTICLE_PICKER_PREFS.ignoreGlobalScope;
  const recentArticleIds = sanitizeRecentArticleIds(raw.recentArticleIds);

  return {
    dynasty,
    genre,
    onlyGaoKao72,
    ignoreGlobalScope,
    recentArticleIds
  };
}

function sanitizeCatalogFilterPrefs(raw: unknown): CatalogFilterPrefs {
  if (!isPlainRecord(raw)) {
    return { ...DEFAULT_CATALOG_FILTER_PREFS };
  }
  const dynasty =
    typeof raw.dynasty === "string" && VALID_DYNASTIES.has(raw.dynasty as DynastyEra)
      ? (raw.dynasty as DynastyEra)
      : DEFAULT_CATALOG_FILTER_PREFS.dynasty;
  const genre =
    typeof raw.genre === "string" && VALID_GENRES.has(raw.genre as GenreCategory)
      ? (raw.genre as GenreCategory)
      : DEFAULT_CATALOG_FILTER_PREFS.genre;
  const mastery =
    typeof raw.mastery === "string" && VALID_CATALOG_MASTERY.has(raw.mastery as CatalogMasteryFilter)
      ? (raw.mastery as CatalogMasteryFilter)
      : DEFAULT_CATALOG_FILTER_PREFS.mastery;
  const layout =
    typeof raw.layout === "string" && VALID_CATALOG_LAYOUTS.has(raw.layout as "volumes" | "grid")
      ? (raw.layout as "volumes" | "grid")
      : DEFAULT_CATALOG_FILTER_PREFS.layout;

  return { dynasty, genre, mastery, layout };
}

function sanitizeAnkiDeckFilterPref(raw: unknown): AnkiDeckFilterPref {
  if (typeof raw === "string" && VALID_ANKI_FILTERS.has(raw as AnkiDeckFilterPref)) {
    return raw as AnkiDeckFilterPref;
  }
  return DEFAULT_ANKI_DECK_FILTER_PREF;
}

function sanitizeCramFilterPrefs(raw: unknown): CramFilterPrefs {
  if (!isPlainRecord(raw)) {
    return { ...DEFAULT_CRAM_FILTER_PREFS };
  }
  const activeModule =
    typeof raw.activeModule === "string" && raw.activeModule.trim().length > 0
      ? raw.activeModule
      : DEFAULT_CRAM_FILTER_PREFS.activeModule;
  const viewStyle =
    typeof raw.viewStyle === "string" && VALID_CRAM_VIEW_STYLES.has(raw.viewStyle as "card" | "list")
      ? (raw.viewStyle as "card" | "list")
      : DEFAULT_CRAM_FILTER_PREFS.viewStyle;
  const onlyWeak =
    typeof raw.onlyWeak === "boolean"
      ? raw.onlyWeak
      : DEFAULT_CRAM_FILTER_PREFS.onlyWeak;
  const isShuffled =
    typeof raw.isShuffled === "boolean"
      ? raw.isShuffled
      : DEFAULT_CRAM_FILTER_PREFS.isShuffled;
  const isListMasked =
    typeof raw.isListMasked === "boolean"
      ? raw.isListMasked
      : DEFAULT_CRAM_FILTER_PREFS.isListMasked;

  return { activeModule, viewStyle, onlyWeak, isShuffled, isListMasked };
}

export function getArticlePickerPrefs(): ArticlePickerPrefs {
  return sanitizeArticlePickerPrefs(readRawJson(ARTICLE_PICKER_PREFS_KEY));
}

export function saveArticlePickerPrefs(patch: Partial<ArticlePickerPrefs>): ArticlePickerPrefs {
  const current = getArticlePickerPrefs();
  const next = sanitizeArticlePickerPrefs({ ...current, ...patch });
  writeRawJson(ARTICLE_PICKER_PREFS_KEY, next);
  return next;
}

export function recordRecentArticleId(articleId: string, maxCount = 5): string[] {
  const current = getArticlePickerPrefs();
  const normalizedId = typeof articleId === "string" ? articleId.trim() : "";
  const limit = Number.isFinite(maxCount) && maxCount > 0 ? Math.floor(maxCount) : 0;
  if (!normalizedId || limit === 0) {
    const truncated = current.recentArticleIds.slice(0, limit);
    if (truncated.length !== current.recentArticleIds.length) {
      saveArticlePickerPrefs({ recentArticleIds: truncated });
    }
    return truncated;
  }
  const nextIds = [
    normalizedId,
    ...current.recentArticleIds.filter(id => id !== normalizedId)
  ].slice(0, limit);
  saveArticlePickerPrefs({ recentArticleIds: nextIds });
  return nextIds;
}

export function getCatalogFilterPrefs(): CatalogFilterPrefs {
  return sanitizeCatalogFilterPrefs(readRawJson(CATALOG_FILTER_PREFS_KEY));
}

export function saveCatalogFilterPrefs(patch: Partial<CatalogFilterPrefs>): CatalogFilterPrefs {
  const current = getCatalogFilterPrefs();
  const next = sanitizeCatalogFilterPrefs({ ...current, ...patch });
  writeRawJson(CATALOG_FILTER_PREFS_KEY, next);
  return next;
}

export function getAnkiDeckFilterPref(): AnkiDeckFilterPref {
  const storage = getStorage();
  if (!storage) return DEFAULT_ANKI_DECK_FILTER_PREF;
  try {
    const raw = storage.getItem(ANKI_DECK_FILTER_PREF_KEY);
    if (!raw) return DEFAULT_ANKI_DECK_FILTER_PREF;
    if (VALID_ANKI_FILTERS.has(raw as AnkiDeckFilterPref)) {
      return raw as AnkiDeckFilterPref;
    }
    const parsed = JSON.parse(raw);
    return sanitizeAnkiDeckFilterPref(parsed);
  } catch {
    return DEFAULT_ANKI_DECK_FILTER_PREF;
  }
}

export function saveAnkiDeckFilterPref(filter: AnkiDeckFilterPref): AnkiDeckFilterPref {
  const next = sanitizeAnkiDeckFilterPref(filter);
  const storage = getStorage();
  if (storage) {
    try {
      storage.setItem(ANKI_DECK_FILTER_PREF_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }
  return next;
}

export function getCramFilterPrefs(): CramFilterPrefs {
  return sanitizeCramFilterPrefs(readRawJson(CRAM_FILTER_PREFS_KEY));
}

export function saveCramFilterPrefs(patch: Partial<CramFilterPrefs>): CramFilterPrefs {
  const current = getCramFilterPrefs();
  const next = sanitizeCramFilterPrefs({ ...current, ...patch });
  writeRawJson(CRAM_FILTER_PREFS_KEY, next);
  return next;
}
