import React, { useState, useMemo, useEffect, useRef, useCallback } from "react";
import type { Article } from "../data/curriculumTypes";
import { ARTICLE_INDEX, ARTICLE_INDEX_MAP } from "../data/curriculumIndex";
import { getCachedArticleById, loadArticleById } from "../data/curriculumLoader";
import {
  extractClozeKeywordSpecs,
  tokenizeArticleParagraphs,
  isTokenEffectiveMasked
} from "../domain/cloze/keywordExtractor";
import {
  isVerseGenre,
  splitParagraphTokensIntoVerseLines,
  splitVerseLineTokensIntoClauses
} from "../domain/cloze/verseLayout";
import { studyStore } from "../storage/studyStore";
import { isArticlePhoneticsLoaded, loadArticlePhonetics } from "../data/articlePhonetics";
import { sound } from "../sound/audioSynthesizer";
import { filterArticlesByScope } from "../data/articleTaxonomy";
import { saveLastSession, SessionExtra } from "../storage/sessionTracker";
import { getRecommendedMode } from "../domain/recommend/modeRecommender";
import { StudyWorkspaceShell } from "../components/StudyWorkspaceShell";
import { ArticlePickerModal } from "../components/ArticlePickerModal";
import { TypingRecallInput } from "../components/TypingRecallInput";
import { useOptionalStudyApp } from "../state/StudyAppContext";
import { Eye, EyeOff, Search, X, RotateCcw, Layers, Keyboard, CheckCircle2, ShieldAlert } from "lucide-react";

interface ClozeViewProps {
  initialArticleId?: string;
  selectedScope?: string;
  resumeExtra?: SessionExtra;
  onOpenArticleInView?: (articleId: string, view: NavViewName) => void;
}

type NavViewName = "snowball" | "cloze" | "catalog";

export const ClozeView: React.FC<ClozeViewProps> = ({
  initialArticleId: propInitialArticleId,
  selectedScope: propSelectedScope,
  resumeExtra: propResumeExtra,
  onOpenArticleInView: propOnOpenArticleInView
}) => {
  const appCtx = useOptionalStudyApp();
  const initialArticleId = propInitialArticleId ?? appCtx?.activeArticleId;
  const selectedScope = propSelectedScope ?? appCtx?.selectedScope ?? "ALL";
  const resumeExtra = propResumeExtra ?? appCtx?.resumeExtra;
  const onOpenArticleInView = propOnOpenArticleInView ?? appCtx?.navigateToArticle;

  const filteredArticles = useMemo(() => {
    return filterArticlesByScope(ARTICLE_INDEX, selectedScope);
  }, [selectedScope]);

  const [selectedArticleId, setSelectedArticleId] = useState<string>(() => {
    if (initialArticleId) return initialArticleId;
    return filteredArticles[0]?.id || "art_bx1_12"; // 劝学
  });

  // Keep selectedArticleId in sync when initialArticleId prop / context changes
  useEffect(() => {
    if (initialArticleId) {
      setSelectedArticleId(initialArticleId);
    }
  }, [initialArticleId]);

  const [level, setLevel] = useState<number>(() => {
    if (resumeExtra?.clozeLevel !== undefined && resumeExtra.clozeLevel >= 0 && resumeExtra.clozeLevel <= 4) {
      return resumeExtra.clozeLevel;
    }
    return 1;
  });

  const [hasRestoredNotice, setHasRestoredNotice] = useState<boolean>(() => {
    return resumeExtra?.clozeLevel !== undefined && resumeExtra.clozeLevel > 0;
  });

  useEffect(() => {
    if (resumeExtra?.clozeLevel !== undefined && resumeExtra.clozeLevel >= 0 && resumeExtra.clozeLevel <= 4) {
      setLevel(resumeExtra.clozeLevel);
      setHasRestoredNotice(resumeExtra.clozeLevel > 0);
    }
  }, [resumeExtra]);

  const [fontSizeIndex, setFontSizeIndex] = useState<number>(() => {
    try {
      const saved = Number.parseInt(localStorage.getItem("wenyan_reading_font_size") ?? "", 10);
      if (Number.isInteger(saved) && saved >= 0 && saved <= 3) return saved;
    } catch {
      // ignore storage errors
    }
    return 1;
  }); // 0: 16px, 1: 18px, 2: 20px, 3: 22px

  useEffect(() => {
    try {
      localStorage.setItem("wenyan_reading_font_size", String(fontSizeIndex));
    } catch {
      // ignore storage errors
    }
  }, [fontSizeIndex]);
  const [revealAll, setRevealAll] = useState<boolean>(false);
  const [revealedTokenIds, setRevealedTokenIds] = useState<Set<number>>(new Set());
  const revealedOrderRef = useRef<number[]>([]);
  const [showArticlePicker, setShowArticlePicker] = useState<boolean>(false);
  const [showPhonetics, setShowPhonetics] = useState<boolean>(false);
  const [showUnderstanding, setShowUnderstanding] = useState<boolean>(false);
  const [typingRecallEnabled, setTypingRecallEnabled] = useState<boolean>(false);
  const [activeTypingTokenId, setActiveTypingTokenId] = useState<number | null>(null);
  const [checkedInArticleId, setCheckedInArticleId] = useState<string | null>(null);
  const [syncedRescueCount, setSyncedRescueCount] = useState<number | null>(null);

  const prevArticleIdRef = useRef(selectedArticleId);
  useEffect(() => {
    if (prevArticleIdRef.current !== selectedArticleId) {
      prevArticleIdRef.current = selectedArticleId;
      setRevealedTokenIds(new Set());
      revealedOrderRef.current = [];
      setRevealAll(false);
      setHasRestoredNotice(false);
      setShowPhonetics(false);
      setShowUnderstanding(false);
      setShowArticlePicker(false);
      setCheckedInArticleId(null);
      setSyncedRescueCount(null);
    }
  }, [selectedArticleId]);

  const fontSizes = [
    { label: "小", className: "text-base sm:text-lg leading-relaxed" },
    { label: "标准", className: "text-lg sm:text-xl leading-loose" },
    { label: "大", className: "text-xl sm:text-2xl leading-loose" },
    { label: "特大", className: "text-2xl sm:text-3xl leading-loose" }
  ];

  const currentArticleMeta = useMemo(() => {
    return ARTICLE_INDEX_MAP[selectedArticleId] || ARTICLE_INDEX[0];
  }, [selectedArticleId]);

  const [currentArticle, setCurrentArticle] = useState<Article | undefined>(() =>
    getCachedArticleById(currentArticleMeta.id)
  );

  useEffect(() => {
    const cached = getCachedArticleById(currentArticleMeta.id);
    if (cached) {
      setCurrentArticle(cached);
      return;
    }
    setCurrentArticle(undefined);
    let cancelled = false;
    loadArticleById(currentArticleMeta.id).then((art) => {
      if (!cancelled) {
        setCurrentArticle(art);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [currentArticleMeta.id]);

  const [phoneticsRevision, setPhoneticsRevision] = useState(0);

  useEffect(() => {
    if (isArticlePhoneticsLoaded(currentArticleMeta.id)) return;
    let cancelled = false;
    loadArticlePhonetics(currentArticleMeta.id)
      .then(() => {
        if (!cancelled) {
          setPhoneticsRevision(rev => rev + 1);
        }
      })
      .catch(() => {
        // 忽略分片加载失败，保留注释关键词降级工作
      });
    return () => {
      cancelled = true;
    };
  }, [currentArticleMeta.id]);

  // Extract cloze keywords: 难词注音表中的考点词优先，其次注释词；剔除纯虚词并控制密度
  const clozeKeywords = useMemo(() => {
    void phoneticsRevision;
    if (!currentArticle) return [];
    return extractClozeKeywordSpecs(currentArticle);
  }, [currentArticle, phoneticsRevision]);

  // Tokenize text into paragraphs
  const paragraphs = useMemo(() => {
    if (!currentArticle) return [];
    return tokenizeArticleParagraphs(currentArticle.fullContent, level, clozeKeywords);
  }, [currentArticle, level, clozeKeywords]);

  const isVerseLayout = isVerseGenre(currentArticle?.genre);

  const verseStanzas = useMemo(() => {
    if (!isVerseLayout) return null;
    let nextLineSubId = 200000;
    let nextClauseSubId = 300000;
    return paragraphs.map(paraTokens => {
      const lineRes = splitParagraphTokensIntoVerseLines(paraTokens, nextLineSubId);
      nextLineSubId = lineRes.nextSubTokenId;
      return lineRes.lines.map(lineTokens => {
        const clauseRes = splitVerseLineTokensIntoClauses(lineTokens, nextClauseSubId);
        nextClauseSubId = clauseRes.nextSubTokenId;
        return clauseRes.clauses;
      });
    });
  }, [isVerseLayout, paragraphs]);

  const maskedTokens = useMemo(
    () => paragraphs.flat().filter((t) => t.isMasked),
    [paragraphs]
  );

  // Keep activeTypingTokenId pointing to an unrevealed masked token when L1 typing mode is on
  useEffect(() => {
    if (level !== 1 || !typingRecallEnabled) {
      setActiveTypingTokenId(null);
      return;
    }
    const stillValid = maskedTokens.some(
      (t) => t.id === activeTypingTokenId && !revealedTokenIds.has(t.id)
    );
    if (!stillValid) {
      const firstUnrevealed = maskedTokens.find((t) => !revealedTokenIds.has(t.id));
      setActiveTypingTokenId(firstUnrevealed ? firstUnrevealed.id : null);
    }
  }, [level, typingRecallEnabled, maskedTokens, activeTypingTokenId, revealedTokenIds]);

  const activeTypingToken = useMemo(
    () => maskedTokens.find((t) => t.id === activeTypingTokenId) || null,
    [maskedTokens, activeTypingTokenId]
  );

  const levelsConfig = [
    { lvl: 0, name: "L0 原文", desc: "通读全览" },
    { lvl: 1, name: "L1 关键词", desc: "高频考点挖空" },
    { lvl: 2, name: "L2 半句", desc: "出句提示对句遮挡" },
    { lvl: 3, name: "L3 首字", desc: "保留首字与标点骨架" },
    { lvl: 4, name: "L4 全盲", desc: "全篇下划线盲测" }
  ];

  // 当前篇目更适合滚雪球串联时给出软提示
  const modeAdvice = useMemo(() => {
    if (!currentArticle) return null;
    const rec = getRecommendedMode(currentArticle);
    return rec.mode === "snowball" ? rec : null;
  }, [currentArticle]);

  // Sync to session tracker
  useEffect(() => {
    saveLastSession({
      view: "cloze",
      articleId: currentArticleMeta.id,
      articleTitle: currentArticleMeta.title,
      articleAuthor: currentArticleMeta.author,
      articleDynasty: currentArticleMeta.dynasty,
      modeName: "渐进遮挡",
      progressText: `${levelsConfig[level].name} (${revealedTokenIds.size} 词已显)`,
      progressPercent: Math.min(100, Math.round(((level + 1) / 5) * 100)),
      updatedAt: Date.now(),
      extra: {
        clozeLevel: level
      }
    });
  }, [currentArticleMeta, level, revealedTokenIds.size]);

  const handleToggleToken = (tokenId: number) => {
    if (level === 1 && typingRecallEnabled && !revealedTokenIds.has(tokenId) && !revealAll) {
      setActiveTypingTokenId(tokenId);
      return;
    }
    sound.playReveal();
    const next = new Set(revealedTokenIds);
    if (next.has(tokenId)) {
      next.delete(tokenId);
      revealedOrderRef.current = revealedOrderRef.current.filter((id) => id !== tokenId);
    } else {
      next.add(tokenId);
      revealedOrderRef.current = [
        ...revealedOrderRef.current.filter((id) => id !== tokenId),
        tokenId
      ];
    }
    setRevealedTokenIds(next);
  };

  const handleTypingCorrect = () => {
    if (!activeTypingToken) return;
    const next = new Set(revealedTokenIds);
    next.add(activeTypingToken.id);
    revealedOrderRef.current = [
      ...revealedOrderRef.current.filter((id) => id !== activeTypingToken.id),
      activeTypingToken.id
    ];
    setRevealedTokenIds(next);
    const nextUnrevealed = maskedTokens.find(
      (t) => t.id !== activeTypingToken.id && !next.has(t.id)
    );
    setActiveTypingTokenId(nextUnrevealed ? nextUnrevealed.id : null);
    if (!nextUnrevealed && checkedInArticleId !== currentArticleMeta.id) {
      studyStore.recordDailyActivity({ countDelta: 1 });
      setCheckedInArticleId(currentArticleMeta.id);
    }
  };

  const handleClozeCheckIn = () => {
    studyStore.recordDailyActivity({ countDelta: 1 });
    setCheckedInArticleId(currentArticleMeta.id);
    sound.playCorrect();
  };

  const handleSyncRevealedToRescue = async () => {
    if (revealedTokenIds.size === 0) return;
    const revealedTexts = maskedTokens
      .filter((t) => revealedTokenIds.has(t.id))
      .map((t) => t.originalText);
    const { findMatchingFlashcardsForText } = await import("../domain/fsrs/rescueQueue");
    const existing = new Set<number>(studyStore.getSnapshot().bottlenecks.get(currentArticleMeta.id) ?? []);
    let added = 0;
    for (const txt of revealedTexts) {
      const matched = findMatchingFlashcardsForText(currentArticleMeta.id, txt);
      for (const card of matched) {
        if (!existing.has(card.unitIndex)) {
          existing.add(card.unitIndex);
          added++;
        }
      }
    }
    studyStore.setBottlenecks(currentArticleMeta.id, Array.from(existing).sort((a, b) => a - b));
    setSyncedRescueCount(added > 0 ? added : revealedTexts.length);
    sound.playCorrect();
  };

  const handleLevelChange = useCallback((lvl: number) => {
    setLevel(lvl);
    setRevealedTokenIds(new Set());
    revealedOrderRef.current = [];
    setRevealAll(false);
    setHasRestoredNotice(false);
  }, []);

  const isGlobalModalOpen = Boolean(appCtx?.showCommandPalette || appCtx?.showShortcuts);

  // PC 键盘操作：Space 逐空揭晓，Z/Backspace 盖回，0-4 直达等级，←/→ 升降等级，R 全览切换
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229) return;
      if (isGlobalModalOpen || showArticlePicker || showPhonetics || showUnderstanding) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.altKey || e.ctrlKey || e.metaKey) return;

      if (e.code === "Space") {
        if (level > 0 && !revealAll) {
          e.preventDefault();
          const nextToken = maskedTokens.find((t) => !revealedTokenIds.has(t.id));
          if (nextToken) {
            sound.playReveal();
            setRevealedTokenIds((prev) => {
              const next = new Set(prev);
              next.add(nextToken.id);
              return next;
            });
            revealedOrderRef.current = [
              ...revealedOrderRef.current.filter((id) => id !== nextToken.id),
              nextToken.id
            ];
            document
              .querySelector(`[data-cloze-token-id="${nextToken.id}"]`)
              ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
          }
        }
      } else if (e.key === "z" || e.key === "Z" || e.key === "Backspace") {
        if (level > 0 && !revealAll && revealedTokenIds.size > 0) {
          e.preventDefault();
          let targetId: number | undefined;
          while (revealedOrderRef.current.length > 0) {
            const candidate = revealedOrderRef.current.pop();
            if (candidate !== undefined && revealedTokenIds.has(candidate)) {
              targetId = candidate;
              break;
            }
          }
          if (targetId === undefined) {
            const revealedArr = Array.from(revealedTokenIds);
            targetId = revealedArr[revealedArr.length - 1];
          }
          if (targetId !== undefined) {
            const idToHide = targetId;
            setRevealedTokenIds((prev) => {
              const next = new Set(prev);
              next.delete(idToHide);
              return next;
            });
            document
              .querySelector(`[data-cloze-token-id="${idToHide}"]`)
              ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
          }
        }
      } else if (!e.repeat && (e.key === "0" || e.key === "1" || e.key === "2" || e.key === "3" || e.key === "4")) {
        e.preventDefault();
        handleLevelChange(Number(e.key));
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        handleLevelChange(Math.max(0, level - 1));
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        handleLevelChange(Math.min(4, level + 1));
      } else if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        setRevealAll(prev => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    level,
    revealAll,
    maskedTokens,
    revealedTokenIds,
    handleLevelChange,
    isGlobalModalOpen,
    showArticlePicker,
    showPhonetics,
    showUnderstanding
  ]);

  const handleSelectArticleFromPicker = (articleId: string) => {
    setSelectedArticleId(articleId);
    appCtx?.setActiveArticleId(articleId);
    appCtx?.setResumeExtra(undefined);
    setShowArticlePicker(false);
    setRevealedTokenIds(new Set());
    revealedOrderRef.current = [];
    setRevealAll(false);
    setHasRestoredNotice(false);
    setShowPhonetics(false);
    setShowUnderstanding(false);
  };

  const renderClozeToken = (token: (typeof paragraphs)[number][number]) => {
    const isEffectiveMasked = isTokenEffectiveMasked(token, revealedTokenIds, revealAll);

    if (!token.isMasked) {
      return <span key={token.id}>{token.originalText}</span>;
    }

    if (isEffectiveMasked) {
      const isActiveTarget = level === 1 && typingRecallEnabled && activeTypingTokenId === token.id;
      return (
        <button
          key={token.id}
          data-cloze-token-id={token.id}
          onClick={() => handleToggleToken(token.id)}
          className={`inline box-decoration-clone mx-0.5 px-1 py-0 rounded border-b border-dashed text-transparent select-none cursor-pointer transition-colors ${
            isActiveTarget
              ? "border-sky-500 bg-sky-100/90 dark:bg-sky-900/50 ring-2 ring-sky-400/70"
              : "border-zinc-400 dark:border-zinc-600 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 hover:border-zinc-500"
          }`}
          title={isActiveTarget ? "当前手打盲默目标空缺" : "点击刮开查看正解"}
        >
          {token.originalText}
        </button>
      );
    }

    return (
      <button
        key={token.id}
        data-cloze-token-id={token.id}
        onClick={() => handleToggleToken(token.id)}
        className="inline box-decoration-clone mx-0.5 px-1 py-0 rounded bg-zinc-100 dark:bg-zinc-800/60 text-zinc-900 dark:text-zinc-100 font-semibold border-b border-zinc-300 dark:border-zinc-700 cursor-pointer transition-colors"
        title="点击重新遮挡"
      >
        {token.originalText}
      </button>
    );
  };

  return (
    <StudyWorkspaceShell
      toolbarConfig={{
        modeLabel: "渐进遮挡",
        modeIcon: <Eye className="w-3.5 h-3.5" />,
        title: `《${currentArticleMeta.title}》`,
        subtitle: `${currentArticleMeta.dynasty} · ${currentArticleMeta.author}`,
        onSelectTitle: () => setShowArticlePicker(true),
        progressText: `L${level} · ${levelsConfig[level]?.name || ""}`,
        progressPercent: (level / 4) * 100,
        actions: (
          <div className="flex items-center gap-1 sm:gap-1.5 flex-nowrap whitespace-nowrap">
            {/* Font Size Adjuster */}
            <div className="flex items-center gap-0.5 p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 shrink-0">
              <button
                onClick={() => setFontSizeIndex(Math.max(0, fontSizeIndex - 1))}
                disabled={fontSizeIndex === 0}
                className="px-1.5 py-0.5 text-[11px] text-zinc-600 dark:text-zinc-300 disabled:opacity-40 hover:bg-white dark:hover:bg-zinc-700 rounded transition-colors"
                title="缩小字号"
              >
                A-
              </button>
              <span className="hidden sm:inline text-[10px] px-1 font-mono text-zinc-400 dark:text-zinc-500">
                {fontSizes[fontSizeIndex].label}
              </span>
              <button
                onClick={() => setFontSizeIndex(Math.min(fontSizes.length - 1, fontSizeIndex + 1))}
                disabled={fontSizeIndex === fontSizes.length - 1}
                className="px-1.5 py-0.5 text-[11px] text-zinc-600 dark:text-zinc-300 disabled:opacity-40 hover:bg-white dark:hover:bg-zinc-700 rounded transition-colors"
                title="放大字号"
              >
                A+
              </button>
            </div>

            {level === 1 ? (
              <button
                onClick={() => setTypingRecallEnabled((prev) => !prev)}
                className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors shrink-0 whitespace-nowrap ${
                  typingRecallEnabled
                    ? "bg-sky-600 text-white border-sky-600 dark:bg-sky-500 dark:border-sky-500"
                    : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
                title="开启 L1 关键词手打盲默"
              >
                <Keyboard className="w-3.5 h-3.5" />
                <span>手打盲默</span>
              </button>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg border border-zinc-200/70 dark:border-zinc-800/70 bg-zinc-50/60 dark:bg-zinc-900/40 text-zinc-400 dark:text-zinc-500 text-xs opacity-60 cursor-not-allowed shrink-0 whitespace-nowrap"
                title="手打盲默仅在 L1 关键词模式可用"
              >
                <Keyboard className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">盲默(仅L1)</span>
                <span className="sm:hidden">仅L1盲默</span>
              </button>
            )}

            <button
              onClick={() => setRevealAll(!revealAll)}
              className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors shrink-0 whitespace-nowrap ${
                revealAll
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 border-zinc-900"
                  : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
              title="快捷键: R"
            >
              {revealAll ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{revealAll ? "恢复遮挡" : "全览"}</span>
            </button>

            <button
              onClick={() => setShowArticlePicker(true)}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0 whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5 text-zinc-400" />
              <span>换篇目</span>
            </button>
          </div>
        )
      }}
      topBanner={
        hasRestoredNotice ? (
          <div className="bg-red-50/50 dark:bg-red-950/20 border border-red-200/70 dark:border-red-900/40 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs text-zinc-700 dark:text-zinc-300">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              <span>已恢复至上次遮挡梯度：<strong>{levelsConfig[level].name}</strong></span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleLevelChange(1)}
                className="text-[11px] font-medium text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 underline underline-offset-2 flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>还原 L1</span>
              </button>
              <button
                onClick={() => setHasRestoredNotice(false)}
                className="text-[11px] text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : undefined
      }
      article={currentArticle}
      sidebarArticle={currentArticleMeta}
      sidebarProgressLabel={`遮挡等级 ${levelsConfig[level].name}`}
      sidebarProgressPercent={((level + 1) / levelsConfig.length) * 100}
      sidebarShortcuts={[
        { keys: "Space", label: "逐空揭晓下一个" },
        { keys: "Z / Backspace", label: "盖回最近揭晓" },
        { keys: "0–4 / ← →", label: "切换遮挡等级" },
        { keys: "R", label: "全览 / 恢复遮挡" }
      ]}
      sidebarHint="先按当前梯度整段默背，卡住再点虚线框刮开单字。连续两档都能顺畅背完，就可以升一档。"
      onChangeArticle={() => setShowArticlePicker(true)}
      showPhonetics={showPhonetics}
      onShowPhonetics={() => setShowPhonetics(true)}
      onClosePhonetics={() => setShowPhonetics(false)}
      showUnderstanding={showUnderstanding}
      onShowUnderstanding={() => setShowUnderstanding(true)}
      onCloseUnderstanding={() => setShowUnderstanding(false)}
    >

      {/* 5 Levels Modern Segmented Bar */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-1.5 shadow-2xs">
        <div className="grid grid-cols-5 gap-1 bg-zinc-100 dark:bg-zinc-800/80 rounded-xl p-1 text-xs font-medium">
          {levelsConfig.map(cfg => (
            <button
              key={cfg.lvl}
              onClick={() => handleLevelChange(cfg.lvl)}
              className={`py-1.5 px-1 rounded-lg text-center transition-all ${
                level === cfg.lvl
                  ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 font-semibold shadow-2xs"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
            >
              <div className="leading-tight truncate">{cfg.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Mode Suggestion */}
      {modeAdvice && onOpenArticleInView && (
        <div className="mb-4 bg-sky-50/60 dark:bg-sky-950/20 border border-sky-200/70 dark:border-sky-900/40 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs text-zinc-700 dark:text-zinc-300">
          <div className="flex items-center gap-2">
            <Layers className="w-3.5 h-3.5 text-sky-500 shrink-0" />
            <span>
              这篇共 {modeAdvice.netLength} 字，<strong>更适合滚雪球串联</strong>：{modeAdvice.reason}
            </span>
          </div>
          <button
            onClick={() => onOpenArticleInView(currentArticleMeta.id, "snowball")}
            className="shrink-0 text-[11px] font-medium text-sky-700 dark:text-sky-300 hover:underline underline-offset-2"
          >
            去串联
          </button>
        </div>
      )}

      {/* 5 Levels Modern Segmented Bar */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-10 shadow-xs space-y-5 transition-colors">
        <div className="text-center pb-4 border-b border-zinc-100 dark:border-zinc-800/60">
          <h2 className="text-xl font-classical font-semibold text-zinc-900 dark:text-zinc-100">
            《{currentArticleMeta.title}》
          </h2>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
            〔{currentArticleMeta.dynasty}〕{currentArticleMeta.author}
          </p>
          <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-1">
            {level === 1 && typingRecallEnabled
              ? "点击任意虚线空缺选中，在下方输入关键词并按 Enter 核对"
              : "轻触虚线下划线框即可刮开核对，再次轻触可重新遮挡"}
          </p>
          <p className="hidden sm:flex items-center justify-center text-[11px] text-zinc-400 dark:text-zinc-500 mt-1.5">
            Space 逐空揭晓 · Z 盖回 · 0-4 切级 · R 全览
          </p>
        </div>

        {/* L1 Typing Recall Bar (Track L2.3) */}
        {level === 1 && typingRecallEnabled && !revealAll && (
          <div className="p-3.5 rounded-xl bg-sky-50/50 dark:bg-sky-950/20 border border-sky-200/70 dark:border-sky-900/40 space-y-2">
            {activeTypingToken ? (
              <>
                <div className="flex items-center justify-between text-xs text-sky-800 dark:text-sky-300">
                  <span className="font-medium">
                    当前盲默空缺（{maskedTokens.findIndex((t) => t.id === activeTypingToken.id) + 1} /{" "}
                    {maskedTokens.length}，剩{" "}
                    {maskedTokens.filter((t) => !revealedTokenIds.has(t.id)).length} 处）
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = new Set(revealedTokenIds);
                      next.add(activeTypingToken.id);
                      revealedOrderRef.current = [
                        ...revealedOrderRef.current.filter((id) => id !== activeTypingToken.id),
                        activeTypingToken.id
                      ];
                      setRevealedTokenIds(next);
                    }}
                    className="text-[11px] text-sky-600 dark:text-sky-400 hover:underline"
                  >
                    直接揭晓此空
                  </button>
                </div>
                <TypingRecallInput
                  key={activeTypingToken.id}
                  expectedAnswer={activeTypingToken.originalText}
                  autoFocus
                  compact
                  placeholder="输入高亮空缺处的关键词（Enter 核对并自动揭晓）..."
                  onSubmitCorrect={handleTypingCorrect}
                />
              </>
            ) : (
              <div className="text-xs text-emerald-700 dark:text-emerald-300 font-medium text-center py-1">
                本篇 L1 关键词已全部手打盲默过关！
              </div>
            )}
          </div>
        )}

        <div className={isVerseLayout ? "space-y-6" : "space-y-5"}>
          {!currentArticle ? (
            <div className="py-12 text-center text-xs text-zinc-400 dark:text-zinc-500">
              正在加载《{currentArticleMeta.title}》正文...
            </div>
          ) : verseStanzas ? verseStanzas.map((stanzaLines, sIdx) => (
            <div key={sIdx} className="space-y-1.5 text-center">
              {stanzaLines.map((clauses, lIdx) => (
                <p
                  key={lIdx}
                  className={`font-classical text-zinc-900 dark:text-zinc-100 tracking-wide ${fontSizes[fontSizeIndex].className}`}
                >
                  {clauses.map((clauseTokens, cIdx) => (
                    <span key={cIdx} className="inline-block max-w-full">
                      {clauseTokens.map(renderClozeToken)}
                    </span>
                  ))}
                </p>
              ))}
            </div>
          )) : paragraphs.map((paraTokens, pIdx) => (
            <p
              key={pIdx}
              className={`font-classical indent-8 text-zinc-900 dark:text-zinc-100 tracking-wide ${fontSizes[fontSizeIndex].className}`}
            >
              {paraTokens.map(renderClozeToken)}
            </p>
          ))}
        </div>

        {/* Cloze Closed-Loop Footer: Heatmap Check-in & Rescue Queue Sync */}
        {level > 0 && (
          <div className="pt-4 mt-2 border-t border-zinc-100 dark:border-zinc-800/60 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-zinc-400 dark:text-zinc-500">
              已刮开 <strong className="text-zinc-700 dark:text-zinc-300">{revealedTokenIds.size}</strong> / {maskedTokens.length} 处空缺
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {revealedTokenIds.size > 0 && !revealAll && (
                <button
                  type="button"
                  onClick={handleSyncRevealedToRescue}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/40 font-medium transition-colors"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>
                    {syncedRescueCount !== null
                      ? `已将卡壳句加入急救包`
                      : `将刮开的 ${revealedTokenIds.size} 处加入急救包`}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={handleClozeCheckIn}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  checkedInArticleId === currentArticleMeta.id
                    ? "bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900/50"
                    : "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-white"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{checkedInArticleId === currentArticleMeta.id ? "今日已打卡" : "完成本篇打卡"}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <ArticlePickerModal
        isOpen={showArticlePicker}
        onClose={() => setShowArticlePicker(false)}
        articles={ARTICLE_INDEX}
        activeArticleId={selectedArticleId}
        onSelectArticle={handleSelectArticleFromPicker}
        selectedScope={selectedScope}
        title="选择遮挡背诵篇目"
      />
    </StudyWorkspaceShell>
  );
};
