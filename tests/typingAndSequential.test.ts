import { describe, it, expect } from "vitest";
import { normalizeRecallText } from "../src/components/TypingRecallInput";

describe("Track L2.3 Helpers (Typing Recall)", () => {
  describe("normalizeRecallText", () => {
    it("strips whitespace, common punctuation, fullwidth and halfwidth quotes and brackets", () => {
      const raw = "  【填空正解】故木受绳则直，金就砺则利！ (荀子) \n\t";
      expect(normalizeRecallText(raw)).toBe("填空正解故木受绳则直金就砺则利荀子");
    });

    it("leaves Chinese characters and Latin letters intact without punctuation", () => {
      const text = "白日依山尽黄河入海流";
      expect(normalizeRecallText(text)).toBe("白日依山尽黄河入海流");
    });

    it("handles empty or punctuation-only string", () => {
      expect(normalizeRecallText("")).toBe("");
      expect(normalizeRecallText("，。！？；：、“”‘’")).toBe("");
    });
  });
});
