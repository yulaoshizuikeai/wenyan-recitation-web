import { ARTICLE_INDEX, ARTICLE_INDEX_MAP, type ArticleMeta } from "./curriculumIndex";
import { CORE_GOLDEN_VERSES } from "./goldenVersesData";
import { registerGoldenVerseMatcher } from "./articleTaxonomy";

const goldenVerseSearchTextByArticleId: ReadonlyMap<string, string> = (() => {
  const buckets = new Map<string, string[]>();
  const titleIndex = new Map<string, ArticleMeta[]>();
  for (const meta of ARTICLE_INDEX) {
    const arr = titleIndex.get(meta.title);
    if (arr) arr.push(meta);
    else titleIndex.set(meta.title, [meta]);
  }

  for (const gv of CORE_GOLDEN_VERSES) {
    let targetId: string | undefined = ARTICLE_INDEX_MAP[gv.articleId] ? gv.articleId : undefined;
    if (!targetId) {
      const candidates = titleIndex.get(gv.articleTitle);
      if (candidates && candidates.length > 0) {
        targetId = (candidates.find(c => c.author === gv.author) ?? candidates[0]).id;
      }
    }
    if (!targetId) continue;

    const snippet = [gv.verse, gv.highlightPart ?? "", ...gv.scenarioTags]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const list = buckets.get(targetId);
    if (list) list.push(snippet);
    else buckets.set(targetId, [snippet]);
  }

  const joined = new Map<string, string>();
  for (const [id, parts] of buckets.entries()) {
    joined.set(id, parts.join("\n"));
  }
  return joined;
})();

/**
 * Check if any curated golden verse belonging to `articleId` matches the query string.
 */
export function matchesArticleGoldenVerse(articleId: string, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return false;
  return (goldenVerseSearchTextByArticleId.get(articleId) ?? "").includes(q);
}

registerGoldenVerseMatcher(matchesArticleGoldenVerse);
