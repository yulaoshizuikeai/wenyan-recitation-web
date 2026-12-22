import { describe, it, expect } from "vitest";
import { ALL_ARTICLES, ARTICLE_MAP, MODULES, type Article } from "../src/data/curriculumData";
import { CORE_GOLDEN_VERSES } from "../src/data/goldenVersesData";
import { GAOKAO_SCENARIO_QUESTIONS } from "../src/data/scenarioData";
import { XB2_STUDY_GUIDES } from "../src/data/xb2StudyGuide";
import { generateFlashcardsForArticle, matchClassicalNotesForText } from "../src/data/flashcardGenerator";
import { getArticlesForDeck } from "../src/data/ankiDecks";
import { normalizeClassicalText } from "../src/domain/fsrs/rescueQueue";
import {
  DYNASTY_GROUPS,
  GENRE_GROUPS,
  filterArticlesMulti,
  getCurricularTiers,
  getScopeLabel,
  getTierIdForScope
} from "../src/data/articleTaxonomy";
import { ARTICLE_INDEX } from "../src/data/curriculumIndex";
import {
  getCachedArticlePhonetics,
  loadAllArticlePhonetics,
  loadArticlePhonetics
} from "../src/data/articlePhonetics";
import {
  getCachedArticleUnderstanding,
  loadAllArticleUnderstanding,
  loadArticleUnderstanding
} from "../src/data/articleUnderstanding";

describe("Data Integrity & Coverage Verification", () => {
  it("verifies ALL_ARTICLES contains exactly 100 articles", () => {
    expect(ALL_ARTICLES).toHaveLength(100);
  });

  it("verifies all 100 article IDs are unique", () => {
    const idSet = new Set(ALL_ARTICLES.map(a => a.id));
    expect(idSet.size).toBe(100);
  });

  it("verifies ARTICLE_PHONETICS covers all 100 article IDs", async () => {
    const allPhonetics = await loadAllArticlePhonetics();
    const missingPhonetics: string[] = [];
    for (const article of ALL_ARTICLES) {
      if (!Object.prototype.hasOwnProperty.call(allPhonetics, article.id)) {
        missingPhonetics.push(article.id);
      }
    }
    expect(missingPhonetics).toEqual([]);
    expect(Object.keys(allPhonetics).length).toBeGreaterThanOrEqual(100);
  });

  it("verifies loadArticlePhonetics and cache return array with valid structure for each article", async () => {
    const entriesPerArticle = await Promise.all(
      ALL_ARTICLES.map(article => loadArticlePhonetics(article.id))
    );
    for (let i = 0; i < ALL_ARTICLES.length; i++) {
      const article = ALL_ARTICLES[i];
      const phonetics = entriesPerArticle[i];
      expect(Array.isArray(phonetics)).toBe(true);
      expect(getCachedArticlePhonetics(article.id)).toEqual(phonetics);
      for (const entry of phonetics) {
        expect(entry.word).toBeDefined();
        expect(typeof entry.word).toBe("string");
        expect(entry.word.length).toBeGreaterThan(0);

        expect(entry.pinyin).toBeDefined();
        expect(typeof entry.pinyin).toBe("string");
        expect(entry.pinyin.length).toBeGreaterThan(0);

        expect(entry.meaning).toBeDefined();
        expect(typeof entry.meaning).toBe("string");
        expect(entry.meaning.length).toBeGreaterThan(0);
      }
    }
  });

  it("verifies ARTICLE_UNDERSTANDING covers all 100 article IDs", async () => {
    const allUnderstanding = await loadAllArticleUnderstanding();
    const missingUnderstanding: string[] = [];
    for (const article of ALL_ARTICLES) {
      if (!Object.prototype.hasOwnProperty.call(allUnderstanding, article.id)) {
        missingUnderstanding.push(article.id);
      }
    }
    expect(missingUnderstanding).toEqual([]);
    expect(Object.keys(allUnderstanding).length).toBeGreaterThanOrEqual(100);
  });

  it("verifies paragraphGists.length matches article.paragraphs.length for all 100 articles", async () => {
    const mismatches: { id: string; title: string; paragraphs: number; gists: number }[] = [];
    const understandings = await Promise.all(
      ALL_ARTICLES.map(article => loadArticleUnderstanding(article.id))
    );

    for (let i = 0; i < ALL_ARTICLES.length; i++) {
      const article = ALL_ARTICLES[i];
      const understanding = understandings[i];
      expect(understanding).toBeDefined();
      expect(getCachedArticleUnderstanding(article.id)).toEqual(understanding);

      if (!understanding) continue;

      expect(typeof understanding.gist).toBe("string");
      expect(understanding.gist.trim().length).toBeGreaterThan(0);
      expect(Array.isArray(understanding.paragraphGists)).toBe(true);

      if (understanding.paragraphGists.length !== article.paragraphs.length) {
        mismatches.push({
          id: article.id,
          title: article.title,
          paragraphs: article.paragraphs.length,
          gists: understanding.paragraphGists.length
        });
      }
    }

    expect(mismatches).toEqual([]);
  });

  it("verifies all articles have valid content and paragraph structures", () => {
    for (const article of ALL_ARTICLES) {
      expect(article.id).toMatch(/^art_/);
      expect(article.title.trim().length).toBeGreaterThan(0);
      expect(article.author.trim().length).toBeGreaterThan(0);
      expect(article.dynasty.trim().length).toBeGreaterThan(0);
      expect(article.paragraphs.length).toBeGreaterThan(0);
      for (const p of article.paragraphs) {
        expect(typeof p).toBe("string");
        expect(p.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("verifies ARTICLE_MAP matches ALL_ARTICLES", () => {
    expect(Object.keys(ARTICLE_MAP).length).toBe(100);
    for (const article of ALL_ARTICLES) {
      expect(ARTICLE_MAP[article.id]).toBe(article);
    }
  });

  it("verifies MODULES has 11 modules and each module matches curriculum specification", () => {
    expect(MODULES).toHaveLength(11);
    const totalArticlesInModules = MODULES.reduce((sum, m) => sum + m.totalArticles, 0);
    expect(totalArticlesInModules).toBe(100);
  });

  it("verifies every GoldenVerse articleId exists in ARTICLE_MAP with matching moduleId", () => {
    for (const gv of CORE_GOLDEN_VERSES) {
      const article = ARTICLE_MAP[gv.articleId];
      expect(article, `Missing article for GoldenVerse ${gv.id} (${gv.articleId})`).toBeDefined();
      expect(gv.moduleId).toBe(article.moduleId);
    }
  });

  it("verifies scenarioData integrity including gk_lanting_02 exact text", () => {
    for (const q of GAOKAO_SCENARIO_QUESTIONS) {
      expect(ARTICLE_MAP[q.articleId], `Missing article for scenario ${q.id}`).toBeDefined();
    }
    const lanting02 = GAOKAO_SCENARIO_QUESTIONS.find(q => q.id === "gk_lanting_02");
    expect(lanting02).toBeDefined();
    expect(lanting02!.answer).toBe("虽无丝竹管弦之盛，一觞一咏，亦足以畅叙幽情。");
    expect(lanting02!.keyPoints).toContain("丝竹管弦之盛");
  });

  it("preserves 1-char clauses, colons, enumeration commas, short exclamations, and non-final chunk punctuation in flashcards", () => {
    const quanxue = ARTICLE_MAP["art_bx1_12"];
    const qxCards = generateFlashcardsForArticle(quanxue);
    expect(qxCards.some(c => c.maskedSegment === "青，取之于蓝")).toBe(true);
    expect(qxCards.some(c => c.maskedSegment === "冰，水为之")).toBe(true);
    // Speaker intro "君子曰：" stays visible as context and is never blanked as the answer
    expect(qxCards.some(c => c.maskedSegment === "君子曰")).toBe(false);
    const xueBuKeYiYi = qxCards.find(c => c.maskedSegment === "学不可以已");
    expect(xueBuKeYiYi).toBeDefined();
    expect(xueBuKeYiYi!.frontPrompt).toContain("君子曰：");

    const shishuo = ARTICLE_MAP["art_bx1_13"];
    const ssCards = generateFlashcardsForArticle(shishuo);
    expect(ssCards.some(c => c.maskedSegment === "孔子师郯子、苌弘、师襄、老聃")).toBe(true);
    expect(ssCards.some(c => c.maskedSegment?.includes("嗟乎！"))).toBe(true);
    expect(ssCards.some(c => c.maskedSegment?.includes("呜呼！"))).toBe(true);

    const liuguolun = ARTICLE_MAP["art_bx2_13"];
    const lglCards = generateFlashcardsForArticle(liuguolun);
    expect(lglCards.some(c => c.maskedSegment?.includes("悲夫！"))).toBe(true);

    // Multi-chunk sentence ending in ？ must NOT repeat ？ on non-final chunks
    const synthetic: Article = {
      ...quanxue,
      id: "art_synthetic_punct",
      paragraphs: ["甲乙丙丁，戊己庚辛，壬癸子丑，寅卯辰巳？"]
    };
    const synCards = generateFlashcardsForArticle(synthetic);
    const unit0Cards = synCards.filter(c => c.unitIndex === 0);
    const unit1Cards = synCards.filter(c => c.unitIndex === 1);
    expect(unit0Cards.every(c => c.frontPrompt.endsWith("，"))).toBe(true);
    expect(unit1Cards.every(c => c.frontPrompt.endsWith("？"))).toBe(true);
  });

  it("verifies 100% of scenarioData answers match their article fullContent", () => {
    const mismatches: string[] = [];
    for (const q of GAOKAO_SCENARIO_QUESTIONS) {
      const article = ARTICLE_MAP[q.articleId];
      if (!article) continue;
      if (!normalizeClassicalText(article.fullContent).includes(normalizeClassicalText(q.answer))) {
        mismatches.push(`${q.id} (${article.title}): ${q.answer}`);
      }
    }
    expect(mismatches).toEqual([]);
  });

  it("verifies 100% of goldenVersesData verses match their article fullContent", () => {
    const mismatches: string[] = [];
    for (const gv of CORE_GOLDEN_VERSES) {
      const article = ARTICLE_MAP[gv.articleId];
      if (!article) continue;
      if (!normalizeClassicalText(article.fullContent).includes(normalizeClassicalText(gv.verse))) {
        mismatches.push(`${gv.id} (${article.title}): ${gv.verse}`);
      }
    }
    expect(mismatches).toEqual([]);
  });

  it("verifies 2-clause couplet flashcards prioritize UPPER_PROMPT_LOWER as the sole primary card and have no duplicate prompts per article", () => {
    const speakerBlanks: string[] = [];
    const badPrimarySegments: string[] = [];
    const duplicatePrompts: string[] = [];
    const speakerRe = /^[^，。！？；：]{1,7}(?:曰|云|问|叹曰|歌曰|对曰)$/;

    for (const article of ALL_ARTICLES) {
      const cards = generateFlashcardsForArticle(article);
      const prompts = new Set<string>();
      const bySegment = new Map<string, typeof cards>();

      for (const card of cards) {
        if (prompts.has(card.frontPrompt)) {
          duplicatePrompts.push(`${article.id}: ${card.frontPrompt}`);
        }
        prompts.add(card.frontPrompt);

        if (card.maskedSegment && speakerRe.test(card.maskedSegment) && card.frontPrompt.includes("⟦ ________ ⟧：")) {
          speakerBlanks.push(`${article.id}: ${card.maskedSegment}`);
        }

        const bucket = bySegment.get(card.segmentId) ?? [];
        bucket.push(card);
        bySegment.set(card.segmentId, bucket);
      }

      for (const [segId, segCards] of bySegment.entries()) {
        if (segCards.length === 2 && segCards.some(c => c.cardType === "UPPER_PROMPT_LOWER")) {
          const primaries = segCards.filter(c => c.isPrimary);
          if (primaries.length !== 1 || primaries[0].cardType !== "UPPER_PROMPT_LOWER") {
            badPrimarySegments.push(segId);
          }
        }
      }
    }

    expect(speakerBlanks).toEqual([]);
    expect(badPrimarySegments).toEqual([]);
    expect(duplicatePrompts).toEqual([]);
  });

  it("deduplicates duplicate title+author articles in DECK_GAOKAO72 and DECK_ALL", () => {
    for (const deckId of ["DECK_GAOKAO72", "DECK_ALL"]) {
      const articles = getArticlesForDeck(deckId);
      const keys = articles.map(a => `${a.title}::${a.author}`);
      expect(new Set(keys).size).toBe(keys.length);
    }
  });

  it("verifies taxonomy coverage, art_xx_19 genre, curricular tier names, and scope helpers", () => {
    const coveredDynasties = new Set(DYNASTY_GROUPS.flatMap(g => g.subDynasties));
    const uncoveredDynasties = ALL_ARTICLES.filter(a => !coveredDynasties.has(a.dynasty)).map(
      a => `${a.id}:${a.dynasty}`
    );
    expect(uncoveredDynasties).toEqual([]);

    const coveredGenres = new Set(GENRE_GROUPS.flatMap(g => g.subGenres));
    const uncoveredGenres = ALL_ARTICLES.filter(a => !coveredGenres.has(a.genre)).map(
      a => `${a.id}:${a.genre}`
    );
    expect(uncoveredGenres).toEqual([]);

    expect(ARTICLE_MAP["art_xx_19"].genre).toBe("曲");
    expect(ARTICLE_INDEX.find(a => a.id === "art_xx_19")?.genre).toBe("曲");

    const tiers = getCurricularTiers();
    for (const tier of tiers) {
      for (const opt of tier.options) {
        expect(opt.name).not.toMatch(/\(\d+篇\)/);
      }
    }

    expect(getScopeLabel("VOL_BX1")).toBe("必修上册");
    expect(getScopeLabel("DECK_GAOKAO72")).toBe("高考必背 72 篇");
    expect(getScopeLabel("MODULE_XB_3")).toBe("选择性必修下册");
    expect(getScopeLabel("UNKNOWN_SCOPE")).toBe("自选教材范围");

    expect(getTierIdForScope("MODULE_XB_3")).toBe("SELECTIVE");
    expect(getTierIdForScope("VOL_BX1")).toBe("REQUIRED");
    expect(getTierIdForScope("VOL_XX")).toBe("ELECTIVE");
    expect(getTierIdForScope("GAOKAO72")).toBe("CORE");

    expect(filterArticlesMulti(ARTICLE_INDEX, { searchQuery: "文赋" }).some(a => a.id === "art_bx1_14")).toBe(true);
    expect(filterArticlesMulti(ARTICLE_INDEX, { searchQuery: "选必上" }).every(a => a.moduleId.startsWith("MODULE_XB_1"))).toBe(true);
    const gaokaoHits = filterArticlesMulti(ARTICLE_INDEX, { searchQuery: "高考72篇" });
    expect(gaokaoHits.length).toBeGreaterThan(0);
    expect(gaokaoHits.every(a => a.isGaoKao72)).toBe(true);
  });

  it("verifies all 100 articles have aligned paragraphNotes with exact quote substrings", async () => {
    const allUnderstanding = await loadAllArticleUnderstanding();
    const errors: string[] = [];

    for (const article of ALL_ARTICLES) {
      const u = allUnderstanding[article.id];
      if (!u || !Array.isArray(u.paragraphNotes)) {
        errors.push(`${article.id}: missing paragraphNotes`);
        continue;
      }
      if (u.paragraphNotes.length !== article.paragraphs.length) {
        errors.push(`${article.id}: paragraphNotes.length=${u.paragraphNotes.length} !== paragraphs.length=${article.paragraphs.length}`);
        continue;
      }
      u.paragraphNotes.forEach((notes, pIdx) => {
        const para = article.paragraphs[pIdx];
        for (const n of notes) {
          if (!para.includes(n.quote)) {
            errors.push(`${article.id} p${pIdx}: quote "${n.quote}" not found in paragraph`);
          }
          if (!n.explanation || !n.label) {
            errors.push(`${article.id} p${pIdx}: empty label or explanation`);
          }
        }
      });
    }

    expect(errors).toEqual([]);
  });

  it("verifies all isTongjia phonetics entries have complete tongjiaDetail", async () => {
    const allPhonetics = await loadAllArticlePhonetics();
    const incomplete: string[] = [];

    for (const article of ALL_ARTICLES) {
      const list = allPhonetics[article.id] ?? [];
      for (const entry of list) {
        if (entry.isTongjia) {
          const d = entry.tongjiaDetail;
          if (!d || !d.benzi.trim() || !d.originalMeaning.trim() || !d.contextMeaning.trim()) {
            incomplete.push(`${article.id}: ${entry.word}`);
          }
        }
      }
    }

    expect(incomplete).toEqual([]);
  });

  it("matches classical notes against card verse context ignoring punctuation", () => {
    const notes = [
      {
        category: "词类活用" as const,
        label: "意动用法",
        quote: "耻学于师",
        explanation: "耻：以……为耻，意动用法。"
      }
    ];
    expect(matchClassicalNotesForText(notes, "位卑则足羞，官盛则近谀。嗟乎！师道之不传也久矣！")).toEqual([]);
    expect(matchClassicalNotesForText(notes, "今之众人，其下圣人也亦远矣，而耻学于师。")).toHaveLength(1);
  });

  it("verifies XB2_STUDY_GUIDES covers all 8 选必中 articles and keySentences match fullContent", () => {
    const xb2Articles = ALL_ARTICLES.filter(a => a.moduleId.startsWith("MODULE_XB_2"));
    expect(XB2_STUDY_GUIDES).toHaveLength(xb2Articles.length);

    const mismatches: string[] = [];
    for (const guide of XB2_STUDY_GUIDES) {
      const art = ARTICLE_MAP[guide.articleId];
      expect(art, `Missing article ${guide.articleId}`).toBeDefined();
      const normFull = normalizeClassicalText(art.fullContent);
      for (const sec of guide.sections ?? []) {
        for (const s of sec.keySentences) {
          if (!normFull.includes(normalizeClassicalText(s))) {
            mismatches.push(`${guide.articleId} [${sec.label}]: ${s}`);
          }
        }
      }
      for (const line of guide.completePoemLines ?? []) {
        if (!normFull.includes(normalizeClassicalText(line))) {
          mismatches.push(`${guide.articleId} [completePoemLines]: ${line}`);
        }
      }
    }
    expect(mismatches).toEqual([]);
  });
});
