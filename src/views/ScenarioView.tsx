import React, { useState, useMemo, useEffect, useCallback } from "react";
import { GAOKAO_SCENARIO_QUESTIONS, GaoKaoScenarioQuestion } from "../data/scenarioData";
import { ARTICLE_INDEX_MAP } from "../data/curriculumIndex";
import type { Article } from "../data/curriculumTypes";
import { getCachedArticleById, loadArticleById } from "../data/curriculumLoader";
import { sound } from "../sound/audioSynthesizer";
import { fireConfetti } from "../components/Confetti";
import { StudyWorkspaceShell } from "../components/StudyWorkspaceShell";
import { saveLastSession, SessionExtra } from "../storage/sessionTracker";
import { studyStore } from "../storage/studyStore";
import {
  createFsrsEngine,
  DEFAULT_FSRS_SETTINGS,
  FsrsSettings,
  getFsrsSettings
} from "../domain/fsrs/fsrsEngine";
import { CardState, Rating } from "../domain/fsrs/fsrsTypes";
import { recordReviewLog } from "../storage/db";
import { findMatchingFlashcardsForText } from "../domain/fsrs/rescueQueue";
import { useOptionalStudyApp, useRegisterModalOpen } from "../state/StudyAppContext";
import {
  evaluateScenarioAnswer,
  findFailedKeyPointIndices,
  isScenarioMatch,
  DiffSummary
} from "../domain/scenario/diffEngine";
import {
  HelpCircle,
  Check,
  ArrowRight,
  RotateCcw,
  AlertCircle,
  X,
  Trophy
} from "lucide-react";

interface ScenarioViewProps {
  resumeExtra?: SessionExtra;
}

export const ScenarioView: React.FC<ScenarioViewProps> = ({ resumeExtra: propResumeExtra }) => {
  const appCtx = useOptionalStudyApp();
  const resumeExtra = propResumeExtra ?? appCtx?.resumeExtra;
  const [currentIndex, setCurrentIndex] = useState(() => {
    if (resumeExtra?.scenarioQuestionIndex !== undefined && resumeExtra.scenarioQuestionIndex > 0) {
      return Math.min(resumeExtra.scenarioQuestionIndex, Math.max(0, GAOKAO_SCENARIO_QUESTIONS.length - 1));
    }
    return 0;
  });

  const [hasRestoredNotice, setHasRestoredNotice] = useState(() => {
    return resumeExtra?.scenarioQuestionIndex !== undefined && resumeExtra.scenarioQuestionIndex > 0;
  });

  useEffect(() => {
    if (resumeExtra?.scenarioQuestionIndex !== undefined && resumeExtra.scenarioQuestionIndex >= 0) {
      const clamped = Math.min(resumeExtra.scenarioQuestionIndex, Math.max(0, GAOKAO_SCENARIO_QUESTIONS.length - 1));
      setCurrentIndex(clamped);
      setHasRestoredNotice(clamped > 0);
    }
  }, [resumeExtra]);

  const [wrongQuestionIndices, setWrongQuestionIndices] = useState<number[] | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [selectedModuleFilter, setSelectedModuleFilter] = useState<string>(() => {
    return resumeExtra?.scenarioModule || "ALL";
  });
  const [filterArticleId, setFilterArticleId] = useState<string | null>(() => {
    if (resumeExtra?.filterArticleOnly !== true) return null;
    const id = appCtx?.activeArticleId;
    if (!id) return null;
    return GAOKAO_SCENARIO_QUESTIONS.some(q => q.articleId === id) ? id : null;
  });

  useEffect(() => {
    if (resumeExtra?.scenarioModule) {
      setSelectedModuleFilter(resumeExtra.scenarioModule);
      setFilterArticleId(null);
      setWrongQuestionIndices(null);
      setCurrentIndex(0);
      setAnsweredMap(new Map());
      setUserInput("");
      setIsAnswerRevealed(false);
      setIsEvaluated(false);
      setIsCompleted(false);
    }
    if (resumeExtra?.filterArticleOnly === true) {
      const id = appCtx?.activeArticleId;
      if (id && GAOKAO_SCENARIO_QUESTIONS.some(q => q.articleId === id)) {
        setFilterArticleId(id);
        setSelectedModuleFilter("ALL");
        setWrongQuestionIndices(null);
      }
    }
  }, [resumeExtra, appCtx?.activeArticleId]);

  const moduleFilterOptions = useMemo(() => {
    const countByPrefix = (prefix: string) =>
      GAOKAO_SCENARIO_QUESTIONS.filter(q => ARTICLE_INDEX_MAP[q.articleId]?.moduleId.startsWith(prefix)).length;
    return [
      { id: "ALL", label: "全部真题", count: GAOKAO_SCENARIO_QUESTIONS.length },
      { id: "XB_2", label: "选必中专项", count: countByPrefix("MODULE_XB_2") },
      { id: "BX_1", label: "必修上", count: countByPrefix("MODULE_BX_1") },
      { id: "BX_2", label: "必修下", count: countByPrefix("MODULE_BX_2") },
      { id: "XB_1", label: "选必上", count: countByPrefix("MODULE_XB_1") },
      { id: "XB_3", label: "选必下", count: countByPrefix("MODULE_XB_3") }
    ].filter(opt => opt.count > 0);
  }, []);

  const activeQuestions = useMemo(() => {
    if (wrongQuestionIndices) {
      return wrongQuestionIndices
        .map(idx => GAOKAO_SCENARIO_QUESTIONS[idx])
        .filter(Boolean);
    }
    if (filterArticleId) {
      const filtered = GAOKAO_SCENARIO_QUESTIONS.filter(q => q.articleId === filterArticleId);
      if (filtered.length > 0) return filtered;
    }
    if (selectedModuleFilter !== "ALL") {
      const prefix = `MODULE_${selectedModuleFilter}`;
      const filtered = GAOKAO_SCENARIO_QUESTIONS.filter(q =>
        ARTICLE_INDEX_MAP[q.articleId]?.moduleId.startsWith(prefix)
      );
      if (filtered.length > 0) return filtered;
    }
    return GAOKAO_SCENARIO_QUESTIONS;
  }, [wrongQuestionIndices, filterArticleId, selectedModuleFilter]);

  // Keep currentIndex clamped in bounds
  useEffect(() => {
    if (currentIndex >= activeQuestions.length && activeQuestions.length > 0) {
      setCurrentIndex(activeQuestions.length - 1);
    }
  }, [currentIndex, activeQuestions.length]);

  const [userInput, setUserInput] = useState("");
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [isEvaluated, setIsEvaluated] = useState(false);
  const [answeredMap, setAnsweredMap] = useState<Map<number, boolean>>(new Map()); // index -> isCorrect
  const [showQuestionDrawer, setShowQuestionDrawer] = useState(false);

  useRegisterModalOpen(showQuestionDrawer);

  const currentQ: GaoKaoScenarioQuestion = activeQuestions[currentIndex] || activeQuestions[0] || GAOKAO_SCENARIO_QUESTIONS[0];

  // Synchronize session tracker
  useEffect(() => {
    if (!currentQ || wrongQuestionIndices !== null) return;
    const relatedArticle = ARTICLE_INDEX_MAP[currentQ.articleId];
    saveLastSession({
      view: "scenario",
      articleId: currentQ.articleId,
      articleTitle: currentQ.articleTitle,
      articleAuthor: currentQ.author,
      articleDynasty: relatedArticle?.dynasty || "",
      modeName: "高考默写",
      progressText: `第 ${currentIndex + 1} / ${activeQuestions.length} 题`,
      progressPercent: Math.min(100, Math.round(((currentIndex + 1) / Math.max(1, activeQuestions.length)) * 100)),
      updatedAt: Date.now(),
      extra: {
        scenarioQuestionIndex: currentIndex,
        totalCards: activeQuestions.length,
        ...(selectedModuleFilter !== "ALL" ? { scenarioModule: selectedModuleFilter } : {}),
        ...(filterArticleId ? { filterArticleOnly: true } : {})
      }
    });
  }, [currentIndex, currentQ, wrongQuestionIndices, activeQuestions.length, filterArticleId, selectedModuleFilter]);

  // Character-by-character LCS / Levenshtein diff evaluation
  const diffSummary = useMemo<DiffSummary | null>(() => {
    if (!isEvaluated) return null;
    return evaluateScenarioAnswer(userInput, currentQ.answer);
  }, [isEvaluated, userInput, currentQ.answer]);

  const failedKeyPointSet = useMemo<Set<number>>(() => {
    if (!isEvaluated || !diffSummary || diffSummary.isMatch) return new Set();
    return new Set(findFailedKeyPointIndices(userInput, currentQ.answer, currentQ.keyPoints));
  }, [isEvaluated, diffSummary, userInput, currentQ.answer, currentQ.keyPoints]);

  const [fsrsSettings, setFsrsSettings] = useState<FsrsSettings>(DEFAULT_FSRS_SETTINGS);
  useEffect(() => {
    let cancelled = false;
    getFsrsSettings()
      .then(s => {
        if (!cancelled) setFsrsSettings(s);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  const scenarioFsrs = useMemo(() => createFsrsEngine(fsrsSettings), [fsrsSettings]);

  const handleVerify = useCallback(() => {
    if (isEvaluated || !currentQ || !userInput.trim()) return;
    setIsEvaluated(true);
    setIsAnswerRevealed(true);

    const isMatch = isScenarioMatch(userInput, currentQ.answer);
    if (isMatch) {
      sound.playCorrect();
      studyStore.removeScenarioWrongItem(currentQ.id);
    } else {
      sound.playWrong();
      studyStore.recordScenarioWrongItem({
        questionId: currentQ.id,
        articleId: currentQ.articleId,
        answer: currentQ.answer
      });

      const matchedCards = findMatchingFlashcardsForText(currentQ.articleId, currentQ.answer);
      if (matchedCards.length > 0) {
        const snapshotCards = studyStore.getSnapshot().cards;
        const downgraded: typeof snapshotCards extends Map<string, infer V> ? V[] : never = [];
        for (const card of matchedCards) {
          const existing = snapshotCards.get(card.id);
          // Only downgrade cards that have already been learned; avoid polluting unlearned NEW cards
          if (!existing || existing.state === CardState.NEW) continue;
          const { updatedCard, reviewLog } = scenarioFsrs.evaluateReview(existing, Rating.AGAIN);
          downgraded.push({
            ...updatedCard,
            lastSource: "scenario" as const
          });
          recordReviewLog(
            { ...reviewLog, source: "scenario", quotaIsolated: true },
            { updateDailyRecord: false }
          ).catch(() => {});
        }
        if (downgraded.length > 0) {
          studyStore.upsertCardsBatch(downgraded);
        }
      }
    }

    studyStore.recordDailyActivity({ countDelta: 1 });

    setAnsweredMap(prev => {
      const next = new Map(prev);
      next.set(currentIndex, isMatch);
      return next;
    });
  }, [isEvaluated, currentQ, userInput, scenarioFsrs, currentIndex]);

  const handleNext = useCallback(() => {
    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex(prev => prev + 1);
    } else {
      sound.playCelebration();
      fireConfetti();
      setIsCompleted(true);
    }
    setUserInput("");
    setIsAnswerRevealed(false);
    setIsEvaluated(false);
  }, [currentIndex, activeQuestions.length]);

  const handleRestartAll = () => {
    setWrongQuestionIndices(null);
    setCurrentIndex(0);
    setAnsweredMap(new Map());
    setUserInput("");
    setIsAnswerRevealed(false);
    setIsEvaluated(false);
    setIsCompleted(false);
    setHasRestoredNotice(false);
  };

  const wrongIndices = useMemo(() => {
    const list: number[] = [];
    answeredMap.forEach((isCorrect, idx) => {
      if (!isCorrect) {
        const q = activeQuestions[idx];
        if (!q) return;
        const globalIdx = GAOKAO_SCENARIO_QUESTIONS.findIndex(item => item.id === q.id);
        if (globalIdx !== -1) list.push(globalIdx);
      }
    });
    return list;
  }, [answeredMap, activeQuestions]);

  const handleRetryWrong = () => {
    if (wrongIndices.length === 0) return;
    setWrongQuestionIndices(wrongIndices);
    setCurrentIndex(0);
    setAnsweredMap(new Map());
    setUserInput("");
    setIsAnswerRevealed(false);
    setIsEvaluated(false);
    setIsCompleted(false);
    setHasRestoredNotice(false);
  };

  const insertPunctuation = (punct: string) => {
    setUserInput(prev => prev + punct);
  };

  const isGlobalModalOpen = Boolean(appCtx?.showCommandPalette || appCtx?.showShortcuts);

  // PC 键盘操作：Ctrl/Cmd + Enter 在输入框内提交，Enter 在卡片区提交或进入下一题
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isGlobalModalOpen) return;
      if (e.isComposing || e.keyCode === 229) return;

      const target = e.target as HTMLElement | null;
      const inInput =
        Boolean(target && (target.tagName === "TEXTAREA" || target.tagName === "INPUT" || target.isContentEditable));
      const inInteractive = Boolean(
        target &&
          (target.tagName === "BUTTON" ||
            target.tagName === "A" ||
            target.tagName === "SELECT" ||
            Boolean(target.closest('[role="button"]')))
      );

      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        if (!isAnswerRevealed && userInput.trim()) {
          e.preventDefault();
          handleVerify();
        }
        return;
      }

      if (e.key === "Escape" && showQuestionDrawer) {
        e.preventDefault();
        setShowQuestionDrawer(false);
        return;
      }

      if (inInput || inInteractive || showQuestionDrawer || isCompleted) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;

      if (e.code === "Enter" || e.code === "NumpadEnter") {
        if (!isAnswerRevealed) {
          if (!userInput.trim()) return;
          e.preventDefault();
          handleVerify();
        } else {
          e.preventDefault();
          handleNext();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isGlobalModalOpen, isAnswerRevealed, userInput, showQuestionDrawer, isCompleted, handleVerify, handleNext]);

  const totalAnswered = answeredMap.size;
  const correctCount = Array.from(answeredMap.values()).filter(Boolean).length;
  const accuracyPercent = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;
  const relatedArticle = useMemo(
    () => ARTICLE_INDEX_MAP[currentQ.articleId],
    [currentQ.articleId]
  );

  const [relatedFullArticle, setRelatedFullArticle] = useState<Article | undefined>(() =>
    getCachedArticleById(currentQ.articleId)
  );

  useEffect(() => {
    const cached = getCachedArticleById(currentQ.articleId);
    if (cached) {
      setRelatedFullArticle(cached);
      return;
    }
    let cancelled = false;
    loadArticleById(currentQ.articleId).then(art => {
      if (!cancelled) setRelatedFullArticle(art);
    });
    return () => {
      cancelled = true;
    };
  }, [currentQ.articleId]);

  return (
    <>
      <StudyWorkspaceShell
        containerClassName="max-w-2xl xl:max-w-6xl mx-auto px-6 py-5 pb-16 animate-fade-slide-up"
        toolbarConfig={{
          modeLabel: "高考默写",
          modeIcon: <HelpCircle className="w-3.5 h-3.5" />,
          title: currentQ ? `《${currentQ.articleTitle}》` : "情境默写",
          subtitle: currentQ?.author,
          onSelectTitle: () => setShowQuestionDrawer(true),
          progressText: `第 ${currentIndex + 1} / ${activeQuestions.length} 题`,
          progressPercent: ((currentIndex + 1) / Math.max(1, activeQuestions.length)) * 100,
          actions: (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-zinc-500 dark:text-zinc-400 px-1">
              <span className="whitespace-nowrap">已答 {totalAnswered}</span>
              <span className="whitespace-nowrap">
                正确率 <strong className="text-zinc-900 dark:text-zinc-100">{accuracyPercent}%</strong>
              </span>
            </div>
          )
        }}
        topBanner={
          hasRestoredNotice && currentIndex > 0 ? (
            <div className="bg-red-50/50 dark:bg-red-950/20 border border-red-200/70 dark:border-red-900/40 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs text-zinc-700 dark:text-zinc-300">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                <span>已接续高考默写进度至<strong>第 {currentIndex + 1} 题</strong>（共 {activeQuestions.length} 题）</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setCurrentIndex(0);
                    setUserInput("");
                    setIsAnswerRevealed(false);
                    setIsEvaluated(false);
                    setHasRestoredNotice(false);
                  }}
                  className="text-[11px] font-medium text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 underline underline-offset-2 flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>从第 1 题开始</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHasRestoredNotice(false)}
                  aria-label="关闭恢复进度提示"
                  className="text-[11px] text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : undefined
        }
        article={relatedFullArticle}
        sidebarArticle={{
          title: currentQ.articleTitle,
          author: currentQ.author,
          dynasty: relatedArticle?.dynasty,
          genre: relatedArticle?.genre,
          isGaoKao72: relatedArticle?.isGaoKao72
        }}
        sidebarProgressLabel={`第 ${currentIndex + 1} / ${activeQuestions.length} 题`}
        sidebarProgressPercent={((currentIndex + 1) / Math.max(1, activeQuestions.length)) * 100}
        sidebarShortcuts={[
          { keys: "Enter", label: "提交核对 / 下一题" },
          { keys: "Ctrl + Enter", label: "输入框内直接提交" }
        ]}
        sidebarHint="先自己默写完整，再看逐字比对。红字是错字，黄框「漏」是漏字，紫字「多」是多字，抄一遍比读三遍管用。"
      >

      {!wrongQuestionIndices && !filterArticleId && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {moduleFilterOptions.map(opt => {
            const isActive = selectedModuleFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setSelectedModuleFilter(opt.id);
                  setCurrentIndex(0);
                  setAnsweredMap(new Map());
                  setUserInput("");
                  setIsAnswerRevealed(false);
                  setIsEvaluated(false);
                  setIsCompleted(false);
                  setHasRestoredNotice(false);
                }}
                className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-semibold shadow-2xs"
                    : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <span>{opt.label}</span>
                <span
                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-white/20 text-white dark:bg-zinc-900/20 dark:text-zinc-900 font-bold"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
                  }`}
                >
                  {opt.count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {filterArticleId && !wrongQuestionIndices && (
        <div className="bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/50 rounded-xl px-3.5 py-2 flex items-center justify-between gap-3 text-xs text-amber-900 dark:text-amber-200">
          <span>
            当前仅看《{ARTICLE_INDEX_MAP[filterArticleId]?.title ?? currentQ.articleTitle}》相关真题（共 {activeQuestions.length} 题）
          </span>
          <button
            type="button"
            onClick={() => {
              setFilterArticleId(null);
              setCurrentIndex(0);
              setAnsweredMap(new Map());
              setUserInput("");
              setIsAnswerRevealed(false);
              setIsEvaluated(false);
              setIsCompleted(false);
              setHasRestoredNotice(false);
            }}
            className="shrink-0 font-semibold text-amber-700 dark:text-amber-300 hover:underline underline-offset-2"
          >
            查看全部真题
          </button>
        </div>
      )}

      {/* Completion Summary Card or Main Question Card */}
      {isCompleted ? (
        <div className="py-10 px-6 text-center bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xs space-y-5 animate-in zoom-in-95 duration-150">
          <div className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 flex items-center justify-center mx-auto">
            <Trophy className="w-6 h-6 text-amber-500" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              {wrongQuestionIndices ? "错题专练完成！" : "本轮高考情境默写完成！"}
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              共作答 <strong>{totalAnswered}</strong> 题，正确 <strong>{correctCount}</strong> 题，正确率{" "}
              <strong className="text-zinc-900 dark:text-zinc-100">{accuracyPercent}%</strong>
              {wrongIndices.length > 0 && `，错题 ${wrongIndices.length} 道`}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-1">
            <button
              onClick={handleRestartAll}
              className="py-2.5 px-5 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-semibold text-xs hover:bg-zinc-800 dark:hover:bg-white flex items-center justify-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>重新刷一遍</span>
            </button>
            {wrongIndices.length > 0 && (
              <button
                onClick={handleRetryWrong}
                className="py-2.5 px-5 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300 font-semibold text-xs hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
              >
                仅重做错题 ({wrongIndices.length})
              </button>
            )}
          </div>
        </div>
      ) : (
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-7 shadow-xs space-y-5 transition-colors">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
            <span className="font-semibold font-classical text-zinc-900 dark:text-zinc-100 px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">
              《{currentQ.articleTitle}》
            </span>
            <span className="text-zinc-400">{currentQ.author}</span>
            {currentQ.frequency && (
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                  currentQ.frequency === "超高频"
                    ? "bg-red-600 text-white"
                    : currentQ.frequency === "高频"
                    ? "bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                }`}
              >
                {currentQ.frequency}
              </span>
            )}
            {currentQ.source && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
                {currentQ.source}
              </span>
            )}
          </div>

          <h3 className="text-base sm:text-lg font-classical font-medium text-zinc-900 dark:text-zinc-100 leading-relaxed">
            {currentQ.prompt}
          </h3>
        </div>

        {/* Input Box & Quick Punctuation */}
        <div className="space-y-2.5">
          <textarea
            rows={2}
            value={userInput}
            onChange={e => setUserInput(e.target.value)}
            disabled={isAnswerRevealed}
            placeholder="在此默写名句（如：君子生非异也，善假于物也）..."
            className="w-full px-3.5 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-base font-classical text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:border-zinc-400 dark:focus:border-zinc-600 leading-relaxed transition-all resize-none"
          />

          {!isAnswerRevealed && (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
              {/* Quick Punctuations for Mobile */}
              <div className="flex flex-wrap items-center gap-1.5">
                {["，", "。", "！", "？", "；"].map(p => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => insertPunctuation(p)}
                    aria-label={`插入标点 ${p}`}
                    className="min-w-9 min-h-9 px-2.5 py-1.5 text-xs rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 font-mono transition-colors inline-flex items-center justify-center"
                  >
                    {p}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-end gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    sound.playReveal();
                    setIsAnswerRevealed(true);
                    setIsEvaluated(false);
                  }}
                  className="py-2 px-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
                >
                  看正解
                </button>
                <button
                  type="button"
                  onClick={handleVerify}
                  disabled={!userInput.trim()}
                  className="py-2 px-4 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 text-xs font-semibold flex items-center gap-1 transition-all active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>提交核对</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Character-by-Character Diff Output */}
        {isEvaluated && diffSummary && diffSummary.diffs.length > 0 && (
          <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/80 space-y-2.5 animate-in fade-in duration-150">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-medium">逐字比对诊断：</span>
              {diffSummary.isMatch ? (
                <span className="px-2 py-0.5 rounded bg-emerald-100/80 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-medium">
                  全对（{diffSummary.correctCount} 字）
                </span>
              ) : (
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="px-1.5 py-0.5 rounded bg-emerald-100/70 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                    对 {diffSummary.correctCount}
                  </span>
                  {diffSummary.wrongCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300">
                      错 {diffSummary.wrongCount}
                    </span>
                  )}
                  {diffSummary.missingCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                      漏 {diffSummary.missingCount}
                    </span>
                  )}
                  {diffSummary.extraCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
                      多 {diffSummary.extraCount}
                    </span>
                  )}
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-end gap-x-1.5 gap-y-3 text-lg font-classical pt-4">
              {diffSummary.diffs.map((d, idx) => {
                if (d.status === "correct") {
                  return (
                    <span
                      key={idx}
                      title="字对"
                      className="inline-flex items-center justify-center w-7 h-7 rounded bg-emerald-100/70 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-semibold"
                    >
                      {d.char}
                    </span>
                  );
                }
                if (d.status === "wrong") {
                  return (
                    <div
                      key={idx}
                      title={`错字：写了「${d.char}」，应为「${d.expected ?? ""}」`}
                      className="relative inline-flex flex-col items-center"
                    >
                      <span className="text-[10px] text-red-600 dark:text-red-400 font-sans mb-0.5 leading-none">
                        {d.expected}
                      </span>
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-red-100 dark:bg-red-950 border border-red-300/80 dark:border-red-800/80 text-red-700 dark:text-red-400 font-semibold">
                        {d.char}
                      </span>
                    </div>
                  );
                }
                if (d.status === "missing") {
                  return (
                    <div
                      key={idx}
                      title={`漏字：应为「${d.expected ?? ""}」`}
                      className="relative inline-flex flex-col items-center"
                    >
                      <span className="text-[10px] text-amber-600 dark:text-amber-400 font-sans mb-0.5 leading-none">
                        {d.expected}
                      </span>
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded border border-dashed border-amber-400 bg-amber-50/70 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 text-xs font-sans font-semibold">
                        漏
                      </span>
                    </div>
                  );
                }
                return (
                  <div
                    key={idx}
                    title={`多字：多余「${d.char}」`}
                    className="relative inline-flex flex-col items-center"
                  >
                    <span className="text-[10px] text-purple-600 dark:text-purple-400 font-sans mb-0.5 leading-none">
                      多
                    </span>
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded border border-dashed border-purple-400 dark:border-purple-700 bg-purple-100/70 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-semibold underline decoration-wavy decoration-purple-400/80 dark:decoration-purple-500/80 underline-offset-4">
                      {d.char}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Revealed Standard Answer & Notes */}
        {isAnswerRevealed && (
          <div className="space-y-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/60 animate-in fade-in duration-150">
            <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800">
              <div className="text-[11px] font-medium text-zinc-400 mb-1">【高考标答正解】</div>
              <p className="text-lg font-classical font-semibold text-zinc-900 dark:text-zinc-100">
                {currentQ.answer}
              </p>
            </div>

            {currentQ.keyPoints.length > 0 && (
              <div>
                <div className="text-[11px] font-medium text-zinc-500 mb-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  <span>
                    易错字与通假采分警示：
                    {failedKeyPointSet.size > 0 && (
                      <span className="ml-1.5 text-red-600 dark:text-red-400 font-semibold">
                        （本次命中 {failedKeyPointSet.size} 处易错点）
                      </span>
                    )}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {currentQ.keyPoints.map((pt, idx) => {
                    const isTriggered = failedKeyPointSet.has(idx);
                    return (
                      <span
                        key={idx}
                        className={`text-xs px-2 py-0.5 rounded font-medium inline-flex items-center gap-1 transition-colors ${
                          isTriggered
                            ? "bg-red-100/90 dark:bg-red-950/70 text-red-800 dark:text-red-200 border border-red-300 dark:border-red-800"
                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                        }`}
                      >
                        {isTriggered && (
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                        )}
                        {pt}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {currentQ.explanation && (
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed bg-zinc-50 dark:bg-zinc-800/40 p-3 rounded-xl border border-zinc-200/60 dark:border-zinc-800/60">
                <strong className="text-zinc-700 dark:text-zinc-300">真题考点导析：</strong>
                {currentQ.explanation}
              </p>
            )}

            <button
              onClick={handleNext}
              className="w-full py-2.5 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-semibold text-xs flex items-center justify-center gap-1 transition-all active:scale-[0.98]"
            >
              <span>{currentIndex + 1 < activeQuestions.length ? "下一题" : "完成本轮"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
      )}

      </StudyWorkspaceShell>

      {/* Question Index Palette Drawer */}
      {showQuestionDrawer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 dark:bg-black/70 backdrop-blur-xs animate-in fade-in duration-150"
          onClick={() => setShowQuestionDrawer(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="题目快速跳转"
            className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl max-w-lg w-full max-h-[85vh] flex flex-col shadow-xl overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">题目快速跳转</h3>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  共 {activeQuestions.length} 道{wrongQuestionIndices ? "错题专练" : "历年高考情境真题"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowQuestionDrawer(false)}
                aria-label="关闭题目快速跳转"
                className="p-1 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 grid grid-cols-6 sm:grid-cols-8 gap-2 overflow-y-auto flex-1">
              {activeQuestions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const hasAnswered = answeredMap.has(idx);
                const isCorrect = answeredMap.get(idx);

                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setUserInput("");
                      setIsAnswerRevealed(false);
                      setIsEvaluated(false);
                      setShowQuestionDrawer(false);
                    }}
                    className={`h-10 rounded-lg text-xs font-mono font-medium transition-colors flex items-center justify-center ${
                      isCurrent
                        ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-bold"
                        : hasAnswered
                        ? isCorrect
                          ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300"
                          : "bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
