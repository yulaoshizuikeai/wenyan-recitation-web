import React, { useEffect, useMemo, useState } from "react";
import { ARTICLE_INDEX_MAP } from "../data/curriculumIndex";
import type { GoldenVerse } from "../data/goldenVersesData";
import type { GaoKaoScenarioQuestion } from "../data/scenarioData";
import { Heatmap } from "../components/Heatmap";
import { useStudyStore, studyStore } from "../storage/studyStore";
import { NavView } from "../components/Navbar";
import { useLastSession, LastSessionState, SessionExtra } from "../storage/sessionTracker";
import { PickUpCard } from "../components/PickUpCard";
import { getLocalDateString } from "../utils/date";
import { useOptionalStudyApp } from "../state/StudyAppContext";
import {
  Layers,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Flame,
  CheckCircle2,
  BarChart3,
  Eye,
  HelpCircle,
  AlertCircle
} from "lucide-react";

interface DashboardViewProps {
  onNavigate?: (view: NavView) => void;
  onOpenArticleInView?: (articleId: string, view: NavView, extra?: SessionExtra) => void;
  onResumeSession?: (session: LastSessionState) => void;
  selectedScope?: string;
}

type WeakItem =
  | {
      kind: "bottleneck";
      id: string;
      articleId: string;
      articleTitle: string;
      count: number;
    }
  | {
      kind: "cram";
      id: string;
      articleId: string;
      articleTitle: string;
      moduleId: string;
      summary: string;
    }
  | {
      kind: "scenario";
      id: string;
      articleId: string;
      articleTitle: string;
      summary: string;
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

export const DashboardView: React.FC<DashboardViewProps> = ({
  onNavigate: propOnNavigate,
  onOpenArticleInView: propOnOpenArticleInView,
  onResumeSession: propOnResumeSession
}) => {
  const appCtx = useOptionalStudyApp();
  const onNavigate = propOnNavigate ?? appCtx?.setCurrentView ?? (() => {});
  const onOpenArticleInView = propOnOpenArticleInView ?? appCtx?.navigateToArticle ?? (() => {});
  const onResumeSession = propOnResumeSession ?? appCtx?.resumeSession;

  const {
    cards: cardStatesMap,
    dailyRecords: dailyRecordsMap,
    bottlenecks,
    settings: storeSettings,
    hydrated: storeHydrated
  } = useStudyStore();
  const { lastSession, clearSession } = useLastSession();

  const [showAllWeak, setShowAllWeak] = useState(false);
  const [weakLookup, setWeakLookup] = useState<{
    verses: Map<string, GoldenVerse> | null;
    scenarios: Map<string, GaoKaoScenarioQuestion> | null;
  }>({ verses: null, scenarios: null });

  const cramRatings = useMemo(() => {
    void storeSettings;
    void storeHydrated;
    return studyStore.getCramRatings();
  }, [storeSettings, storeHydrated]);

  const scenarioWrongItems = useMemo(() => {
    void storeSettings;
    void storeHydrated;
    return studyStore.getScenarioWrongItems();
  }, [storeSettings, storeHydrated]);

  const hasCramStuck = useMemo(
    () => Object.values(cramRatings).some(r => r === "stuck"),
    [cramRatings]
  );

  // Lazy-load exam corpora only when there are stuck verses or wrong scenario items
  useEffect(() => {
    const needVerses = hasCramStuck && !weakLookup.verses;
    const needScenarios = scenarioWrongItems.length > 0 && !weakLookup.scenarios;
    if (!needVerses && !needScenarios) return;

    let cancelled = false;
    Promise.all([
      needVerses ? import("../data/goldenVersesData").then(m => new Map(m.CORE_GOLDEN_VERSES.map(v => [v.id, v]))) : null,
      needScenarios ? import("../data/scenarioData").then(m => new Map(m.GAOKAO_SCENARIO_QUESTIONS.map(q => [q.id, q]))) : null
    ]).then(([versesMap, scenariosMap]) => {
      if (cancelled) return;
      setWeakLookup(prev => ({
        verses: versesMap ?? prev.verses,
        scenarios: scenariosMap ?? prev.scenarios
      }));
    }).catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [hasCramStuck, scenarioWrongItems.length, weakLookup.verses, weakLookup.scenarios]);

  const cardStates = useMemo(() => Array.from(cardStatesMap.values()), [cardStatesMap]);
  const dailyRecords = useMemo(() => Array.from(dailyRecordsMap.values()), [dailyRecordsMap]);

  const totalBottlenecks = useMemo(() => {
    let count = 0;
    for (const indices of bottlenecks.values()) {
      count += indices.length;
    }
    return count;
  }, [bottlenecks]);

  // Aggregate the 3 real weak signals directly from studyStore
  const weakItems = useMemo<WeakItem[]>(() => {
    const items: WeakItem[] = [];

    // 1. 滚雪球卡壳
    for (const [articleId, indices] of bottlenecks.entries()) {
      if (!indices || indices.length === 0) continue;
      const meta = ARTICLE_INDEX_MAP[articleId];
      if (!meta) continue;
      items.push({
        kind: "bottleneck",
        id: `bn_${articleId}`,
        articleId,
        articleTitle: meta.title,
        count: indices.length
      });
    }

    // 2. 抱佛脚标红
    if (weakLookup.verses) {
      for (const [verseId, rating] of Object.entries(cramRatings)) {
        if (rating !== "stuck") continue;
        const verse = weakLookup.verses.get(verseId);
        if (!verse) continue;
        items.push({
          kind: "cram",
          id: `cram_${verseId}`,
          articleId: verse.articleId,
          articleTitle: verse.articleTitle,
          moduleId: verse.moduleId,
          summary: verse.verse || verse.contextClue
        });
      }
    }

    // 3. 高考默写错题
    if (weakLookup.scenarios) {
      for (const wrong of scenarioWrongItems) {
        const question = weakLookup.scenarios.get(wrong.questionId);
        if (!question) continue;
        const promptClean = question.prompt.replace(/\s+/g, " ").trim();
        const summary = promptClean.length > 42 ? `${promptClean.slice(0, 42)}…` : promptClean;
        items.push({
          kind: "scenario",
          id: `sc_${wrong.questionId}`,
          articleId: question.articleId,
          articleTitle: question.articleTitle,
          summary
        });
      }
    }

    return items;
  }, [bottlenecks, cramRatings, scenarioWrongItems, weakLookup]);

  const visibleWeakItems = showAllWeak ? weakItems : weakItems.slice(0, 6);

  const handleResume = (session: LastSessionState) => {
    if (onResumeSession) {
      onResumeSession(session);
    } else if (session.articleId) {
      onOpenArticleInView(session.articleId, session.view);
    } else {
      onNavigate(session.view);
    }
  };

  const handleRestart = (session: LastSessionState) => {
    if (session.articleId && session.view === "snowball") {
      studyStore.setSnowballStage(session.articleId, 0);
    }
    handleResume({
      ...session,
      progressText: session.view === "snowball" ? "第 1 联攻坚" : "从头开始",
      progressPercent: 0,
      extra: {
        ...session.extra,
        stageIndex: 0,
        cardIndex: 0,
        goldenVerseIndex: 0,
        scenarioQuestionIndex: 0,
        clozeLevel: 1
      }
    });
  };

  const totalReviews = useMemo(() => {
    return dailyRecords.reduce((acc, r) => acc + r.count, 0);
  }, [dailyRecords]);

  // Compute streak
  const streak = useMemo(() => {
    if (dailyRecords.length === 0) return 0;
    const sorted = [...dailyRecords].sort((a, b) => b.date.localeCompare(a.date));
    const todayStr = getLocalDateString();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yestStr = getLocalDateString(yesterday);

    const hasToday = sorted.some(r => r.date === todayStr && r.count > 0);
    const hasYest = sorted.some(r => r.date === yestStr && r.count > 0);
    if (!hasToday && !hasYest) return 0;

    let count = 0;
    const checkDate = new Date();
    if (!hasToday) {
      checkDate.setDate(checkDate.getDate() - 1);
    }

    const set = new Set(sorted.filter(r => r.count > 0).map(r => r.date));
    while (set.has(getLocalDateString(checkDate))) {
      count++;
      checkDate.setDate(checkDate.getDate() - 1);
    }
    return count;
  }, [dailyRecords]);

  // Mature cards (stability >= 21 days)
  const matureCardsCount = useMemo(() => {
    return cardStates.filter(c => c.stability >= 21).length;
  }, [cardStates]);

  const masteryPercent = useMemo(() => {
    if (cardStates.length === 0) return 0;
    return Math.min(100, Math.round((matureCardsCount / cardStates.length) * 100));
  }, [cardStates.length, matureCardsCount]);

  const scrollToWeakSection = () => {
    const el = document.getElementById("weak-items-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-6 py-7 space-y-6 animate-fade-slide-up">
      {/* ① 顶部主卡 + 2×2 精简指标 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-7 flex flex-col">
          {lastSession ? (
            <PickUpCard
              variant="hero"
              session={lastSession}
              onResume={handleResume}
              onRestart={handleRestart}
              onDismiss={clearSession}
              className="flex-1 flex flex-col justify-between"
            />
          ) : (
            <div className="flex-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
              <div className="space-y-2">
                <p className="text-[11px] font-mono tracking-wider text-zinc-400 dark:text-zinc-500">
                  11 册教材 · 100 篇古诗文
                </p>
                <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                  今日研习
                </h1>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-md">
                  先挑一篇重点长篇做逐联滚雪球，或用渐进遮挡排查容易漏写、写错的字句。
                </p>
              </div>
              <div className="pt-6 flex flex-wrap gap-2.5">
                <button
                  onClick={() => onNavigate("snowball")}
                  className="py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-[0.98]"
                >
                  <Layers className="w-4 h-4" />
                  <span>长卷滚雪球</span>
                </button>
                <button
                  onClick={() => onNavigate("cloze")}
                  className="py-2.5 px-4 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 text-xs font-semibold flex items-center gap-1.5 hover:bg-zinc-800 dark:hover:bg-white transition-all active:scale-[0.98]"
                >
                  <Eye className="w-4 h-4" />
                  <span>渐进遮挡</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Clean 2x2 Metric Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-3">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
              <span>连续坚持</span>
              <Flame className="w-4 h-4 text-zinc-300 dark:text-zinc-600" />
            </div>
            <div className="mt-4 text-3xl font-semibold font-mono tracking-tight text-zinc-900 dark:text-zinc-100">
              {streak}
              <span className="text-xs font-sans font-normal text-zinc-400 ml-1">天</span>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToWeakSection}
            className="text-left bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-red-300 dark:hover:border-red-900/70 rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-colors group"
          >
            <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 w-full">
              <span>待攻克薄弱项</span>
              <AlertCircle
                className={`w-4 h-4 transition-colors ${
                  weakItems.length > 0
                    ? "text-red-500"
                    : "text-zinc-300 dark:text-zinc-600 group-hover:text-red-500"
                }`}
              />
            </div>
            <div className="mt-4 flex items-baseline gap-1">
              <span
                className={`text-3xl font-semibold font-mono tracking-tight ${
                  weakItems.length > 0
                    ? "text-red-600 dark:text-red-400"
                    : "text-zinc-900 dark:text-zinc-100"
                }`}
              >
                {weakItems.length}
              </span>
              <span className="text-xs font-sans font-normal text-zinc-400">项</span>
            </div>
          </button>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
              <span>熟读成诵率</span>
              <CheckCircle2 className="w-4 h-4 text-zinc-300 dark:text-zinc-600" />
            </div>
            <div className="mt-4">
              <div className="text-3xl font-semibold font-mono tracking-tight text-zinc-900 dark:text-zinc-100">
                {masteryPercent}
                <span className="text-sm font-normal text-zinc-400 ml-0.5">%</span>
              </div>
              <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-1">
                {matureCardsCount} 句已牢固
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
              <span>累计复习</span>
              <BarChart3 className="w-4 h-4 text-zinc-300 dark:text-zinc-600" />
            </div>
            <div className="mt-4 text-3xl font-semibold font-mono tracking-tight text-zinc-900 dark:text-zinc-100">
              {totalReviews}
              <span className="text-xs font-sans font-normal text-zinc-400 ml-1">次</span>
            </div>
          </div>
        </div>
      </div>

      {/* ② 4 大核心模式卡 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {
            id: "snowball" as const,
            title: "长卷滚雪球",
            desc: totalBottlenecks > 0 ? `逐联串联 · 卡壳 ${totalBottlenecks} 处` : "逐联递推串联长篇",
            icon: <Layers className="w-4 h-4" />
          },
          {
            id: "cloze" as const,
            title: "渐进遮挡",
            desc: "L0–L4 挖空自测",
            icon: <Eye className="w-4 h-4" />
          },
          {
            id: "cram" as const,
            title: "考前抱佛脚",
            desc: "高频考句集中过一遍",
            icon: <Flame className="w-4 h-4 text-red-500" />
          },
          {
            id: "scenario" as const,
            title: "高考默写",
            desc: "情境真题逐字比对",
            icon: <HelpCircle className="w-4 h-4" />
          }
        ].map(mode => (
          <button
            key={mode.id}
            onClick={() => onNavigate(mode.id)}
            className="text-left p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 active:scale-[0.99] transition-all group flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-zinc-700 dark:text-zinc-300 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                {mode.icon}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-300 dark:text-zinc-600 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 group-hover:translate-x-0.5 transition-all" />
            </div>
            <div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {mode.title}
              </div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 truncate">
                {mode.desc}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* ③ 待攻克薄弱项清单 */}
      <section
        id="weak-items-section"
        className="scroll-mt-20 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden"
      >
        <div className="px-5 py-4 flex items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800">
          <div className="flex items-baseline gap-2">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              待攻克薄弱项
            </h2>
            {weakItems.length > 0 && (
              <span className="text-xs font-mono text-red-600 dark:text-red-400 font-medium">
                {weakItems.length} 项
              </span>
            )}
          </div>
          {weakItems.length > 0 && (
            <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
              汇总卡壳联、标红考句与默写错题
            </span>
          )}
        </div>

        {weakItems.length === 0 ? (
          <div className="px-5 py-10 text-center space-y-1.5">
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
              暂无待攻克薄弱项
            </p>
            <p className="text-xs text-zinc-400 dark:text-zinc-500">
              滚雪球标出的卡壳联、抱佛脚标红考句、高考默写错题会自动出现在这里。
            </p>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
              {visibleWeakItems.map(item => {
                if (item.kind === "bottleneck") {
                  return (
                    <li
                      key={item.id}
                      className="px-5 py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 hover:bg-zinc-50/70 dark:hover:bg-zinc-800/30 transition-colors"
                    >
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 shrink-0">
                            滚雪球卡壳
                          </span>
                          <span className="text-sm font-classical font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                            《{item.articleTitle}》
                          </span>
                          <span className="text-xs font-mono text-zinc-400 shrink-0">
                            · 卡壳 {item.count} 处
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onOpenArticleInView(item.articleId, "snowball")}
                          className="px-3 py-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-medium hover:bg-zinc-800 dark:hover:bg-white transition-colors"
                        >
                          滚雪球
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenArticleInView(item.articleId, "cloze")}
                          className="px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                        >
                          遮挡
                        </button>
                      </div>
                    </li>
                  );
                }

                if (item.kind === "cram") {
                  return (
                    <li
                      key={item.id}
                      className="px-5 py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 hover:bg-zinc-50/70 dark:hover:bg-zinc-800/30 transition-colors"
                    >
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 shrink-0">
                            抱佛脚标红
                          </span>
                          <span className="text-sm font-classical font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                            《{item.articleTitle}》
                          </span>
                        </div>
                        <p className="text-xs font-classical text-zinc-500 dark:text-zinc-400 truncate">
                          {item.summary}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenArticleInView(item.articleId, "cram", {
                            activeModule: getCramModuleKey(item.moduleId),
                            filterArticleOnly: true,
                            viewStyle: "card",
                            goldenVerseIndex: 0
                          })
                        }
                        className="px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 text-xs font-medium hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors shrink-0"
                      >
                        重背考句
                      </button>
                    </li>
                  );
                }

                return (
                  <li
                    key={item.id}
                    className="px-5 py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 hover:bg-zinc-50/70 dark:hover:bg-zinc-800/30 transition-colors"
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 shrink-0">
                          默写错题
                        </span>
                        <span className="text-sm font-classical font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                          《{item.articleTitle}》
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                        {item.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenArticleInView(item.articleId, "scenario", {
                          filterArticleOnly: true,
                          scenarioQuestionIndex: 0
                        })
                      }
                      className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0"
                    >
                      再练真题
                    </button>
                  </li>
                );
              })}
            </ul>

            {weakItems.length > 6 && (
              <div className="border-t border-zinc-100 dark:border-zinc-800 px-5 py-2.5 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllWeak(prev => !prev)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  {showAllWeak ? (
                    <>
                      <span>收起</span>
                      <ChevronUp className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    <>
                      <span>展开全部 ({weakItems.length})</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* ④ 学习热力图 */}
      <Heatmap records={dailyRecords} streak={streak} totalReviews={totalReviews} />
    </div>
  );
};
