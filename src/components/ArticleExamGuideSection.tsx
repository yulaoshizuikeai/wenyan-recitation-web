import React from "react";
import { AlertCircle, Flame, Target, FileText, ArrowRight, BookOpenText } from "lucide-react";
import { XB2_GUIDE_MAP, type Xb2ArticleGuide, type Xb2ParagraphPriority } from "../data/xb2StudyGuide";
import { CORE_GOLDEN_VERSES, type ExamFrequencyTier } from "../data/goldenVersesData";
import { GAOKAO_SCENARIO_QUESTIONS } from "../data/scenarioData";
import { ARTICLE_INDEX_MAP } from "../data/curriculumIndex";
import { useOptionalStudyApp } from "../state/StudyAppContext";

interface ArticleExamGuideSectionProps {
  articleId: string;
  /** 关闭外层弹窗/抽屉的回调（点击跳转到真题/高频句时触发） */
  onNavigateAway?: () => void;
  /** 紧凑模式：用于「理解大意」侧边抽屉 */
  compact?: boolean;
}

const PRIORITY_STYLE: Record<Xb2ParagraphPriority, string> = {
  "必背": "bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 border-red-200/80 dark:border-red-900/60",
  "选背": "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700",
  "理解": "bg-transparent text-zinc-500 dark:text-zinc-400 border-zinc-200/80 dark:border-zinc-700/80"
};

const FREQ_LABEL: Record<ExamFrequencyTier, { text: string; cls: string }> = {
  must: { text: "超高频", cls: "bg-red-600 text-white" },
  high: { text: "高频", cls: "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900" },
  common: { text: "常考", cls: "bg-zinc-200/80 dark:bg-zinc-700/80 text-zinc-600 dark:text-zinc-300" }
};

export function getCramModuleKey(moduleId?: string): string {
  if (!moduleId) return "ALL";
  if (moduleId.startsWith("MODULE_BX_1")) return "BX_1";
  if (moduleId.startsWith("MODULE_BX_2")) return "BX_2";
  if (moduleId.startsWith("MODULE_XB_1")) return "XB_1";
  if (moduleId.startsWith("MODULE_XB_2")) return "XB_2";
  if (moduleId.startsWith("MODULE_XB_3")) return "XB_3";
  if (moduleId.startsWith("MODULE_XX")) return "XX";
  return "ALL";
}

const EXTRA_EXAM_NOTES: Readonly<Record<string, Xb2ArticleGuide>> = {
  art_xb3_11: {
    articleId: "art_xb3_11",
    title: "归去来兮辞并序",
    author: "陶渊明",
    isGaoKao72: true,
    strategy:
      "除库内节选必背句外，务必补背 2024 新课标Ⅱ卷考过的「木欣欣以向荣，泉涓涓而始流」。",
    dataFixNote:
      "当前库内正文从「景翳翳以将入」直跳「已矣乎！」，未收录第 3 段尾至第 4 段初（含 2024 新课标Ⅱ卷真题句），已在下方单列补充。",
    outsideExcerptExams: [
      {
        source: "2024·新课标Ⅱ卷真题",
        prompt:
          "陶渊明在《归去来兮辞并序》中描写春天树木繁荣、泉水开始流动的生机景象的两句是：",
        answer: "木欣欣以向荣，泉涓涓而始流",
        note: "注意「欣欣」「涓涓」叠词写法，以及虚词「以」「而」不要混用。"
      }
    ]
  },
  art_bx1_recite_01: {
    articleId: "art_bx1_recite_01",
    title: "静女",
    author: "诗经",
    isGaoKao72: true,
    strategy: "全诗三章短小易背，重点攻克通假与生僻字：见（通现）、踟蹰、炜、说怿、女（通汝）、荑、洵、贻。",
    variantNote: "库内底本第二章作「静女其恋」，通行统编版教材作「静女其娈」（luán，美好），考场请写「娈」。"
  }
};

export const ArticleExamGuideSection: React.FC<ArticleExamGuideSectionProps> = ({
  articleId,
  onNavigateAway,
  compact = false
}) => {
  const appCtx = useOptionalStudyApp();
  const guide = XB2_GUIDE_MAP[articleId] ?? EXTRA_EXAM_NOTES[articleId];
  const meta = ARTICLE_INDEX_MAP[articleId];
  const verses = CORE_GOLDEN_VERSES.filter(v => v.articleId === articleId);
  const scenarios = GAOKAO_SCENARIO_QUESTIONS.filter(q => q.articleId === articleId);

  if (!guide && verses.length === 0 && scenarios.length === 0) {
    return null;
  }

  const mustCount = verses.filter(v => v.examFrequency === "must").length;
  const cramModuleKey = getCramModuleKey(meta?.moduleId);

  const handleOpenVerses = () => {
    onNavigateAway?.();
    appCtx?.navigateToArticle(articleId, "cram", {
      activeModule: cramModuleKey,
      filterArticleOnly: true,
      onlyMustFreq: false,
      viewStyle: "card",
      goldenVerseIndex: 0
    });
  };

  const handleOpenScenarios = () => {
    onNavigateAway?.();
    appCtx?.navigateToArticle(articleId, "scenario", {
      filterArticleOnly: true,
      scenarioQuestionIndex: 0
    });
  };

  return (
    <section
      aria-label="本篇备考重点"
      className={
        compact
          ? "space-y-4 pt-4 border-t border-zinc-200 dark:border-zinc-800"
          : "rounded-2xl bg-zinc-50/70 dark:bg-zinc-800/30 border border-zinc-200/80 dark:border-zinc-800 p-4 sm:p-5 space-y-4"
      }
    >
      {/* Header & Quick Actions */}
      <div className={`flex flex-wrap items-center justify-between gap-2.5 ${compact ? "" : "pb-3 border-b border-zinc-200/70 dark:border-zinc-800"}`}>
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            <BookOpenText className="w-4 h-4 text-red-600 dark:text-red-500 shrink-0" />
            <span>本篇备考重点</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
            {scenarios.length > 0 && (
              <span className="px-1.5 py-0.5 rounded bg-zinc-200/60 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                真题 {scenarios.length}
              </span>
            )}
            {verses.length > 0 && (
              <span className="px-1.5 py-0.5 rounded bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300">
                {mustCount > 0 ? `高频 ${verses.length} · 超高频 ${mustCount}` : `考句 ${verses.length}`}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {scenarios.length > 0 && (
            <button
              type="button"
              onClick={handleOpenScenarios}
              className="px-2.5 py-1.5 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 text-[11px] font-semibold flex items-center gap-1 hover:bg-zinc-800 dark:hover:bg-white transition-colors"
            >
              <Target className="w-3 h-3" />
              <span>刷本篇真题 ({scenarios.length})</span>
            </button>
          )}
          {verses.length > 0 && (
            <button
              type="button"
              onClick={handleOpenVerses}
              className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 text-[11px] font-semibold flex items-center gap-1 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
            >
              <Flame className="w-3 h-3" />
              <span>单背高频句</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Strategy & Notes */}
      {guide && (
        <div className="space-y-3 text-xs">
          <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed pl-3 border-l-2 border-red-500/80">
            <span className="font-semibold text-zinc-900 dark:text-zinc-100 mr-1">背诵策略</span>
            {guide.strategy}
          </p>

          {guide.dataFixNote && (
            <div className="px-3 py-2 rounded-xl bg-white dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-700/70 text-zinc-700 dark:text-zinc-300 flex items-start gap-2 text-[11px] leading-relaxed">
              <AlertCircle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
              <span>{guide.dataFixNote}</span>
            </div>
          )}

          {guide.variantNote && (
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              异文提示：{guide.variantNote}
            </p>
          )}

          {/* Paragraph Breakdown */}
          {guide.sections && guide.sections.length > 0 && (
            <div className={compact ? "space-y-2" : "grid grid-cols-1 sm:grid-cols-2 gap-2.5"}>
              {guide.sections.map((sec, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-white dark:bg-zinc-900/70 border border-zinc-200/60 dark:border-zinc-800 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100 text-[11px]">
                      {sec.label}
                    </span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded border font-semibold shrink-0 ${PRIORITY_STYLE[sec.priority]}`}
                    >
                      {sec.priority}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {sec.summary}
                  </p>
                  <ul className="space-y-1 text-zinc-800 dark:text-zinc-200 font-classical text-xs leading-relaxed border-l-2 border-zinc-200 dark:border-zinc-700 pl-2">
                    {sec.keySentences.map((s, sIdx) => (
                      <li key={sIdx}>{s}</li>
                    ))}
                  </ul>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-snug pt-0.5">
                    {sec.tip}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Complete Poem Lines (only shown in compact drawer where fullContent isn't already displayed) */}
          {compact && guide.completePoemLines && guide.completePoemLines.length > 0 && (
            <div className="p-3 rounded-xl bg-zinc-50/60 dark:bg-zinc-800/30 border border-zinc-200/80 dark:border-zinc-800 space-y-1.5">
              <div className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                <span>完整全诗对照</span>
              </div>
              <div className="font-classical text-xs text-zinc-900 dark:text-zinc-100 leading-relaxed space-y-1">
                {guide.completePoemLines.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
            </div>
          )}

          {/* Compact full translation in drawer */}
          {compact && guide.fullTranslation && (
            <details className="rounded-xl border border-zinc-200/70 dark:border-zinc-800 px-3 py-2">
              <summary className="cursor-pointer text-[11px] font-semibold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 select-none">
                查看补全后的白话译文
              </summary>
              <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {guide.fullTranslation}
              </p>
            </details>
          )}
        </div>
      )}

      {/* Per-article High-Frequency Verses */}
      {verses.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
            <span>高频考句</span>
            <span className="font-mono">{verses.length} 句</span>
          </div>
          <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800 rounded-xl bg-white dark:bg-zinc-900/70 border border-zinc-200/60 dark:border-zinc-800 overflow-hidden">
            {verses.map(v => {
              const freqBadge = v.examFrequency ? FREQ_LABEL[v.examFrequency] : null;
              return (
                <div key={v.id} className="px-3.5 py-2.5 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-classical text-[13px] sm:text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-relaxed">
                      {v.verse}
                    </p>
                    {freqBadge && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold shrink-0 mt-0.5 ${freqBadge.cls}`}>
                        {freqBadge.text}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug">
                    <span>{v.contextClue}</span>
                    {v.examSource && (
                      <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
                        · {v.examSource}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Outside-excerpt real Gaokao questions */}
      {guide?.outsideExcerptExams && guide.outsideExcerptExams.length > 0 && (
        <div className="p-3.5 rounded-xl border border-red-200/70 dark:border-red-900/50 bg-red-50/40 dark:bg-red-950/20 space-y-2.5">
          <div className="text-[11px] font-semibold text-red-700 dark:text-red-300 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5" />
            <span>节选范围外的高考真题补充</span>
          </div>
          <div className="divide-y divide-red-200/50 dark:divide-red-900/40 space-y-2">
            {guide.outsideExcerptExams.map((ex, idx) => (
              <div key={idx} className="text-xs space-y-0.5 pt-2 first:pt-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-200 text-[10px] font-semibold">
                    {ex.source}
                  </span>
                  <span className="text-zinc-700 dark:text-zinc-300 text-[11px]">{ex.prompt}</span>
                </div>
                <p className="font-classical font-semibold text-sm text-zinc-900 dark:text-zinc-100 pl-0.5">
                  答：{ex.answer}
                </p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 pl-0.5">{ex.note}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Collapsed list of in-article scenario questions */}
      {scenarios.length > 0 && (
        <details className="rounded-xl bg-white dark:bg-zinc-900/70 border border-zinc-200/60 dark:border-zinc-800 px-3.5 py-2.5 group">
          <summary className="cursor-pointer text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 select-none flex items-center justify-between gap-2">
            <span>理解性默写常考题（{scenarios.length} 道）</span>
            <span className="text-[10px] font-normal text-zinc-400 group-open:hidden">展开</span>
            <span className="text-[10px] font-normal text-zinc-400 hidden group-open:inline">收起</span>
          </summary>
          <div className="mt-2.5 divide-y divide-zinc-100 dark:divide-zinc-800/80">
            {scenarios.map((q, idx) => (
              <div key={q.id} className="text-xs space-y-1 py-2.5 first:pt-1 last:pb-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[10px] text-zinc-400">#{idx + 1}</span>
                  {q.frequency && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                        q.frequency === "超高频"
                          ? "bg-red-600 text-white"
                          : q.frequency === "高频"
                          ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900"
                          : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                      }`}
                    >
                      {q.frequency}
                    </span>
                  )}
                  {q.source && (
                    <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
                      {q.source}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {q.prompt}
                </p>
                <p className="font-classical font-medium text-xs text-zinc-900 dark:text-zinc-100">
                  答：{q.answer}
                </p>
              </div>
            ))}
          </div>
        </details>
      )}
    </section>
  );
};
