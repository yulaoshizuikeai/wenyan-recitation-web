import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import {
  CORE_GOLDEN_VERSES,
  getGoldenVerseModules,
  filterGoldenVerses,
} from "../data/goldenVersesData";
import { GAOKAO_SCENARIO_QUESTIONS } from "../data/scenarioData";
import { ARTICLE_INDEX_MAP } from "../data/curriculumIndex";
import { isXb2Module } from "../data/xb2StudyGuide";
import { sound } from "../sound/audioSynthesizer";
import { fireConfetti } from "../components/Confetti";
import { saveLastSession, SessionExtra } from "../storage/sessionTracker";
import { getCramFilterPrefs, saveCramFilterPrefs } from "../storage/pickerPreferences";
import { useStudyStore, studyStore } from "../storage/studyStore";
import { CramCardPractice, CramRating } from "../components/cram/CramCardPractice";
import { CramReferenceList } from "../components/cram/CramReferenceList";
import { CramHeaderFilters } from "../components/cram/CramHeaderFilters";
import { BookOpen, RotateCcw, Target, X } from "lucide-react";
import { useOptionalStudyApp } from "../state/StudyAppContext";

export type { CramRating };

interface CramModeViewProps {
  onOpenArticleInView?: (articleId: string, view: any) => void;
  resumeExtra?: SessionExtra;
}

export const CramModeView: React.FC<CramModeViewProps> = ({
  onOpenArticleInView: _onOpenArticleInView,
  resumeExtra: propResumeExtra,
}) => {
  const appCtx = useOptionalStudyApp();
  const resumeExtra = propResumeExtra ?? appCtx?.resumeExtra;
  const initialCramPrefs = useMemo(() => getCramFilterPrefs(), []);
  const [activeModule, setActiveModule] = useState<string>(
    () => resumeExtra?.activeModule || initialCramPrefs.activeModule
  );
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewStyle, setViewStyle] = useState<"card" | "list">(
    () => resumeExtra?.viewStyle || initialCramPrefs.viewStyle
  );
  const [onlyWeak, setOnlyWeak] = useState<boolean>(() => initialCramPrefs.onlyWeak);
  const [onlyMustFreq, setOnlyMustFreq] = useState<boolean>(() => Boolean(resumeExtra?.onlyMustFreq));
  const [filterArticleId, setFilterArticleId] = useState<string | null>(() => {
    if (resumeExtra?.filterArticleOnly !== true) return null;
    const id = appCtx?.activeArticleId;
    if (!id) return null;
    return CORE_GOLDEN_VERSES.some((v) => v.articleId === id) ? id : null;
  });
  const { settings: storeSettings, hydrated: storeHydrated } = useStudyStore();
  const ratings = useMemo<Record<string, CramRating>>(
    () => studyStore.getCramRatings() as Record<string, CramRating>,
    [storeSettings, storeHydrated]
  );

  // Card view state
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    if (resumeExtra?.goldenVerseIndex !== undefined && resumeExtra.goldenVerseIndex > 0) {
      return resumeExtra.goldenVerseIndex;
    }
    return 0;
  });
  const [hasRestoredNotice, setHasRestoredNotice] = useState<boolean>(() => {
    return resumeExtra?.goldenVerseIndex !== undefined && resumeExtra.goldenVerseIndex > 0;
  });

  useEffect(() => {
    if (resumeExtra?.goldenVerseIndex !== undefined && resumeExtra.goldenVerseIndex >= 0) {
      setCurrentIndex(resumeExtra.goldenVerseIndex);
      setHasRestoredNotice(resumeExtra.goldenVerseIndex > 0);
    }
    if (resumeExtra?.activeModule) {
      setActiveModule(resumeExtra.activeModule);
    }
    if (resumeExtra?.viewStyle) {
      setViewStyle(resumeExtra.viewStyle);
    }
    if (resumeExtra?.onlyMustFreq !== undefined) {
      setOnlyMustFreq(Boolean(resumeExtra.onlyMustFreq));
    }
    if (resumeExtra?.filterArticleOnly === true) {
      const id = appCtx?.activeArticleId;
      if (id && CORE_GOLDEN_VERSES.some((v) => v.articleId === id)) {
        setFilterArticleId(id);
      }
    } else if (resumeExtra && resumeExtra.filterArticleOnly === false) {
      setFilterArticleId(null);
    }
  }, [resumeExtra, appCtx?.activeArticleId]);

  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [isShuffled, setIsShuffled] = useState<boolean>(() => initialCramPrefs.isShuffled);
  const [shuffledSeed, setShuffledSeed] = useState<number>(0);
  const [isListMasked, setIsListMasked] = useState<boolean>(() => initialCramPrefs.isListMasked);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());
  const [focusedListIndex, setFocusedListIndex] = useState<number>(0);
  const [listKeyboardActive, setListKeyboardActive] = useState<boolean>(false);

  const moduleOptions = useMemo(() => getGoldenVerseModules(), []);

  const moduleBaseVerses = useMemo(() => {
    const base = filterArticleId
      ? CORE_GOLDEN_VERSES.filter((v) => v.articleId === filterArticleId)
      : filterGoldenVerses(activeModule, searchQuery, false);
    if (filterArticleId && searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return base.filter(
        (v) =>
          v.verse.toLowerCase().includes(q) ||
          v.contextClue.toLowerCase().includes(q) ||
          v.articleTitle.toLowerCase().includes(q) ||
          v.author.toLowerCase().includes(q) ||
          (v.examSource && v.examSource.toLowerCase().includes(q)) ||
          v.scenarioTags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return base;
  }, [activeModule, searchQuery, filterArticleId]);

  const mustFreqCount = useMemo(
    () => moduleBaseVerses.filter((v) => v.examFrequency === "must").length,
    [moduleBaseVerses]
  );

  const xb2ScenarioCount = useMemo(
    () => GAOKAO_SCENARIO_QUESTIONS.filter((q) => isXb2Module(ARTICLE_INDEX_MAP[q.articleId]?.moduleId)).length,
    []
  );

  const orderedBaseVerses = useMemo(() => {
    const list = onlyMustFreq
      ? moduleBaseVerses.filter((v) => v.examFrequency === "must")
      : moduleBaseVerses;
    if (!isShuffled) return list;
    const arr = [...list];
    let m = arr.length;
    let seed = shuffledSeed || 42;
    while (m) {
      seed = (seed * 9301 + 49297) % 233280;
      const i = Math.floor((seed / 233280) * m--);
      [arr[m], arr[i]] = [arr[i], arr[m]];
    }
    return arr;
  }, [moduleBaseVerses, onlyMustFreq, isShuffled, shuffledSeed]);

  const filteredVerses = useMemo(() => {
    if (!onlyWeak) return orderedBaseVerses;
    return orderedBaseVerses.filter((v) => ratings[v.id] === "stuck" || ratings[v.id] === "doubt");
  }, [orderedBaseVerses, onlyWeak, ratings]);

  // Keep currentIndex in bounds when list shrinks
  useEffect(() => {
    if (currentIndex >= filteredVerses.length && filteredVerses.length > 0) {
      setCurrentIndex(filteredVerses.length - 1);
    }
    setIsFlipped(false);
  }, [filteredVerses.length, currentIndex]);

  // Keep focusedListIndex in bounds when filter conditions or view change
  useEffect(() => {
    if (filteredVerses.length === 0) {
      setFocusedListIndex(0);
    } else if (focusedListIndex >= filteredVerses.length) {
      setFocusedListIndex(filteredVerses.length - 1);
    }
  }, [
    filteredVerses.length,
    focusedListIndex,
    activeModule,
    searchQuery,
    onlyWeak,
    onlyMustFreq,
    filterArticleId,
    viewStyle,
  ]);

  const currentVerse = filteredVerses[currentIndex] || null;

  // Synchronize session tracker
  useEffect(() => {
    if (filteredVerses.length === 0 || !currentVerse) return;
    saveLastSession({
      view: "cram",
      articleId: currentVerse.articleId,
      articleTitle: currentVerse.articleTitle || "考前核心金句",
      articleAuthor: currentVerse.author,
      articleDynasty: currentVerse.dynasty,
      modeName: "考前抱佛脚",
      progressText: `金句 ${currentIndex + 1} / ${filteredVerses.length}`,
      progressPercent: Math.min(
        100,
        Math.round(((currentIndex + 1) / Math.max(1, filteredVerses.length)) * 100)
      ),
      updatedAt: Date.now(),
      extra: {
        goldenVerseIndex: currentIndex,
        activeModule,
        ...(onlyMustFreq ? { onlyMustFreq: true } : {}),
        ...(filterArticleId ? { filterArticleOnly: true } : {}),
        viewStyle,
        totalCards: filteredVerses.length,
      },
    });
  }, [currentIndex, activeModule, onlyMustFreq, filterArticleId, viewStyle, filteredVerses, currentVerse]);

  // Persist ratings optimistically via unified StudyStore (+ localStorage mirror)
  const handleRate = useCallback((verseId: string, rating: CramRating) => {
    studyStore.setCramRating(verseId, rating);
    studyStore.recordDailyActivity({ countDelta: 1 });

    if (rating === "mastered") sound.playCorrect();
    else if (rating === "stuck") sound.playWrong();
    else sound.playHard();
  }, []);

  const handleNext = useCallback(() => {
    if (currentIndex < filteredVerses.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setIsFlipped(false);
      sound.playFlip();
    } else {
      sound.playCelebration();
      fireConfetti();
    }
  }, [currentIndex, filteredVerses.length]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setIsFlipped(false);
      sound.playFlip();
    }
  }, [currentIndex]);

  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
    sound.playFlip();
  }, []);

  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearAdvanceTimer = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  // Cancel pending auto-advance timer when viewStyle or filters change
  useEffect(() => {
    clearAdvanceTimer();
  }, [viewStyle, activeModule, searchQuery, onlyWeak, onlyMustFreq, isShuffled, clearAdvanceTimer]);

  // Cancel pending timer and speechSynthesis on unmount
  useEffect(() => {
    return () => {
      clearAdvanceTimer();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [clearAdvanceTimer]);

  const handleRateAndAdvance = useCallback(
    (verseId: string, rating: CramRating) => {
      if (advanceTimerRef.current !== null) return;
      handleRate(verseId, rating);

      if (onlyWeak && rating === "mastered") {
        setIsFlipped(false);
        const wasLastItem = currentIndex >= filteredVerses.length - 1;
        if (wasLastItem) {
          advanceTimerRef.current = setTimeout(() => {
            advanceTimerRef.current = null;
            sound.playCelebration();
            fireConfetti();
          }, 180);
        }
        return;
      }

      advanceTimerRef.current = setTimeout(() => {
        advanceTimerRef.current = null;
        handleNext();
      }, 180);
    },
    [clearAdvanceTimer, handleRate, onlyWeak, currentIndex, filteredVerses.length, handleNext]
  );

  const handleToggleShuffle = () => {
    setIsShuffled((prev) => {
      const next = !prev;
      saveCramFilterPrefs({ isShuffled: next });
      return next;
    });
    setShuffledSeed(Date.now());
    setCurrentIndex(0);
    setFocusedListIndex(0);
    setIsFlipped(false);
  };

  const handleSpeak = (text: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "zh-CN";
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleToggleReveal = useCallback((verseId: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(verseId)) next.delete(verseId);
      else next.add(verseId);
      return next;
    });
  }, []);

  const handleToggleListMasked = useCallback(() => {
    setIsListMasked((prev) => {
      const next = !prev;
      saveCramFilterPrefs({ isListMasked: next });
      return next;
    });
    setRevealedIds(new Set());
  }, []);

  // Keyboard shortcut handler for card view
  const isGlobalModalOpen = Boolean(appCtx?.showCommandPalette || appCtx?.showShortcuts);
  useEffect(() => {
    if (viewStyle !== "card" || isGlobalModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.tagName === "SELECT" ||
          target.isContentEditable ||
          Boolean(target.closest('[role="button"]')))
      ) {
        return;
      }
      if (e.altKey || e.ctrlKey || e.metaKey) return;

      if (e.code === "Space") { e.preventDefault(); handleFlip(); }
      else if (e.code === "ArrowRight") { e.preventDefault(); handleNext(); }
      else if (e.code === "ArrowLeft") { e.preventDefault(); handlePrev(); }
      else if (!e.repeat && e.key === "1" && currentVerse) { e.preventDefault(); handleRateAndAdvance(currentVerse.id, "stuck"); }
      else if (!e.repeat && e.key === "2" && currentVerse) { e.preventDefault(); handleRateAndAdvance(currentVerse.id, "doubt"); }
      else if (!e.repeat && e.key === "3" && currentVerse) { e.preventDefault(); handleRateAndAdvance(currentVerse.id, "mastered"); }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewStyle, isGlobalModalOpen, currentVerse, handleFlip, handleNext, handlePrev, handleRateAndAdvance]);

  // Keyboard shortcut handler for list reference / mask view
  useEffect(() => {
    if (viewStyle !== "list" || isGlobalModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.tagName === "SELECT" ||
          target.isContentEditable ||
          Boolean(target.closest('[role="button"]')))
      ) {
        return;
      }
      if (e.altKey || e.ctrlKey || e.metaKey) return;

      if (e.code === "ArrowDown" || e.key === "j" || e.key === "J") {
        if (filteredVerses.length === 0) return;
        e.preventDefault();
        const nextIdx = !listKeyboardActive
          ? Math.min(focusedListIndex, filteredVerses.length - 1)
          : Math.min(filteredVerses.length - 1, focusedListIndex + 1);
        setListKeyboardActive(true);
        setFocusedListIndex(nextIdx);
        document
          .querySelector(`[data-cram-index="${nextIdx}"]`)
          ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      } else if (e.code === "ArrowUp" || e.key === "k" || e.key === "K") {
        if (filteredVerses.length === 0) return;
        e.preventDefault();
        const nextIdx = !listKeyboardActive
          ? Math.min(focusedListIndex, filteredVerses.length - 1)
          : Math.max(0, focusedListIndex - 1);
        setListKeyboardActive(true);
        setFocusedListIndex(nextIdx);
        document
          .querySelector(`[data-cram-index="${nextIdx}"]`)
          ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      } else if (e.code === "Space") {
        if (isListMasked && filteredVerses.length > 0) {
          e.preventDefault();
          const idx = Math.min(focusedListIndex, filteredVerses.length - 1);
          const targetVerse = filteredVerses[idx];
          if (targetVerse) {
            setListKeyboardActive(true);
            handleToggleReveal(targetVerse.id);
            sound.playReveal();
          }
        }
      } else if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        handleToggleListMasked();
      } else if (e.key === "r" || e.key === "R") {
        if (isListMasked) {
          e.preventDefault();
          setRevealedIds((prev) => {
            const allRevealed =
              filteredVerses.length > 0 && filteredVerses.every((v) => prev.has(v.id));
            return allRevealed ? new Set() : new Set(filteredVerses.map((v) => v.id));
          });
        }
      } else if (!e.repeat && (e.key === "1" || e.key === "2" || e.key === "3")) {
        if (filteredVerses.length === 0) return;
        const idx = Math.min(focusedListIndex, filteredVerses.length - 1);
        const targetVerse = filteredVerses[idx];
        if (!targetVerse) return;
        e.preventDefault();
        setListKeyboardActive(true);
        const rating: CramRating =
          e.key === "1" ? "stuck" : e.key === "2" ? "doubt" : "mastered";
        handleRate(targetVerse.id, rating);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    viewStyle,
    isGlobalModalOpen,
    filteredVerses,
    focusedListIndex,
    listKeyboardActive,
    isListMasked,
    handleToggleReveal,
    handleToggleListMasked,
    handleRate,
  ]);

  const totalVersesCount = CORE_GOLDEN_VERSES.length;
  const masteredCount = useMemo(
    () => Object.values(ratings).filter((r) => r === "mastered").length,
    [ratings]
  );
  const weakCount = useMemo(
    () => Object.values(ratings).filter((r) => r === "stuck" || r === "doubt").length,
    [ratings]
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-5 space-y-5">
      <CramHeaderFilters
        viewStyle={viewStyle}
        onChangeViewStyle={(nextStyle) => {
          setViewStyle(nextStyle);
          setListKeyboardActive(false);
          saveCramFilterPrefs({ viewStyle: nextStyle });
        }}
        masteredCount={masteredCount}
        totalVersesCount={totalVersesCount}
        moduleOptions={moduleOptions}
        activeModule={activeModule}
        onSelectModule={(modId) => {
          setActiveModule(modId);
          saveCramFilterPrefs({ activeModule: modId });
          setFilterArticleId(null);
          setOnlyMustFreq(false);
          setCurrentIndex(0);
          setFocusedListIndex(0);
          setIsFlipped(false);
        }}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          setCurrentIndex(0);
          setFocusedListIndex(0);
          setIsFlipped(false);
        }}
        onlyWeak={onlyWeak}
        onToggleOnlyWeak={() => {
          setOnlyWeak((prev) => {
            const next = !prev;
            saveCramFilterPrefs({ onlyWeak: next });
            return next;
          });
          setCurrentIndex(0);
          setFocusedListIndex(0);
          setIsFlipped(false);
        }}
        weakCount={weakCount}
        onlyMustFreq={onlyMustFreq}
        mustFreqCount={mustFreqCount}
        onToggleOnlyMustFreq={() => {
          setOnlyMustFreq((prev) => !prev);
          setCurrentIndex(0);
          setFocusedListIndex(0);
          setIsFlipped(false);
        }}
        isShuffled={isShuffled}
        onToggleShuffle={handleToggleShuffle}
        isListMasked={isListMasked}
        onToggleListMasked={handleToggleListMasked}
      />

      {filterArticleId && (
        <div className="bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/50 rounded-xl px-3.5 py-2 flex items-center justify-between gap-3 text-xs text-amber-900 dark:text-amber-200">
          <span>
            当前仅背《{ARTICLE_INDEX_MAP[filterArticleId]?.title ?? "本篇"}》高频句（共 {filteredVerses.length} 句）
          </span>
          <button
            type="button"
            onClick={() => {
              setFilterArticleId(null);
              setOnlyMustFreq(false);
              setCurrentIndex(0);
              setFocusedListIndex(0);
              setIsFlipped(false);
            }}
            className="shrink-0 font-semibold text-amber-700 dark:text-amber-300 hover:underline underline-offset-2"
          >
            查看全册金句
          </button>
        </div>
      )}

      {!filterArticleId && activeModule === "XB_2" && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs">
          <span className="text-zinc-600 dark:text-zinc-400">
            各篇长文拆解、补全译文与节选外真题已归入对应篇目的「典库精读 / 理解大意」中。
          </span>
          <button
            type="button"
            onClick={() => {
              appCtx?.navigateToArticle("art_xb2_01", "scenario", {
                scenarioModule: "XB_2",
                scenarioQuestionIndex: 0
              });
            }}
            className="shrink-0 px-3 py-1 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-semibold flex items-center gap-1.5 hover:bg-zinc-800 dark:hover:bg-white transition-colors"
          >
            <Target className="w-3.5 h-3.5" />
            <span>刷选必中真题 ({xb2ScenarioCount})</span>
          </button>
        </div>
      )}

      {/* Progress Restored Toast */}
      {hasRestoredNotice && currentIndex > 0 && filteredVerses.length > 0 && (
        <div className="bg-red-50/50 dark:bg-red-950/20 border border-red-200/70 dark:border-red-900/40 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs text-zinc-700 dark:text-zinc-300">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span>
              已接续抱佛脚进度至<strong>第 {currentIndex + 1} 句</strong>（共{" "}
              {filteredVerses.length} 句）
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setCurrentIndex(0);
                setIsFlipped(false);
                setHasRestoredNotice(false);
              }}
              className="text-[11px] font-medium text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 underline underline-offset-2 flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>从第 1 句开始</span>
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
      )}

      {/* Main Content: Empty / Card View / List View */}
      {filteredVerses.length === 0 ? (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-12 text-center space-y-3">
          <BookOpen className="w-8 h-8 mx-auto text-zinc-300 dark:text-zinc-600" />
          <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
            未找到符合条件的金句条目
          </p>
          <button
            onClick={() => {
              setActiveModule("ALL");
              setSearchQuery("");
              setOnlyWeak(false);
              setOnlyMustFreq(false);
              setFilterArticleId(null);
              saveCramFilterPrefs({ activeModule: "ALL", onlyWeak: false });
              setCurrentIndex(0);
              setFocusedListIndex(0);
              setIsFlipped(false);
            }}
            className="text-xs text-red-600 dark:text-red-400 hover:underline"
          >
            清除筛选条件
          </button>
        </div>
      ) : viewStyle === "card" && currentVerse ? (
        <CramCardPractice
          currentVerse={currentVerse}
          currentIndex={currentIndex}
          totalCount={filteredVerses.length}
          isFlipped={isFlipped}
          currentRating={ratings[currentVerse.id]}
          onFlip={handleFlip}
          onPrev={handlePrev}
          onNext={handleNext}
          onRateAndAdvance={handleRateAndAdvance}
          onSpeak={handleSpeak}
        />
      ) : (
        <CramReferenceList
          verses={filteredVerses}
          ratings={ratings}
          isListMasked={isListMasked}
          revealedIds={revealedIds}
          onToggleReveal={handleToggleReveal}
          onRate={handleRate}
          onSpeak={handleSpeak}
          focusedIndex={focusedListIndex}
          isKeyboardActive={listKeyboardActive}
          onFocusIndex={(idx) => {
            setFocusedListIndex(idx);
            setListKeyboardActive(true);
          }}
        />
      )}
    </div>
  );
};

export default CramModeView;
