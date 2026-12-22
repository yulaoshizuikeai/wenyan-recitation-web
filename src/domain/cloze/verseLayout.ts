import type { ClozeToken } from "./clozeEngine";

/**
 * 需要按诗行（句/联）居中排版、且不做散文首行缩进的古诗体裁。
 */
export const VERSE_LINE_GENRES: ReadonlySet<string> = new Set([
  "诗",
  "乐府",
  "歌行"
]);

const HARD_LINE_END_PUNCT = new Set(["。", "；"]);
const SOFT_LINE_END_PUNCT = new Set(["！", "？"]);
const ALL_LINE_END_PUNCT = new Set(["。", "；", "！", "？"]);
const CLOSE_PUNCT = new Set(["”", "’", "）", "】", "」", "』"]);
const CLAUSE_BREAK_PUNCT = new Set(["，", "："]);

/**
 * 判断篇目体裁是否属于诗行排版体裁（诗、乐府、歌行）。
 */
export function isVerseGenre(genre?: string | null): boolean {
  return Boolean(genre && VERSE_LINE_GENRES.has(genre));
}

/**
 * 将单个自然段（一节诗）的 ClozeToken 序列按句/联拆分为多行。
 *
 * 断行规则：
 * - 遇到 `。` 或 `；` 后断行；
 * - 遇到 `！` 或 `？` 时，仅在当前行已出现分句标点（`，`/`：`）或上一句末标点时断行，
 *   保持“何以解忧？唯有杜康。”“此情可待成追忆？只是当时已惘然。”这类短问短答同处一行；
 * - 紧跟句末标点的右引号、右括号及连续句末标点保留在上一行末尾，不掉到下一行开头；
 * - 绝不拆分 `isMasked === true` 的遮挡 token，保证 L1–L4 的 token id、空缺总数与手打盲默状态完全一致。
 */
export function splitParagraphTokensIntoVerseLines(
  paraTokens: readonly ClozeToken[],
  startSubTokenId: number = 200000
): { lines: ClozeToken[][]; nextSubTokenId: number } {
  const lines: ClozeToken[][] = [];
  let currentLine: ClozeToken[] = [];
  let hasClauseInLine = false;
  let pendingLineBreak = false;
  let subTokenId = startSubTokenId;

  const flushLine = () => {
    if (currentLine.length > 0) {
      lines.push(currentLine);
      currentLine = [];
    }
    hasClauseInLine = false;
    pendingLineBreak = false;
  };

  for (const token of paraTokens) {
    if (token.isMasked) {
      if (pendingLineBreak) {
        flushLine();
      }
      currentLine.push(token);
      if (token.originalText.includes("，") || token.originalText.includes("：")) {
        hasClauseInLine = true;
      }
      continue;
    }

    const text = token.originalText;
    let segStart = 0;
    let pieceIndex = 0;

    const pushSlice = (end: number) => {
      if (end <= segStart) return;
      currentLine.push({
        id: pieceIndex === 0 ? token.id : subTokenId++,
        originalText: text.slice(segStart, end),
        isMasked: false
      });
      pieceIndex++;
    };

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];

      if (pendingLineBreak) {
        if (CLOSE_PUNCT.has(ch) || ALL_LINE_END_PUNCT.has(ch)) {
          continue;
        }
        pushSlice(i);
        flushLine();
        segStart = i;
      }

      if (HARD_LINE_END_PUNCT.has(ch)) {
        pendingLineBreak = true;
      } else if (SOFT_LINE_END_PUNCT.has(ch)) {
        if (hasClauseInLine) {
          pendingLineBreak = true;
        } else {
          hasClauseInLine = true;
        }
      } else if (CLAUSE_BREAK_PUNCT.has(ch)) {
        hasClauseInLine = true;
      }
    }

    pushSlice(text.length);
  }

  flushLine();
  return { lines, nextSubTokenId: subTokenId };
}

/**
 * 将一行诗的 ClozeToken 序列按 `，`/`：` 切分为若干分句组。
 * 渲染时每组使用 `inline-block max-w-full`，宽屏上并排成整联，窄屏上优先在逗号后折行，避免“吴 / 质不眠倚桂树”这类句中断裂。
 * 绝不拆分 `isMasked === true` 的遮挡 token。
 */
export function splitVerseLineTokensIntoClauses(
  lineTokens: readonly ClozeToken[],
  startSubTokenId: number = 300000
): { clauses: ClozeToken[][]; nextSubTokenId: number } {
  const clauses: ClozeToken[][] = [];
  let currentClause: ClozeToken[] = [];
  let pendingClauseBreak = false;
  let subTokenId = startSubTokenId;

  const flushClause = () => {
    if (currentClause.length > 0) {
      clauses.push(currentClause);
      currentClause = [];
    }
    pendingClauseBreak = false;
  };

  for (const token of lineTokens) {
    if (token.isMasked) {
      if (pendingClauseBreak) {
        flushClause();
      }
      currentClause.push(token);
      continue;
    }

    const text = token.originalText;
    let segStart = 0;
    let pieceIndex = 0;

    const pushSlice = (end: number) => {
      if (end <= segStart) return;
      currentClause.push({
        id: pieceIndex === 0 ? token.id : subTokenId++,
        originalText: text.slice(segStart, end),
        isMasked: false
      });
      pieceIndex++;
    };

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];

      if (pendingClauseBreak) {
        if (CLOSE_PUNCT.has(ch) || CLAUSE_BREAK_PUNCT.has(ch)) {
          continue;
        }
        pushSlice(i);
        flushClause();
        segStart = i;
      }

      if (CLAUSE_BREAK_PUNCT.has(ch)) {
        pendingClauseBreak = true;
      }
    }

    pushSlice(text.length);
  }

  flushClause();
  return { clauses, nextSubTokenId: subTokenId };
}

/**
 * 将纯文本古诗按自然段与句/联格式化为适合居中精读的多行字符串数组（每项为一节的若干诗行）。
 */
export function formatVerseParagraphs(fullContent: string): string[][] {
  return fullContent
    .split("\n")
    .filter(para => para.length > 0)
    .map((para, idx) => {
      const { lines } = splitParagraphTokensIntoVerseLines(
        [{ id: idx + 1, originalText: para, isMasked: false }],
        200000 + idx * 1000
      );
      return lines.map(line => line.map(t => t.originalText).join(""));
    });
}
