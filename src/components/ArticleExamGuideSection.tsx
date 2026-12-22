import React from "react";
import { AlertCircle, Flame, Target, FileText, ArrowRight, BookOpenText } from "lucide-react";
import { XB2_GUIDE_MAP, type Xb2ParagraphPriority } from "../data/xb2StudyGuide";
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
  "必背": "bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300 border-red-200 dark:border-red-900/60",
  "选背": "bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-900/60",
  "理解": "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700"
};

const FREQ_LABEL: Record<ExamFrequencyTier, { text: string; cls: string }> = {
  must: { text: "超高频", cls: "bg-red-600 text-white" },
  high: { text: "高频", cls: "bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300" },
  common: { text: "常考", cls: "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400" }
};

function getCramModuleKey(moduleId?: string): string {
  if (!moduleId) return "ALL";
  if (moduleId.startsWith("MODULE_BX_1")) return "BX_1";
  if (moduleId.startsWith("MODULE_BX_2")) return "BX_2";
  if (moduleId.startsWith("MODULE_XB_1")) return "XB_1";
  if (moduleId.startsWith("MODULE_XB_2")) return "XB_2";
  if (moduleId.startsWith("MODULE_XB_3")) return "XB_3";
  if (moduleId.startsWith("MODULE_XX")) return "XX";
  return "ALL";
}

export const ArticleExamGuideSection: React.FC<ArticleExamGuideSectionProps> = ({
  articleId,
  onNavigateAway,
  compact = false
}) => {
  const appCtx = useOptionalStudyApp();
  const guide = XB2_GUIDE_MAP[articleId];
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
    <div className={compact ? "space-y-4 pt-4 border-t border-zinc-200 dark:border-zinc-800" : "space-y-3"}>
      {/* Header & Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
          <BookOpenText className="w-3.5 h-3.5 text-red-600 dark:text-red-400 shrink-0" />
          <span>本篇备考重点</span>
          {verses.length > 0 && (
            <span className="text-[10px] font-mono font-normal px-1.5 py-0.5 rounded bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300">
              {mustCount > 0 ? `超高频 ${mustCount} / 共 ${verses.length} 句` : `高频 ${verses.length} 句`}
            </span>
          )}
          {scenarios.length > 0 && (
            <span className="text-[10px] font-mono font-normal px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
              真题 {scenarios.length}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {verses.length > 0 && (
            <button
              type="button"
              onClick={handleOpenVerses}
              className="px-2.5 py-1 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-red-700 dark:text-red-300 text-[11px] font-semibold flex items-center gap-1 hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
            >
              <Flame className="w-3 h-3" />
              <span>单背本篇高频句</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
          {scenarios.length > 0 && (
            <button
              type="button"
              onClick={handleOpenScenarios}
              className="px-2.5 py-1 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 text-[11px] font-semibold flex items-center gap-1 hover:bg-zinc-800 dark:hover:bg-white transition-colors"
            >
              <Target className="w-3 h-3" />
              <span>刷本篇真题 ({scenarios.length})</span>
            </button>
          )}
        </div>
      </div>

      {/* Strategy & Notes */}
      {guide && (
        <div className="space-y-2.5 text-xs">
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/70 dark:border-zinc-700/60 text-zinc-700 dark:text-zinc-300 leading-relaxed">
            <span className="font-semibold text-zinc-900 dark:text-zinc-100 mr-1">背诵策略：</span>
            {guide.strategy}
          </div>

          {guide.dataFixNote && (
            <div className="px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40 text-amber-900 dark:text-amber-200 flex items-start gap-2 text-[11px] leading-relaxed">
              <AlertCircle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <span>{guide.dataFixNote}</span>
            </div>
          )}

          {guide.variantNote && (
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 px-1">
              异文提示：{guide.variantNote}
            </p>
          )}

          {/* Paragraph Breakdown */}
          {guide.sections && guide.sections.length > 0 && (
            <div className={compact ? "space-y-2" : "grid grid-cols-1 sm:grid-cols-2 gap-2"}>
              {guide.sections.map((sec, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-1.5"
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
                  <p className="text-[11px] text-amber-700 dark:text-amber-300/90 leading-snug">
                    {sec.tip}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Complete Poem Lines (only shown in compact drawer where fullContent isn't already displayed) */}
          {compact && guide.completePoemLines && guide.completePoemLines.length > 0 && (
            <div className="p-3 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/40 dark:bg-zinc-800/30 space-y-1.5">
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
        <div className="space-y-1.5">
          <div className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
            本篇高频考句（直接背这些就够了）
          </div>
          <div className="space-y-1.5">
            {verses.map(v => {
              const freqBadge = v.examFrequency ? FREQ_LABEL[v.examFrequency] : null;
              return (
                <div
                  key={v.id}
                  className="p-2.5 rounded-xl border border-zinc-200/70 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/30 space-y-1"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    {freqBadge && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${freqBadge.cls}`}>
                        {freqBadge.text}
                      </span>
                    )}
                    {v.examSource && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-200/70 dark:bg-zinc-700/70 text-zinc-600 dark:text-zinc-300">
                        {v.examSource}
                      </span>
                    )}
                  </div>
                  <p className="font-classical text-xs sm:text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-relaxed">
                    {v.verse}
                  </p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug">
                    {v.contextClue}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Outside-excerpt real Gaokao questions */}
      {guide?.outsideExcerptExams && guide.outsideExcerptExams.length > 0 && (
        <div className="p-3 rounded-xl border border-red-200/70 dark:border-red-900/50 bg-red-50/40 dark:bg-red-950/20 space-y-2">
          <div className="text-[11px] font-semibold text-red-700 dark:text-red-300 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5" />
            <span>节选范围外的高考真题补充</span>
          </div>
          <div className="space-y-2">
            {guide.outsideExcerptExams.map((ex, idx) => (
              <div key={idx} className="text-xs space-y-0.5">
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
        <details className="rounded-xl border border-zinc-200/70 dark:border-zinc-800 px-3 py-2">
          <summary className="cursor-pointer text-[11px] font-semibold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 select-none">
            展开查看本篇 {scenarios.length} 道理解性默写常考题
          </summary>
          <div className="mt-2.5 space-y-2.5">
            {scenarios.map((q, idx) => (
              <div key={q.id} className="text-xs space-y-1 pb-2 border-b border-zinc-100 dark:border-zinc-800/70 last:border-b-0 last:pb-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[10px] text-zinc-400">#{idx + 1}</span>
                  {q.frequency && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                        q.frequency === "超高频"
                          ? "bg-red-600 text-white"
                          : q.frequency === "高频"
                          ? "bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300"
                          : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                      }`}
                    >
                      {q.frequency}
                    </span>
                  )}
                  {q.source && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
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
    </div>
  );
};
