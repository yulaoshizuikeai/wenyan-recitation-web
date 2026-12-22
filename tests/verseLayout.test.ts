import { describe, it, expect } from "vitest";
import { ALL_ARTICLES } from "../src/data/curriculumData";
import { tokenizeArticleParagraphs } from "../src/domain/cloze/keywordExtractor";
import {
  formatVerseParagraphs,
  isVerseGenre,
  splitParagraphTokensIntoVerseLines,
  splitVerseLineTokensIntoClauses
} from "../src/domain/cloze/verseLayout";

describe("verseLayout", () => {
  it("identifies poetry genres requiring verse line layout", () => {
    expect(isVerseGenre("诗")).toBe(true);
    expect(isVerseGenre("乐府")).toBe(true);
    expect(isVerseGenre("歌行")).toBe(true);

    expect(isVerseGenre("散文")).toBe(false);
    expect(isVerseGenre("词")).toBe(false);
    expect(isVerseGenre("曲")).toBe(false);
    expect(isVerseGenre("文赋")).toBe(false);
    expect(isVerseGenre("辞赋")).toBe(false);
    expect(isVerseGenre(undefined)).toBe(false);
  });

  it("formats 《李凭箜篌引》 into 3 stanzas (2, 2, 3 couplet lines) without orphan wraps", () => {
    const poem = ALL_ARTICLES.find(a => a.id === "art_xb2_recite_02");
    expect(poem).toBeDefined();

    const stanzas = formatVerseParagraphs(poem!.fullContent);
    expect(stanzas.map(s => s.length)).toEqual([2, 2, 3]);
    expect(stanzas[0]).toEqual([
      "吴丝蜀桐张高秋，空山凝云颓不流。",
      "江娥啼竹素女愁，李凭中国弹箜篌。"
    ]);
    expect(stanzas[1]).toEqual([
      "昆山玉碎凤凰叫，芙蓉泣露香兰笑。",
      "十二门前融冷光，二十三丝动紫皇。"
    ]);
    expect(stanzas[2]).toEqual([
      "女娲炼石补天处，石破天惊逗秋雨。",
      "梦入神山教神妪，老鱼跳波瘦蛟舞。",
      "吴质不眠倚桂树，露脚斜飞湿寒兔。"
    ]);
  });

  it("keeps short paired questions/answers on a single line while splitting on ； and 。", () => {
    const dange = ALL_ARTICLES.find(a => a.id === "art_bx1_04")!;
    const dangeLines = formatVerseParagraphs(dange.fullContent).flat();
    expect(dangeLines).toContain("何以解忧？唯有杜康。");
    expect(dangeLines).toContain("对酒当歌，人生几何！");

    const jinse = ALL_ARTICLES.find(a => a.id === "art_xb2_recite_03")!;
    const jinseLines = formatVerseParagraphs(jinse.fullContent).flat();
    expect(jinseLines).toContain("此情可待成追忆？只是当时已惘然。");

    const chunjiang = ALL_ARTICLES.find(a => a.id === "art_xb1_recite_02")!;
    const cjLines = formatVerseParagraphs(chunjiang.fullContent).flat();
    expect(cjLines).toContain("江流宛转绕芳甸，月照花林皆似霰；");
    expect(cjLines).toContain("江畔何人初见月？江月何年初照人？");
  });

  it("keeps closing quotes attached to the preceding verse line across tokens", () => {
    const { lines } = splitParagraphTokensIntoVerseLines([
      { id: 1, originalText: "及时相遣归，炼得迎新妇", isMasked: true },
      { id: 2, originalText: "。", isMasked: false },
      { id: 3, originalText: "”", isMasked: false },
      { id: 4, originalText: "府吏默无声。", isMasked: false }
    ]);

    expect(lines).toHaveLength(2);
    expect(lines[0].map(t => t.originalText).join("")).toBe("及时相遣归，炼得迎新妇。”");
    expect(lines[1].map(t => t.originalText).join("")).toBe("府吏默无声。");
  });

  it("preserves exact masked tokens and IDs across L0–L4 when splitting lines and clauses", () => {
    const poem = ALL_ARTICLES.find(a => a.id === "art_xb2_recite_02")!;
    const keywords = ["吴丝", "箜篌", "紫皇", "石破天惊", "寒兔"];

    for (const level of [0, 1, 2, 3, 4]) {
      const paras = tokenizeArticleParagraphs(poem.fullContent, level, keywords);
      const originalMasked = paras.flat().filter(t => t.isMasked);

      let nextLineSubId = 200000;
      let nextClauseSubId = 300000;
      const flattenedAfterSplit = paras.flatMap(p => {
        const lineRes = splitParagraphTokensIntoVerseLines(p, nextLineSubId);
        nextLineSubId = lineRes.nextSubTokenId;
        return lineRes.lines.flatMap(line => {
          const clauseRes = splitVerseLineTokensIntoClauses(line, nextClauseSubId);
          nextClauseSubId = clauseRes.nextSubTokenId;
          return clauseRes.clauses.flat();
        });
      });

      const afterMasked = flattenedAfterSplit.filter(t => t.isMasked);
      expect(afterMasked).toEqual(originalMasked);

      const originalText = paras.map(p => p.map(t => t.originalText).join("")).join("");
      const splitText = flattenedAfterSplit.map(t => t.originalText).join("");
      expect(splitText).toBe(originalText);
    }
  });

  it("round-trips every verse article without losing or reordering characters", () => {
    const verseArticles = ALL_ARTICLES.filter(a => isVerseGenre(a.genre));
    expect(verseArticles.length).toBeGreaterThan(30);

    for (const article of verseArticles) {
      const original = article.fullContent.replace(/\s+/g, "");
      const formatted = formatVerseParagraphs(article.fullContent).flat().join("").replace(/\s+/g, "");
      expect(formatted, `${article.id} 《${article.title}》`).toBe(original);
    }
  });
});
