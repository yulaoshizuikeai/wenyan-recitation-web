import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  ARTICLE_PICKER_PREFS_KEY,
  CATALOG_FILTER_PREFS_KEY,
  ANKI_DECK_FILTER_PREF_KEY,
  CRAM_FILTER_PREFS_KEY,
  getArticlePickerPrefs,
  saveArticlePickerPrefs,
  recordRecentArticleId,
  getCatalogFilterPrefs,
  saveCatalogFilterPrefs,
  getAnkiDeckFilterPref,
  saveAnkiDeckFilterPref,
  getCramFilterPrefs,
  saveCramFilterPrefs
} from "../src/storage/pickerPreferences";

class FakeStorage implements Storage {
  private map = new Map<string, string>();
  get length(): number {
    return this.map.size;
  }
  clear(): void {
    this.map.clear();
  }
  getItem(key: string): string | null {
    return this.map.has(key) ? this.map.get(key)! : null;
  }
  key(index: number): string | null {
    return Array.from(this.map.keys())[index] ?? null;
  }
  removeItem(key: string): void {
    this.map.delete(key);
  }
  setItem(key: string, value: string): void {
    this.map.set(key, String(value));
  }
}

describe("pickerPreferences", () => {
  let fakeStorage: FakeStorage;
  const originalWindow = (globalThis as any).window;

  beforeEach(() => {
    fakeStorage = new FakeStorage();
    (globalThis as any).window = { localStorage: fakeStorage };
  });

  afterEach(() => {
    if (originalWindow === undefined) {
      delete (globalThis as any).window;
    } else {
      (globalThis as any).window = originalWindow;
    }
  });

  it("returns default values when storage is empty", () => {
    expect(getArticlePickerPrefs()).toEqual({
      dynasty: "ALL",
      genre: "ALL",
      onlyGaoKao72: false,
      ignoreGlobalScope: false,
      recentArticleIds: []
    });
    expect(getCatalogFilterPrefs()).toEqual({
      dynasty: "ALL",
      genre: "ALL",
      mastery: "ALL",
      layout: "volumes"
    });
    expect(getAnkiDeckFilterPref()).toBe("ALL");
    expect(getCramFilterPrefs()).toEqual({
      activeModule: "ALL",
      viewStyle: "card",
      onlyWeak: false,
      isShuffled: false,
      isListMasked: true
    });
  });

  it("falls back safely in SSR / no-window environments", () => {
    delete (globalThis as any).window;

    expect(getArticlePickerPrefs().dynasty).toBe("ALL");
    expect(saveArticlePickerPrefs({ dynasty: "SONG" }).dynasty).toBe("SONG");
    expect(recordRecentArticleId("art_1")).toEqual(["art_1"]);
    expect(getCatalogFilterPrefs().layout).toBe("volumes");
    expect(saveCatalogFilterPrefs({ layout: "grid" }).layout).toBe("grid");
    expect(getAnkiDeckFilterPref()).toBe("ALL");
    expect(saveAnkiDeckFilterPref("REQUIRED")).toBe("REQUIRED");
    expect(getCramFilterPrefs().isListMasked).toBe(true);
    expect(saveCramFilterPrefs({ isShuffled: true }).isShuffled).toBe(true);
  });

  it("saves and reads preferences with partial patches", () => {
    saveArticlePickerPrefs({ dynasty: "TANG_WUDAI", onlyGaoKao72: true });
    saveArticlePickerPrefs({ genre: "POETRY", ignoreGlobalScope: true });
    expect(getArticlePickerPrefs()).toEqual({
      dynasty: "TANG_WUDAI",
      genre: "POETRY",
      onlyGaoKao72: true,
      ignoreGlobalScope: true,
      recentArticleIds: []
    });

    saveCatalogFilterPrefs({ dynasty: "SONG", mastery: "BOTTLENECK" });
    saveCatalogFilterPrefs({ layout: "grid", genre: "CI_QU" });
    expect(getCatalogFilterPrefs()).toEqual({
      dynasty: "SONG",
      genre: "CI_QU",
      mastery: "BOTTLENECK",
      layout: "grid"
    });

    saveAnkiDeckFilterPref("SELECTIVE");
    expect(getAnkiDeckFilterPref()).toBe("SELECTIVE");

    saveCramFilterPrefs({ activeModule: "MODULE_BX_1", viewStyle: "list", isListMasked: false });
    saveCramFilterPrefs({ onlyWeak: true, isShuffled: true });
    expect(getCramFilterPrefs()).toEqual({
      activeModule: "MODULE_BX_1",
      viewStyle: "list",
      onlyWeak: true,
      isShuffled: true,
      isListMasked: false
    });
  });

  it("recovers gracefully from corrupted JSON in localStorage", () => {
    fakeStorage.setItem(ARTICLE_PICKER_PREFS_KEY, "{broken-json");
    fakeStorage.setItem(CATALOG_FILTER_PREFS_KEY, "not valid json");
    fakeStorage.setItem(ANKI_DECK_FILTER_PREF_KEY, "{broken");
    fakeStorage.setItem(CRAM_FILTER_PREFS_KEY, "[]");

    expect(getArticlePickerPrefs()).toEqual({
      dynasty: "ALL",
      genre: "ALL",
      onlyGaoKao72: false,
      ignoreGlobalScope: false,
      recentArticleIds: []
    });
    expect(getCatalogFilterPrefs()).toEqual({
      dynasty: "ALL",
      genre: "ALL",
      mastery: "ALL",
      layout: "volumes"
    });
    expect(getAnkiDeckFilterPref()).toBe("ALL");
    expect(getCramFilterPrefs()).toEqual({
      activeModule: "ALL",
      viewStyle: "card",
      onlyWeak: false,
      isShuffled: false,
      isListMasked: true
    });
  });

  it("falls back to defaults for invalid enum values and wrong types", () => {
    fakeStorage.setItem(
      ARTICLE_PICKER_PREFS_KEY,
      JSON.stringify({
        dynasty: "QING_INVALID",
        genre: "NOVEL",
        onlyGaoKao72: "yes",
        ignoreGlobalScope: 1,
        recentArticleIds: ["art_1", "", 123, "art_1", "art_2"]
      })
    );
    expect(getArticlePickerPrefs()).toEqual({
      dynasty: "ALL",
      genre: "ALL",
      onlyGaoKao72: false,
      ignoreGlobalScope: false,
      recentArticleIds: ["art_1", "art_2"]
    });

    fakeStorage.setItem(
      CATALOG_FILTER_PREFS_KEY,
      JSON.stringify({
        dynasty: "INVALID",
        genre: "INVALID",
        mastery: "EXPERT",
        layout: "table"
      })
    );
    expect(getCatalogFilterPrefs()).toEqual({
      dynasty: "ALL",
      genre: "ALL",
      mastery: "ALL",
      layout: "volumes"
    });

    fakeStorage.setItem(ANKI_DECK_FILTER_PREF_KEY, "UNKNOWN_TIER");
    expect(getAnkiDeckFilterPref()).toBe("ALL");

    fakeStorage.setItem(
      CRAM_FILTER_PREFS_KEY,
      JSON.stringify({
        activeModule: "   ",
        viewStyle: "grid",
        onlyWeak: "true",
        isShuffled: 0,
        isListMasked: "false"
      })
    );
    expect(getCramFilterPrefs()).toEqual({
      activeModule: "ALL",
      viewStyle: "card",
      onlyWeak: false,
      isShuffled: false,
      isListMasked: true
    });
  });

  it("deduplicates, prepends latest, and truncates recentArticleIds", () => {
    recordRecentArticleId("a1");
    recordRecentArticleId("a2");
    recordRecentArticleId("a3");
    recordRecentArticleId("a4");
    recordRecentArticleId("a5");
    expect(getArticlePickerPrefs().recentArticleIds).toEqual(["a5", "a4", "a3", "a2", "a1"]);

    // Adding a 6th truncates the oldest (a1)
    recordRecentArticleId("a6");
    expect(getArticlePickerPrefs().recentArticleIds).toEqual(["a6", "a5", "a4", "a3", "a2"]);

    // Recording an existing id moves it to the front without duplication
    recordRecentArticleId("a3");
    expect(getArticlePickerPrefs().recentArticleIds).toEqual(["a3", "a6", "a5", "a4", "a2"]);

    // Custom maxCount truncates to the requested limit
    const truncated = recordRecentArticleId("a7", 3);
    expect(truncated).toEqual(["a7", "a3", "a6"]);
    expect(getArticlePickerPrefs().recentArticleIds).toEqual(["a7", "a3", "a6"]);
  });

  it("handles storage read/write exceptions without throwing", () => {
    const throwingStorage: Storage = {
      length: 0,
      clear() {},
      key() {
        return null;
      },
      removeItem() {},
      getItem() {
        throw new Error("SecurityError");
      },
      setItem() {
        throw new Error("QuotaExceededError");
      }
    };
    (globalThis as any).window = { localStorage: throwingStorage };

    expect(() => getArticlePickerPrefs()).not.toThrow();
    expect(() => saveArticlePickerPrefs({ dynasty: "SONG" })).not.toThrow();
    expect(() => getCatalogFilterPrefs()).not.toThrow();
    expect(() => saveCatalogFilterPrefs({ layout: "grid" })).not.toThrow();
    expect(() => getAnkiDeckFilterPref()).not.toThrow();
    expect(() => saveAnkiDeckFilterPref("ELECTIVE")).not.toThrow();
    expect(() => getCramFilterPrefs()).not.toThrow();
    expect(() => saveCramFilterPrefs({ onlyWeak: true })).not.toThrow();
  });
});
