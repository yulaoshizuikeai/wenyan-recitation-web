/**
 * ArticlePickerModal — 统一选篇弹窗
 *
 * 从 SnowballView 和 ClozeView 中抽提的通用「多维筛选 + 搜索 + 持久化偏好 + 键盘导航」选篇弹窗。
 * 两个视图共享同一份 UI 与交互逻辑。
 *
 * @example
 * ```tsx
 * <ArticlePickerModal
 *   isOpen={showPicker}
 *   onClose={() => setShowPicker(false)}
 *   articles={ALL_ARTICLES}
 *   activeArticleId={selectedId}
 *   onSelectArticle={(id) => { setSelectedId(id); setShowPicker(false); }}
 *   selectedScope={selectedScope}
 *   title="选择滚雪球篇目"
 * />
 * ```
 */

import React, { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { Search, X, Clock, RotateCcw, Globe, Filter } from "lucide-react";
import {
  DYNASTY_GROUPS,
  GENRE_GROUPS,
  filterArticlesByScope,
  filterArticlesMulti,
  getScopeLabel,
  type DynastyEra,
  type GenreCategory,
} from "../data/articleTaxonomy";
import {
  ARTICLE_INDEX_MAP,
  MODULE_MAP,
  type ArticleMeta,
} from "../data/curriculumIndex";
import type { Article } from "../data/curriculumTypes";
import { computeDeckStats } from "../data/ankiDecks";
import { useStudyStore } from "../storage/studyStore";
import {
  getArticlePickerPrefs,
  saveArticlePickerPrefs,
  recordRecentArticleId,
} from "../storage/pickerPreferences";
import { useRegisterModalOpen } from "../state/StudyAppContext";
import { useModalFocusTrap } from "../hooks/useModalFocusTrap";

// ─── Props ──────────────────────────────────────────────────────────────────────

export interface ArticlePickerModalProps {
  /** 是否展示弹窗 */
  isOpen: boolean;
  /** 关闭弹窗回调 */
  onClose: () => void;
  /** 可选篇目列表（建议传入全量列表配合 selectedScope） */
  articles: (ArticleMeta | Article)[];
  /** 当前选中的篇目 ID */
  activeArticleId?: string;
  /** 选择篇目后的回调 */
  onSelectArticle: (articleId: string) => void;
  /** 可选教材范围 ID；传入时默认按范围收敛列表，并允许弹窗内一键查看全库 */
  selectedScope?: string;
  /** 弹窗标题（如"选择滚雪球篇目"） */
  title?: string;
  /** 弹窗副标题 */
  subtitle?: string;
}

interface ArticleCardStats {
  learnedCount: number;
  masteryPct: number;
  bottleneckCount: number;
}

// ─── Component ──────────────────────────────────────────────────────────────────

export const ArticlePickerModal: React.FC<ArticlePickerModalProps> = ({
  isOpen,
  onClose,
  articles,
  activeArticleId,
  onSelectArticle,
  selectedScope,
  title = "选择篇目",
  subtitle = "按朝代、体裁或关键字快速定位",
}) => {
  const initialPrefs = useMemo(() => getArticlePickerPrefs(), []);

  const [searchQuery, setSearchQuery] = useState("");
  const [goldenMatcherReady, setGoldenMatcherReady] = useState(false);
  const [dynastyFilter, setDynastyFilter] = useState<DynastyEra>(initialPrefs.dynasty);
  const [genreFilter, setGenreFilter] = useState<GenreCategory>(initialPrefs.genre);
  const [onlyGaoKao72, setOnlyGaoKao72] = useState<boolean>(initialPrefs.onlyGaoKao72);
  const [ignoreGlobalScope, setIgnoreGlobalScope] = useState<boolean>(initialPrefs.ignoreGlobalScope);
  const [recentArticleIds, setRecentArticleIds] = useState<string[]>(initialPrefs.recentArticleIds);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const keyboardNavRef = useRef(false);

  const { cards, bottlenecks } = useStudyStore();

  useRegisterModalOpen(isOpen);
  useModalFocusTrap({
    isOpen,
    containerRef: dialogRef,
    initialFocusRef: searchInputRef,
  });

  // 持久化筛选项辅助函数
  const persistPrefs = useCallback(
    (patch: Partial<{
      dynasty: DynastyEra;
      genre: GenreCategory;
      onlyGaoKao72: boolean;
      ignoreGlobalScope: boolean;
      recentArticleIds: string[];
    }>) => {
      saveArticlePickerPrefs({
        dynasty: patch.dynasty ?? dynastyFilter,
        genre: patch.genre ?? genreFilter,
        onlyGaoKao72: patch.onlyGaoKao72 ?? onlyGaoKao72,
        ignoreGlobalScope: patch.ignoreGlobalScope ?? ignoreGlobalScope,
        recentArticleIds: patch.recentArticleIds ?? recentArticleIds,
      });
    },
    [dynastyFilter, genreFilter, onlyGaoKao72, ignoreGlobalScope, recentArticleIds]
  );

  const handleDynastyChange = useCallback(
    (next: DynastyEra) => {
      setDynastyFilter(next);
      persistPrefs({ dynasty: next });
    },
    [persistPrefs]
  );

  const handleGenreChange = useCallback(
    (next: GenreCategory) => {
      setGenreFilter(next);
      persistPrefs({ genre: next });
    },
    [persistPrefs]
  );

  const handleToggleGaoKao72 = useCallback(() => {
    const next = !onlyGaoKao72;
    setOnlyGaoKao72(next);
    persistPrefs({ onlyGaoKao72: next });
  }, [onlyGaoKao72, persistPrefs]);

  const handleToggleIgnoreGlobalScope = useCallback(() => {
    const next = !ignoreGlobalScope;
    setIgnoreGlobalScope(next);
    persistPrefs({ ignoreGlobalScope: next });
  }, [ignoreGlobalScope, persistPrefs]);

  const handleResetFilters = useCallback(() => {
    setSearchQuery("");
    setDynastyFilter("ALL");
    setGenreFilter("ALL");
    setOnlyGaoKao72(false);
    persistPrefs({
      dynasty: "ALL",
      genre: "ALL",
      onlyGaoKao72: false,
    });
  }, [persistPrefs]);

  const handleSelectArticle = useCallback(
    (articleId: string) => {
      recordRecentArticleId(articleId);
      setRecentArticleIds(prev => [articleId, ...prev.filter(id => id !== articleId)].slice(0, 8));
      onSelectArticle(articleId);
    },
    [onSelectArticle]
  );

  // 扩展搜索文本映射：支持书名简称/全称、体裁、"高考72"/"72" 关键词
  const searchableTextMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const a of articles) {
      const mod = MODULE_MAP[a.moduleId];
      const bookName = "book" in a && typeof a.book === "string" ? a.book : "";
      const parts = [
        mod?.shortName ?? "",
        mod?.name ?? "",
        bookName,
        a.genre ?? "",
        a.isGaoKao72 ? "高考72 高考必背72 高考必背 72" : "",
      ].filter(Boolean);
      map.set(a.id, parts.join(" "));
    }
    return map;
  }, [articles]);

  const hasGlobalScope = Boolean(selectedScope && selectedScope !== "ALL");
  const effectiveScopeId = hasGlobalScope && !ignoreGlobalScope ? selectedScope : "ALL";

  const scopeArticlesCount = useMemo(() => {
    if (!hasGlobalScope) return articles.length;
    return filterArticlesByScope(articles, selectedScope!).length;
  }, [articles, hasGlobalScope, selectedScope]);

  // 仅应用“高考必背72”后的基础集合
  const gaoKaoFilteredPool = useMemo(() => {
    return onlyGaoKao72 ? articles.filter(a => a.isGaoKao72) : articles;
  }, [articles, onlyGaoKao72]);

  // 朝代维度外的已过滤列表（用于实时计算各朝代篇数）
  const preDynastyArticles = useMemo(() => {
    void goldenMatcherReady;
    return filterArticlesMulti(gaoKaoFilteredPool, {
      scopeId: effectiveScopeId,
      dynastyEra: "ALL",
      genreCategory: genreFilter,
      searchQuery,
      searchableTextMap,
    });
  }, [gaoKaoFilteredPool, effectiveScopeId, genreFilter, searchQuery, searchableTextMap, goldenMatcherReady]);

  // 各朝代实时篇数
  const dynastyCounts = useMemo(() => {
    const counts = new Map<DynastyEra, number>();
    counts.set("ALL", preDynastyArticles.length);
    for (const group of DYNASTY_GROUPS) {
      if (group.id === "ALL") continue;
      const count = preDynastyArticles.filter(a => group.subDynasties.includes(a.dynasty)).length;
      counts.set(group.id, count);
    }
    return counts;
  }, [preDynastyArticles]);

  // 最终过滤列表（叠加朝代筛选）
  const filteredArticles = useMemo(() => {
    void goldenMatcherReady;
    return filterArticlesMulti(gaoKaoFilteredPool, {
      scopeId: effectiveScopeId,
      dynastyEra: dynastyFilter,
      genreCategory: genreFilter,
      searchQuery,
      searchableTextMap,
    });
  }, [gaoKaoFilteredPool, effectiveScopeId, dynastyFilter, genreFilter, searchQuery, searchableTextMap, goldenMatcherReady]);

  // 最近学习快捷胶囊（仅 searchQuery 为空且命中当前可见篇目，最多 4 篇）
  const recentVisibleArticles = useMemo(() => {
    if (searchQuery.trim()) return [];
    if (recentArticleIds.length === 0) return [];
    const visibleMap = new Map(filteredArticles.map(a => [a.id, a]));
    const hits: (ArticleMeta | Article)[] = [];
    for (const id of recentArticleIds) {
      const match = visibleMap.get(id);
      if (match) {
        hits.push(match);
        if (hits.length >= 4) break;
      }
    }
    return hits;
  }, [searchQuery, recentArticleIds, filteredArticles]);

  // 每篇学习进度与卡壳统计（仅弹窗打开时计算）
  const articleStatsMap = useMemo(() => {
    const map = new Map<string, ArticleCardStats>();
    if (!isOpen) return map;
    const now = Date.now();
    for (const article of articles) {
      const meta = ARTICLE_INDEX_MAP[article.id];
      let learnedCount = 0;
      let masteryPct = 0;
      if (meta) {
        const stats = computeDeckStats(meta.id, meta.title, [meta], cards, now);
        learnedCount = stats.totalCards - stats.newCount;
        masteryPct = stats.totalCards > 0 ? Math.round((stats.matureCount / stats.totalCards) * 100) : 0;
      }
      const bottleneckCount = bottlenecks.get(article.id)?.length ?? 0;
      map.set(article.id, { learnedCount, masteryPct, bottleneckCount });
    }
    return map;
  }, [isOpen, articles, cards, bottlenecks]);

  const hasActiveFilters =
    dynastyFilter !== "ALL" ||
    genreFilter !== "ALL" ||
    onlyGaoKao72 ||
    searchQuery.trim().length > 0;

  // 打开弹窗时：同步最新持久化偏好（不重置筛选条件），清空搜索词，聚焦搜索框，并滚动到当前篇目
  useEffect(() => {
    if (!isOpen) return;
    const latestPrefs = getArticlePickerPrefs();
    setDynastyFilter(latestPrefs.dynasty);
    setGenreFilter(latestPrefs.genre);
    setOnlyGaoKao72(latestPrefs.onlyGaoKao72);
    setIgnoreGlobalScope(latestPrefs.ignoreGlobalScope);
    setRecentArticleIds(latestPrefs.recentArticleIds);
    setSearchQuery("");
    keyboardNavRef.current = false;

    const rafId = requestAnimationFrame(() => {
      if (activeArticleId) {
        const activeEl = itemRefs.current.get(activeArticleId);
        activeEl?.scrollIntoView({ block: "center" });
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [isOpen, activeArticleId]);

  // 弹窗打开时按需异步加载名句索引，避免主包静态引入全量金句库
  useEffect(() => {
    if (!isOpen || goldenMatcherReady) return;
    let cancelled = false;
    void import("../data/goldenVerseMatcher").then(() => {
      if (!cancelled) setGoldenMatcherReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen, goldenMatcherReady]);

  // 过滤结果变化时同步高亮索引（打开且未搜索时优先定位到当前篇目，否则定位到首项）
  useEffect(() => {
    if (!isOpen) return;
    if (filteredArticles.length === 0) {
      setHighlightedIndex(-1);
      return;
    }
    if (!searchQuery.trim() && activeArticleId) {
      const idx = filteredArticles.findIndex(a => a.id === activeArticleId);
      if (idx >= 0) {
        setHighlightedIndex(idx);
        return;
      }
    }
    setHighlightedIndex(0);
  }, [isOpen, filteredArticles, activeArticleId, searchQuery]);

  // 键盘导航导致高亮项变化时自动滚动到可见区域
  useEffect(() => {
    if (!isOpen || !keyboardNavRef.current) return;
    keyboardNavRef.current = false;
    const target = filteredArticles[highlightedIndex];
    if (!target) return;
    itemRefs.current.get(target.id)?.scrollIntoView({ block: "nearest" });
  }, [isOpen, highlightedIndex, filteredArticles]);

  // 键盘导航（ArrowDown / ArrowUp / Enter / Escape）与 IME 组合输入防护
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229) return;

      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (filteredArticles.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        keyboardNavRef.current = true;
        setHighlightedIndex(prev => (prev < 0 ? 0 : (prev + 1) % filteredArticles.length));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        keyboardNavRef.current = true;
        setHighlightedIndex(prev =>
          prev <= 0 ? filteredArticles.length - 1 : prev - 1
        );
      } else if (e.key === "Enter") {
        const activeEl = document.activeElement;
        if (activeEl instanceof HTMLButtonElement && !activeEl.dataset.articleItem) {
          return;
        }
        const target = filteredArticles[highlightedIndex];
        if (target) {
          e.preventDefault();
          handleSelectArticle(target.id);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, filteredArticles, highlightedIndex, handleSelectArticle]);

  if (!isOpen) return null;

  const scopeLabel = hasGlobalScope ? getScopeLabel(selectedScope!) : "";

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 dark:bg-black/70 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl max-w-xl w-full max-h-[85vh] flex flex-col shadow-xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">{title}</h3>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 -mr-1 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            aria-label="关闭"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="px-5 pt-3 pb-2.5 border-b border-zinc-100 dark:border-zinc-800/50 space-y-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="搜索篇名、作者、朝代、册别、金句或“高考72”..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-8 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:border-zinc-400 dark:focus:border-zinc-600"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  searchInputRef.current?.focus();
                }}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 rounded text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
                aria-label="清空搜索"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Global Scope Banner */}
          {hasGlobalScope && (
            <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-700/60 text-[11px]">
              <div className="flex items-center gap-1.5 min-w-0 text-zinc-600 dark:text-zinc-300">
                {ignoreGlobalScope ? (
                  <Globe className="w-3.5 h-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
                ) : (
                  <Filter className="w-3.5 h-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
                )}
                <span className="truncate">
                  {ignoreGlobalScope ? (
                    <>
                      当前查看全库（{articles.length} 篇）· 原范围：{scopeLabel}（{scopeArticlesCount} 篇）
                    </>
                  ) : (
                    <>
                      当前范围：<span className="font-medium text-zinc-800 dark:text-zinc-100">{scopeLabel}</span>（{scopeArticlesCount} 篇）
                    </>
                  )}
                </span>
              </div>
              <button
                type="button"
                onClick={handleToggleIgnoreGlobalScope}
                className="shrink-0 px-2 py-0.5 rounded-md font-medium text-zinc-700 dark:text-zinc-200 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 transition-colors"
              >
                {ignoreGlobalScope ? "仅看当前范围" : "查看全库"}
              </button>
            </div>
          )}
        </div>

        {/* Dynasty Filter Chips */}
        <div className="px-5 py-2.5 flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-b border-zinc-100 dark:border-zinc-800/50 text-[11px]">
          {DYNASTY_GROUPS.map(d => {
            const count = dynastyCounts.get(d.id) ?? 0;
            const isSelected = dynastyFilter === d.id;
            const isDisabled = d.id !== "ALL" && count === 0;
            return (
              <button
                key={d.id}
                type="button"
                disabled={isDisabled}
                onClick={() => handleDynastyChange(d.id)}
                className={`px-2.5 py-1 rounded-md whitespace-nowrap transition-colors flex items-center gap-1 ${
                  isSelected
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold"
                    : isDisabled
                      ? "text-zinc-300 dark:text-zinc-600 cursor-not-allowed"
                      : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <span>{d.label}</span>
                <span className="text-[10px] opacity-70 tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Compact Genre + GaoKao72 + Reset Row */}
        <div className="px-5 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800/50 text-[11px]">
          <div className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden min-w-0 w-full sm:w-auto">
            {GENRE_GROUPS.map(g => {
              const isSelected = genreFilter === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => handleGenreChange(g.id)}
                  className={`px-2 py-1 sm:py-0.5 rounded-md whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? "bg-zinc-800 text-white dark:bg-zinc-200 dark:text-zinc-900 font-medium"
                      : "text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-end gap-1.5 shrink-0">
            <button
              type="button"
              role="switch"
              aria-checked={onlyGaoKao72}
              onClick={handleToggleGaoKao72}
              className={`px-2.5 py-1 sm:px-2 sm:py-0.5 rounded-md border whitespace-nowrap transition-colors ${
                onlyGaoKao72
                  ? "bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300 font-medium"
                  : "border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              仅看高考必背
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-2 py-1 sm:px-1.5 sm:py-0.5 rounded-md text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex items-center gap-0.5 whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3" />
                <span>重置</span>
              </button>
            )}
          </div>
        </div>

        {/* Article List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
          {/* Recently Studied Quick Pills */}
          {recentVisibleArticles.length > 0 && (
            <div className="px-1 pb-1.5 mb-1 border-b border-zinc-100 dark:border-zinc-800/60 flex items-center gap-1.5 flex-wrap">
              <span className="inline-flex items-center gap-1 text-[10px] text-zinc-400 dark:text-zinc-500 shrink-0">
                <Clock className="w-3 h-3" />
                最近学习
              </span>
              {recentVisibleArticles.map(art => {
                const isCurrent = art.id === activeArticleId;
                return (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => handleSelectArticle(art.id)}
                    className={`px-2 py-0.5 rounded-full text-[11px] font-classical transition-colors border ${
                      isCurrent
                        ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 border-zinc-900 dark:border-zinc-100"
                        : "bg-zinc-50 dark:bg-zinc-800/70 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500"
                    }`}
                  >
                    《{art.title}》
                  </button>
                );
              })}
            </div>
          )}

          {filteredArticles.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <div className="text-xs text-zinc-400 dark:text-zinc-500">未找到匹配的篇目</div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  重置筛选条件
                </button>
              )}
            </div>
          ) : (
            filteredArticles.map((article, index) => {
              const isActive = article.id === activeArticleId;
              const isHighlighted = index === highlightedIndex;
              const shortBookName =
                MODULE_MAP[article.moduleId]?.shortName ??
                MODULE_MAP[article.moduleId]?.name ??
                article.moduleId;
              const charCount =
                "charCount" in article && typeof article.charCount === "number"
                  ? article.charCount
                  : ARTICLE_INDEX_MAP[article.id]?.charCount;
              const stats = articleStatsMap.get(article.id);
              const showMastery = stats !== undefined && stats.learnedCount > 0;
              const showBottleneck = stats !== undefined && stats.bottleneckCount > 0;

              return (
                <button
                  key={article.id}
                  type="button"
                  data-article-item="true"
                  ref={el => {
                    if (el) itemRefs.current.set(article.id, el);
                    else itemRefs.current.delete(article.id);
                  }}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onClick={() => handleSelectArticle(article.id)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-colors flex items-center justify-between gap-2 ${
                    isActive
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 border-zinc-900 dark:border-zinc-100"
                      : isHighlighted
                        ? "bg-zinc-50 dark:bg-zinc-800/80 border-zinc-400 dark:border-zinc-600 text-zinc-900 dark:text-zinc-100"
                        : "bg-white dark:bg-zinc-900/60 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                  } ${isActive && isHighlighted ? "ring-2 ring-zinc-400/70 dark:ring-zinc-500/70" : ""}`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold font-classical truncate">
                      《{article.title}》
                    </div>
                    <div
                      className={`text-[10px] mt-0.5 truncate ${
                        isActive
                          ? "text-zinc-300 dark:text-zinc-600"
                          : "text-zinc-400 dark:text-zinc-500"
                      }`}
                    >
                      {article.dynasty} · {article.author} · {shortBookName} · {article.genre}
                      {typeof charCount === "number" && charCount > 0 ? ` · ${charCount}字` : ""}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0 flex-wrap justify-end">
                    {showMastery && (
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded tabular-nums ${
                          isActive
                            ? "bg-white/20 text-white dark:bg-zinc-900/20 dark:text-zinc-900"
                            : "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300"
                        }`}
                      >
                        熟记 {stats.masteryPct}%
                      </span>
                    )}
                    {showBottleneck && (
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded tabular-nums ${
                          isActive
                            ? "bg-white/20 text-white dark:bg-zinc-900/20 dark:text-zinc-900"
                            : "bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300"
                        }`}
                      >
                        卡壳 {stats.bottleneckCount}
                      </span>
                    )}
                    {article.isGaoKao72 && (
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                          isActive
                            ? "bg-white/20 text-white dark:bg-zinc-900/20 dark:text-zinc-900"
                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                        }`}
                      >
                        高考72
                      </span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-2 border-t border-zinc-100 dark:border-zinc-800/60 flex items-center justify-between text-[10px] text-zinc-400 dark:text-zinc-500">
          <span>共 {filteredArticles.length} 篇</span>
          <span className="hidden sm:inline-flex items-center gap-1.5">
            <span><kbd className="kbd">↑</kbd><kbd className="kbd ml-0.5">↓</kbd> 选择</span>
            <span><kbd className="kbd">Enter</kbd> 确认</span>
            <span><kbd className="kbd">Esc</kbd> 关闭</span>
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
};
