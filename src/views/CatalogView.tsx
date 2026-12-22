import React, { useState, useMemo, useEffect, useRef } from "react";
import { ARTICLE_INDEX, type ArticleMeta } from "../data/curriculumIndex";
import type { Article } from "../data/curriculumTypes";
import { loadArticleById } from "../data/curriculumLoader";
import { formatVerseParagraphs, isVerseGenre } from "../domain/cloze/verseLayout";
import {
  DYNASTY_GROUPS,
  DynastyEra,
  GENRE_GROUPS,
  GenreCategory,
  filterArticlesMulti,
  getCurricularTiers
} from "../data/articleTaxonomy";
import {
  CatalogMasteryFilter,
  getCatalogFilterPrefs,
  saveCatalogFilterPrefs
} from "../storage/pickerPreferences";
import { VOLUME_DECKS, VolumeDeck, computeDeckStats } from "../data/ankiDecks";
import { useStudyStore } from "../storage/studyStore";
import {
  Search,
  Layers,
  Eye,
  BookOpen,
  X,
  Filter,
  ChevronDown,
  Sparkles,
  LayoutGrid,
  ListTree,
  Play,
  Flame
} from "lucide-react";
import { NavView } from "../components/Navbar";
import { useLastSession, LastSessionState, saveLastSession, SessionExtra } from "../storage/sessionTracker";
import { PickUpCard } from "../components/PickUpCard";
import { UnderstandingCard } from "../components/UnderstandingCard";
import { ArticleExamGuideSection } from "../components/ArticleExamGuideSection";
import { XB2_GUIDE_MAP } from "../data/xb2StudyGuide";
import { getRecommendedMode } from "../domain/recommend/modeRecommender";
import { useOptionalStudyApp, useRegisterModalOpen } from "../state/StudyAppContext";

type MasteryFilter = CatalogMasteryFilter;

interface ArticleProgressSummary {
  totalCards: number;
  learnedCount: number;
  matureCount: number;
  masteryPct: number;
  status: "UNLEARNED" | "LEARNING" | "MASTERED";
  bottleneckCount: number;
}

interface CatalogViewProps {
  initialArticleId?: string;
  resumeExtra?: SessionExtra;
  onOpenArticleInView?: (articleId: string, view: NavView, extra?: SessionExtra) => void;
  onResumeSession?: (session: LastSessionState) => void;
  selectedScope?: string;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  initialArticleId: propInitialArticleId,
  resumeExtra: propResumeExtra,
  onOpenArticleInView: propOnOpenArticleInView,
  onResumeSession: propOnResumeSession,
  selectedScope: propSelectedScope
}) => {
  const appCtx = useOptionalStudyApp();
  const initialArticleId = propInitialArticleId ?? appCtx?.activeArticleId;
  const resumeExtra = propResumeExtra ?? appCtx?.resumeExtra;
  const onOpenArticleInView = propOnOpenArticleInView ?? appCtx?.navigateToArticle ?? (() => {});
  const onResumeSession = propOnResumeSession ?? appCtx?.resumeSession;
  const selectedScope = propSelectedScope ?? appCtx?.selectedScope ?? "ALL";
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCurriculum, setSelectedCurriculum] = useState<string>(() => selectedScope || "ALL");

  useEffect(() => {
    setSelectedCurriculum(selectedScope || "ALL");
    setVisibleCount(24);
  }, [selectedScope]);
  const initialCatalogPrefs = useMemo(() => getCatalogFilterPrefs(), []);
  const [selectedDynasty, setSelectedDynasty] = useState<DynastyEra>(() => initialCatalogPrefs.dynasty);
  const [selectedGenre, setSelectedGenre] = useState<GenreCategory>(() => initialCatalogPrefs.genre);
  const [selectedMastery, setSelectedMastery] = useState<MasteryFilter>(() => initialCatalogPrefs.mastery);
  const [catalogLayout, setCatalogLayout] = useState<"volumes" | "grid">(() => initialCatalogPrefs.layout);
  const { cards: cardStatesMap, dailyRecords: dailyRecordsMap, bottlenecks: bottlenecksMap } = useStudyStore();
  const [readingArticle, setReadingArticle] = useState<Article | null>(null);
  const [understandingArticle, setUnderstandingArticle] = useState<Article | null>(null);
  const loadRequestIdRef = useRef(0);

  useRegisterModalOpen(Boolean(readingArticle));

  const closeReadingModal = () => {
    loadRequestIdRef.current += 1;
    setReadingArticle(null);
  };

  useEffect(() => {
    return () => {
      loadRequestIdRef.current += 1;
    };
  }, []);

  useEffect(() => {
    if (!readingArticle || understandingArticle) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeReadingModal();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [readingArticle, understandingArticle]);

  const { lastSession, clearSession } = useLastSession();

  // If resumed into catalog with an openReader target, open reading modal
  useEffect(() => {
    if (resumeExtra?.openReader && initialArticleId) {
      let cancelled = false;
      const reqId = ++loadRequestIdRef.current;
      loadArticleById(initialArticleId).then(art => {
        if (!cancelled && loadRequestIdRef.current === reqId && art) {
          setReadingArticle(art);
        }
      });
      return () => {
        cancelled = true;
      };
    }
  }, [resumeExtra, initialArticleId]);

  const handleResume = (session: LastSessionState) => {
    if (session.view === "catalog" && session.articleId) {
      const reqId = ++loadRequestIdRef.current;
      loadArticleById(session.articleId).then(art => {
        if (loadRequestIdRef.current === reqId && art) {
          setReadingArticle(art);
        }
      });
      return;
    }
    if (onResumeSession) {
      onResumeSession(session);
    } else if (session.articleId) {
      onOpenArticleInView(session.articleId, session.view);
    }
  };

  const handleOpenReadingModal = (meta: ArticleMeta) => {
    const reqId = ++loadRequestIdRef.current;
    loadArticleById(meta.id).then(art => {
      if (loadRequestIdRef.current === reqId && art) {
        setReadingArticle(art);
      }
    });
    saveLastSession({
      view: "catalog",
      articleId: meta.id,
      articleTitle: meta.title,
      articleAuthor: meta.author,
      articleDynasty: meta.dynasty,
      modeName: "诗文典库",
      progressText: "全文研览",
      progressPercent: 100,
      updatedAt: Date.now(),
      extra: {
        openReader: true
      }
    });
  };

  // Performance chunking: render 24 initially, load more on demand
  const [visibleCount, setVisibleCount] = useState<number>(24);

  // 0ms memory-derived progress & bottleneck index per article
  const articleProgressMap = useMemo(() => {
    const now = Date.now();
    const map = new Map<string, ArticleProgressSummary>();
    for (const art of ARTICLE_INDEX) {
      const stats = computeDeckStats(art.id, art.title, [art], cardStatesMap, now);
      const learnedCount = stats.totalCards - stats.newCount;
      const masteryPct = stats.totalCards > 0 ? Math.round((stats.matureCount / stats.totalCards) * 100) : 0;
      const status: ArticleProgressSummary["status"] =
        learnedCount === 0
          ? "UNLEARNED"
          : stats.totalCards > 0 && masteryPct >= 80
            ? "MASTERED"
            : "LEARNING";
      const bottleneckCount = bottlenecksMap.get(art.id)?.length ?? 0;
      map.set(art.id, {
        totalCards: stats.totalCards,
        learnedCount,
        matureCount: stats.matureCount,
        masteryPct,
        status,
        bottleneckCount
      });
    }
    return map;
  }, [cardStatesMap, bottlenecksMap]);

  const totalLearnedArticles = useMemo(() => {
    let count = 0;
    for (const p of articleProgressMap.values()) {
      if (p.learnedCount > 0) count++;
    }
    return count;
  }, [articleProgressMap]);

  const totalReviewCount = useMemo(() => {
    let sum = 0;
    for (const r of dailyRecordsMap.values()) {
      sum += r.count;
    }
    return sum;
  }, [dailyRecordsMap]);

  const filteredArticles = useMemo(() => {
    const base = filterArticlesMulti(ARTICLE_INDEX, {
      scopeId: selectedCurriculum,
      dynastyEra: selectedDynasty,
      genreCategory: selectedGenre,
      searchQuery
    });
    if (selectedMastery === "ALL") {
      return base;
    }
    return base.filter(art => {
      const prog = articleProgressMap.get(art.id);
      if (!prog) return false;
      if (selectedMastery === "BOTTLENECK") return prog.bottleneckCount > 0;
      return prog.status === selectedMastery;
    });
  }, [selectedCurriculum, selectedDynasty, selectedGenre, searchQuery, selectedMastery, articleProgressMap]);

  // Sliced articles for zero-lag rendering
  const displayedArticles = useMemo(() => {
    return filteredArticles.slice(0, visibleCount);
  }, [filteredArticles, visibleCount]);

  // Group filtered articles by Volume Deck
  const articlesByVolume = useMemo(() => {
    const map = new Map<string, { volume: VolumeDeck; articles: ArticleMeta[] }>();
    for (const vol of VOLUME_DECKS) {
      map.set(vol.id, { volume: vol, articles: [] });
    }

    for (const art of filteredArticles) {
      const vol = VOLUME_DECKS.find(v => v.moduleIds.includes(art.moduleId));
      if (vol && map.has(vol.id)) {
        map.get(vol.id)!.articles.push(art);
      }
    }

    return Array.from(map.values()).filter(group => group.articles.length > 0);
  }, [filteredArticles]);

  const gaokaoCount = useMemo(
    () => ARTICLE_INDEX.filter(a => a.isGaoKao72).length,
    []
  );

  const quickCurricula = useMemo(
    () => [
      { id: "ALL", label: `全部 (${ARTICLE_INDEX.length})` },
      { id: "GAOKAO72", label: `★ 高考必背 (${gaokaoCount})` },
      { id: "VOL_BX1", label: "必修上 (19)" },
      { id: "VOL_BX2", label: "必修下 (17)" },
      { id: "VOL_XB1", label: "选必上 (10)" },
      { id: "VOL_XB2", label: "选必中 (8)" },
      { id: "VOL_XB3", label: "选必下 (17)" },
      { id: "VOL_XX", label: "选修欣赏 (29)" }
    ],
    [gaokaoCount]
  );

  const isCustomGlobalScope = !quickCurricula.some(c => c.id === selectedCurriculum);

  const customScopeLabel = useMemo(() => {
    if (!isCustomGlobalScope) return "";
    for (const tier of getCurricularTiers()) {
      const match = tier.options.find(opt => opt.id === selectedCurriculum);
      if (match) return match.name;
    }
    return selectedCurriculum;
  }, [isCustomGlobalScope, selectedCurriculum]);

  const handleResetFilters = () => {
    setSelectedCurriculum("ALL");
    appCtx?.setSelectedScope("ALL");
    setSelectedDynasty("ALL");
    setSelectedGenre("ALL");
    setSelectedMastery("ALL");
    setSearchQuery("");
    setVisibleCount(24);
    saveCatalogFilterPrefs({
      dynasty: "ALL",
      genre: "ALL",
      mastery: "ALL"
    });
  };

  const hasActiveFilters =
    selectedCurriculum !== "ALL" ||
    selectedDynasty !== "ALL" ||
    selectedGenre !== "ALL" ||
    selectedMastery !== "ALL" ||
    searchQuery.trim().length > 0;

  return (
    <div className="max-w-6xl mx-auto px-4 py-5 pb-24">
      {/* Pick Up Where You Left Off Quick Banner */}
      {lastSession && (
        <div className="mb-4">
          <PickUpCard
            variant="banner"
            session={lastSession}
            onResume={handleResume}
            onDismiss={clearSession}
          />
        </div>
      )}

      {/* Search & Multi-dimensional Filter Bar */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 mb-5 shadow-xs space-y-4 transition-colors">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <span>高中课标古诗文典库</span>
              <span className="text-xs font-mono font-medium px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                收录 100 篇
              </span>
            </h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              按选册排架体系化检索，支持一键转入 Anki 闪卡背诵、长篇滚雪球与渐进遮挡
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="搜索标题、作者、名句..."
              value={searchQuery}
              onChange={e => {
                setSearchQuery(e.target.value);
                setVisibleCount(24);
              }}
              className="w-full pl-8 pr-8 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:border-zinc-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setVisibleCount(24);
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-200/70 dark:hover:bg-zinc-700/70 transition-colors"
                aria-label="清空搜索"
                title="清空搜索"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 1. Curricular Tier Segmented Bar with Exact 6 Volumes */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs">
          <span className="text-[11px] text-zinc-400 w-12 shrink-0">选册：</span>
          {quickCurricula.map(c => (
            <button
              key={c.id}
              onClick={() => {
                setSelectedCurriculum(c.id);
                appCtx?.setSelectedScope(c.id);
                setVisibleCount(24);
              }}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                selectedCurriculum === c.id
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold"
                  : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              {c.label}
            </button>
          ))}
          {isCustomGlobalScope && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-300 text-[11px] font-medium">
              <span>当前全局范围：{customScopeLabel}</span>
              <button
                type="button"
                onClick={() => {
                  setSelectedCurriculum("ALL");
                  appCtx?.setSelectedScope("ALL");
                  setVisibleCount(24);
                }}
                className="underline underline-offset-2 hover:text-amber-950 dark:hover:text-amber-100"
              >
                切回全部
              </button>
            </span>
          )}
        </div>

        {/* 2. Dynasty Era Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-[11px] text-zinc-400 w-12 shrink-0">朝代：</span>
          {DYNASTY_GROUPS.map(d => (
            <button
              key={d.id}
              onClick={() => {
                setSelectedDynasty(d.id);
                saveCatalogFilterPrefs({ dynasty: d.id });
                setVisibleCount(24);
              }}
              className={`px-2 py-0.5 rounded-md transition-colors text-xs ${
                selectedDynasty === d.id
                  ? "bg-zinc-800 text-white dark:bg-zinc-200 dark:text-zinc-900 font-medium"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        {/* 3. Genre Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-[11px] text-zinc-400 w-12 shrink-0">体裁：</span>
          {GENRE_GROUPS.map(g => (
            <button
              key={g.id}
              onClick={() => {
                setSelectedGenre(g.id);
                saveCatalogFilterPrefs({ genre: g.id });
                setVisibleCount(24);
              }}
              className={`px-2 py-0.5 rounded-md transition-colors text-xs ${
                selectedGenre === g.id
                  ? "bg-zinc-800 text-white dark:bg-zinc-200 dark:text-zinc-900 font-medium"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        {/* 4. Memory-Derived Mastery & Bottleneck Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-[11px] text-zinc-400 w-12 shrink-0">状态：</span>
          {([
            { id: "ALL", label: "全部状态" },
            { id: "UNLEARNED", label: "未背诵" },
            { id: "LEARNING", label: "研习中" },
            { id: "MASTERED", label: "已熟记" },
            { id: "BOTTLENECK", label: "含卡壳标记" }
          ] as const).map(m => (
            <button
              key={m.id}
              onClick={() => {
                setSelectedMastery(m.id);
                saveCatalogFilterPrefs({ mastery: m.id });
                setVisibleCount(24);
              }}
              className={`px-2 py-0.5 rounded-md transition-colors text-xs ${
                selectedMastery === m.id
                  ? "bg-zinc-800 text-white dark:bg-zinc-200 dark:text-zinc-900 font-medium"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
              }`}
            >
              {m.label}
            </button>
          ))}

          {hasActiveFilters && (
            <button
              onClick={handleResetFilters}
              className="ml-auto text-[11px] text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300 underline underline-offset-2"
            >
              重置所有筛选
            </button>
          )}
        </div>
      </div>

      {/* Results Count Bar & Layout Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400 mb-4 px-1">
        <span>
          已筛选找到 <strong>{filteredArticles.length}</strong> 篇诗文
          {totalLearnedArticles > 0 && (
            <span className="ml-2 text-[11px] text-zinc-400">
              · 已研习 {totalLearnedArticles} 篇{totalReviewCount > 0 ? `（累计 ${totalReviewCount} 次）` : ""}
            </span>
          )}
        </span>

        {/* Layout Mode Switcher */}
        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200/80 dark:border-zinc-800 text-xs">
          <button
            type="button"
            onClick={() => {
              setCatalogLayout("volumes");
              saveCatalogFilterPrefs({ layout: "volumes" });
            }}
            className={`flex items-center gap-1 px-2 py-1 rounded-md transition-colors whitespace-nowrap ${
              catalogLayout === "volumes"
                ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-2xs font-medium"
                : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
            }`}
          >
            <ListTree className="w-3.5 h-3.5" />
            <span>按选册排架</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setCatalogLayout("grid");
              saveCatalogFilterPrefs({ layout: "grid" });
            }}
            className={`flex items-center gap-1 px-2 py-1 rounded-md transition-colors whitespace-nowrap ${
              catalogLayout === "grid"
                ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-2xs font-medium"
                : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>平铺网格</span>
          </button>
        </div>
      </div>

      {/* Empty State */}
      {filteredArticles.length === 0 && (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-12 text-center space-y-3">
          <BookOpen className="w-8 h-8 mx-auto text-zinc-300 dark:text-zinc-600" />
          <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
            未找到符合条件的诗文篇目
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-4 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            重置所有筛选
          </button>
        </div>
      )}

      {/* Mode A: 按选册排架 (Volume Grouped Sections) */}
      {filteredArticles.length > 0 && catalogLayout === "volumes" && (
        <div className="space-y-6">
          {articlesByVolume.map(({ volume, articles }) => (
            <div
              key={volume.id}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-xs transition-colors"
            >
              {/* Volume Header Banner */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-2.5">
                  <span className="px-2 py-0.5 rounded-md bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-[11px] font-mono font-semibold">
                    {volume.badge}
                  </span>
                  <div>
                    <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                      <span>{volume.name}</span>
                      <span className="text-xs font-mono font-normal text-zinc-400">
                        ({articles.length} 篇)
                      </span>
                    </h2>
                    <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5">
                      {volume.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() =>
                    onOpenArticleInView(articles[0]?.id || "art_bx1_12", "flipcard", {
                      queueMode: "deck",
                      deckId: volume.id,
                      autoStart: true
                    })
                  }
                  className="px-3 py-1.5 rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50 dark:bg-sky-950/20 text-sky-700 dark:text-sky-300 text-xs font-medium flex items-center gap-1.5 hover:bg-sky-100 dark:hover:bg-sky-900/40 transition-colors shadow-2xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-sky-500" />
                  <span>背诵本册 Anki 闪卡</span>
                </button>
              </div>

              {/* Volume's Articles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {articles.map(article => {
                  const prog = articleProgressMap.get(article.id);
                  return (
                  <div
                    key={article.id}
                    className="p-3.5 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-800/30 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 text-[11px] text-zinc-400 mb-1">
                        <span>{article.dynasty} · {article.author}</span>
                        <div className="flex items-center gap-1">
                          <span className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-mono text-[10px]">
                            {article.genre}
                          </span>
                          {article.isGaoKao72 && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 font-mono text-[10px] font-semibold">
                              高考72
                            </span>
                          )}
                          {prog && prog.bottleneckCount > 0 && (
                            <span className="px-1.5 py-0.5 rounded bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 font-mono text-[10px] font-medium">
                              卡壳 {prog.bottleneckCount}
                            </span>
                          )}
                          {prog && prog.learnedCount > 0 && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-100/80 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 font-mono text-[10px]">
                              熟记 {prog.masteryPct}%
                            </span>
                          )}
                        </div>
                      </div>

                      <h3 className="text-sm font-classical font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5">
                        《{article.title}》
                      </h3>

                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-3">
                        {article.book} · {article.paragraphCount} 段 · {article.charCount} 字
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 pt-2 border-t border-zinc-200/60 dark:border-zinc-800/60 text-xs">
                      <button
                        onClick={() =>
                          onOpenArticleInView(article.id, "flipcard", {
                            queueMode: "article",
                            autoStart: true
                          })
                        }
                        className="flex-1 py-1 px-2 rounded-lg bg-sky-600 text-white dark:bg-sky-500 dark:text-zinc-950 font-medium flex items-center justify-center gap-1 transition-colors hover:bg-sky-700 dark:hover:bg-sky-400"
                        title="Anki 翻转闪卡"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>闪卡</span>
                      </button>

                      <button
                        onClick={() => onOpenArticleInView(article.id, "snowball")}
                        className="py-1 px-2 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium flex items-center justify-center gap-1 transition-colors"
                        title="滚雪球串联"
                      >
                        <Layers className="w-3 h-3" />
                        <span>滚雪球</span>
                        {getRecommendedMode(article).mode === "snowball" && (
                          <span className="text-[9px] px-1 rounded bg-emerald-500 text-white leading-tight">荐</span>
                        )}
                      </button>

                      <button
                        onClick={() => onOpenArticleInView(article.id, "cloze")}
                        className="py-1 px-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex items-center gap-1"
                        title="渐进遮挡"
                      >
                        <span>遮挡</span>
                        {getRecommendedMode(article).mode === "cloze" && (
                          <span className="text-[9px] px-1 rounded bg-emerald-500 text-white leading-tight">荐</span>
                        )}
                      </button>

                      <button
                        onClick={() => handleOpenReadingModal(article)}
                        className="py-1 px-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                        title="全篇精读"
                      >
                        精读
                      </button>
                    </div>
                  </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Mode B: 平铺网格 (Chunk Rendered for 60fps) */}
      {filteredArticles.length > 0 && catalogLayout === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {displayedArticles.map(article => {
            const prog = articleProgressMap.get(article.id);
            return (
            <div
              key={article.id}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 shadow-2xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-1 text-[11px] text-zinc-400 mb-1">
                  <span>{article.dynasty} · {article.author}</span>
                  <div className="flex items-center gap-1">
                    <span className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-mono text-[10px]">
                      {article.genre}
                    </span>
                    {article.isGaoKao72 && (
                      <span className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 font-mono text-[10px] font-semibold">
                        高考72
                      </span>
                    )}
                    {prog && prog.bottleneckCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 font-mono text-[10px] font-medium">
                        卡壳 {prog.bottleneckCount}
                      </span>
                    )}
                    {prog && prog.learnedCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded bg-emerald-100/80 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 font-mono text-[10px]">
                        熟记 {prog.masteryPct}%
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-base font-classical font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                  《{article.title}》
                </h3>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-4 bg-zinc-50 dark:bg-zinc-800/40 px-2.5 py-2 rounded-lg border border-zinc-100 dark:border-zinc-800/60">
                  {article.book} · {article.paragraphCount} 段 · {article.charCount} 字
                </p>
              </div>

              <div className="flex items-center gap-1.5 pt-2.5 border-t border-zinc-100 dark:border-zinc-800/60 text-xs">
                <button
                  onClick={() =>
                    onOpenArticleInView(article.id, "flipcard", {
                      queueMode: "article",
                      autoStart: true
                    })
                  }
                  className="py-1.5 px-2 rounded-lg bg-sky-600 text-white dark:bg-sky-500 dark:text-zinc-950 font-medium flex items-center justify-center gap-1 transition-colors hover:bg-sky-700 dark:hover:bg-sky-400"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>闪卡</span>
                </button>

                <button
                  onClick={() => onOpenArticleInView(article.id, "snowball")}
                  className="flex-1 py-1.5 px-2 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium flex items-center justify-center gap-1 transition-colors"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>滚雪球</span>
                  {getRecommendedMode(article).mode === "snowball" && (
                    <span className="text-[9px] px-1 rounded bg-emerald-500 text-white leading-tight">荐</span>
                  )}
                </button>

                <button
                  onClick={() => onOpenArticleInView(article.id, "cloze")}
                  className="py-1.5 px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 flex items-center gap-1 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>遮挡</span>
                  {getRecommendedMode(article).mode === "cloze" && (
                    <span className="text-[9px] px-1 rounded bg-emerald-500 text-white leading-tight">荐</span>
                  )}
                </button>

                <button
                  onClick={() => handleOpenReadingModal(article)}
                  className="py-1.5 px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 flex items-center gap-1 transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>精读</span>
                </button>
              </div>
            </div>
            );
          })}
        </div>
      )}

      {/* Load More Button for Chunk Rendering */}
      {catalogLayout === "grid" && visibleCount < filteredArticles.length && (
        <div className="text-center pt-6">
          <button
            onClick={() => setVisibleCount(prev => prev + 24)}
            className="px-5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors shadow-2xs"
          >
            加载更多篇目（剩余 {filteredArticles.length - visibleCount} 篇）
          </button>
        </div>
      )}

      {/* Minimal Reader Modal */}
      {readingArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 dark:bg-black/75 backdrop-blur-xs animate-in fade-in duration-150"
          onClick={closeReadingModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`精读《${readingArticle.title}》`}
            className="relative z-10 isolate bg-white dark:bg-zinc-900 opacity-100 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-7 max-w-2xl w-full max-h-[85vh] flex flex-col shadow-xl overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
              <div>
                <h2 className="text-xl font-classical font-semibold text-zinc-900 dark:text-zinc-100">
                  《{readingArticle.title}》
                </h2>
                <div className="text-xs text-zinc-400 mt-0.5">
                  〔{readingArticle.dynasty}〕{readingArticle.author} · {readingArticle.genre}
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">
                  {readingArticle.isGaoKao72
                    ? `课标必背 · ${readingArticle.recitationScope === "FULL_TEXT" ? "全文" : readingArticle.recitationScope}`
                    : "非课标必背篇目"}
                </div>
              </div>
              <button
                onClick={closeReadingModal}
                className="p-1 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                aria-label="关闭"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-5 space-y-4 pr-1">
              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-100 dark:border-zinc-800/60">
                {isVerseGenre(readingArticle.genre) ? (
                  <div className="space-y-4 text-center">
                    {formatVerseParagraphs(readingArticle.fullContent).map((stanzaLines, sIdx) => (
                      <div key={sIdx} className="space-y-1">
                        {stanzaLines.map((line, lIdx) => (
                          <p
                            key={lIdx}
                            className="text-base font-classical text-zinc-800 dark:text-zinc-200 leading-loose tracking-wide"
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-base font-classical text-zinc-800 dark:text-zinc-200 leading-loose whitespace-pre-line text-justify">
                    {readingArticle.fullContent}
                  </p>
                )}
              </div>

              {(() => {
                const displayTranslation = XB2_GUIDE_MAP[readingArticle.id]?.fullTranslation ?? readingArticle.translation;
                if (!displayTranslation) return null;
                return (
                  <div className="p-4 rounded-xl bg-zinc-50/50 dark:bg-zinc-800/20 border border-zinc-100 dark:border-zinc-800/40 text-xs text-zinc-600 dark:text-zinc-400 space-y-1">
                    <div className="font-semibold text-zinc-700 dark:text-zinc-300 font-sans">
                      {XB2_GUIDE_MAP[readingArticle.id]?.fullTranslation ? "【白话译文 · 已补全】" : "【白话译文】"}
                    </div>
                    <p className="leading-relaxed font-classical">{displayTranslation}</p>
                  </div>
                );
              })()}

              <ArticleExamGuideSection
                articleId={readingArticle.id}
                onNavigateAway={closeReadingModal}
              />
            </div>

            <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-end gap-2">
              <button
                onClick={() => setUnderstandingArticle(readingArticle)}
                className="py-1.5 px-3 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 flex items-center gap-1 transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>理解串讲</span>
              </button>
              <button
                onClick={() => {
                  const id = readingArticle.id;
                  closeReadingModal();
                  onOpenArticleInView(id, "flipcard", {
                    queueMode: "article",
                    autoStart: true
                  });
                }}
                className="py-1.5 px-3 rounded-lg bg-sky-600 text-white text-xs font-semibold flex items-center gap-1 hover:bg-sky-700 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>背诵闪卡</span>
              </button>

              <button
                onClick={() => {
                  const id = readingArticle.id;
                  closeReadingModal();
                  onOpenArticleInView(id, "snowball");
                }}
                className="py-1.5 px-3 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-xs font-semibold flex items-center gap-1"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>进入滚雪球</span>
              </button>
            </div>
          </div>
        </div>
      )}
      {/* 理解大意卡片 */}
      {understandingArticle && (
        <UnderstandingCard
          article={understandingArticle}
          onClose={() => setUnderstandingArticle(null)}
        />
      )}
    </div>
  );
};
