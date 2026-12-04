import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AppShell } from './components/AppShell';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LeaderboardView } from './components/LeaderboardView';
import { LessonPlayer } from './components/LessonPlayer';
import { LessonSummaryView } from './components/LessonSummaryView';
import { PracticeHubView } from './components/PracticeHubView';
import { ProfileView } from './components/ProfileView';
import { SavedWordsView } from './components/SavedWordsView';
import { SrsReviewView } from './components/SrsReviewView';
import { TopicLessonPlayer, type TopicLessonOutcome } from './components/TopicLessonPlayer';
import { TopicPathView } from './components/TopicPathView';
import { DEMO_LEADERBOARD, UNITS } from './data/curriculum';
import { getWordMetaById, LEARNING_TOPICS } from './data/learnTopics';
import { auth, googleProvider, testFirestoreConnection } from './firebase';
import type {
  AppTab,
  CEFRLevel,
  CustomExerciseItem,
  DailyGoalMinutes,
  Exercise,
  LeaderboardLearner,
  LearningTopic,
  Lesson,
  LessonProgressRecord,
  LessonStage,
  SavedWordEntry,
  TopicWord,
  UserProgressState,
} from './types';
import {
  calculateNextSrsState,
  calculateRegeneratedHearts,
  calculateStreakUpdate,
  evaluateEarnedBadges,
  formatDateKey,
  isSrsDue,
} from './utils/learningEngine';
import {
  deleteCustomExerciseFromFirestore,
  deleteSavedWordFromFirestore,
  deriveTopicStarsFromProgress,
  fetchLeaderboardFromFirestore,
  loadLocalState,
  loadUserFromFirestore,
  recordXpEventToFirestore,
  saveCustomExerciseToFirestore,
  saveLessonProgressToFirestore,
  saveLocalState,
  saveSavedWordToFirestore,
  saveSrsItemToFirestore,
  syncUserProfileToFirestore,
} from './utils/storage';

interface CompletedSummary {
  lessonTitleAr: string;
  xpEarned: number;
  correctCount: number;
  totalCount: number;
  streakDays: number;
  newlyEarnedBadgeIds: string[];
}

function mergeSavedWords(
  remote: SavedWordEntry[],
  local: SavedWordEntry[],
): SavedWordEntry[] {
  const map = new Map<string, SavedWordEntry>();
  for (const item of remote) map.set(item.word, item);
  for (const item of local) {
    if (!map.has(item.word)) map.set(item.word, item);
  }
  return Array.from(map.values());
}

function mergeLessonProgress(
  remote: Record<string, LessonProgressRecord>,
  local: Record<string, LessonProgressRecord>,
): Record<string, LessonProgressRecord> {
  const merged: Record<string, LessonProgressRecord> = { ...remote };
  for (const [id, localRec] of Object.entries(local)) {
    const remoteRec = merged[id];
    if (!remoteRec) {
      merged[id] = localRec;
    } else {
      merged[id] = {
        ...remoteRec,
        stars: Math.max(remoteRec.stars, localRec.stars),
        bestScore: Math.max(remoteRec.bestScore, localRec.bestScore),
        lastScore: localRec.updatedAt > remoteRec.updatedAt ? localRec.lastScore : remoteRec.lastScore,
        status:
          remoteRec.status === 'completed' || localRec.status === 'completed'
            ? 'completed'
            : remoteRec.status === 'needs_review' || localRec.status === 'needs_review'
              ? 'needs_review'
              : 'in_progress',
        attempts: Math.max(remoteRec.attempts, localRec.attempts),
      };
    }
  }
  return merged;
}

function AppContent() {
  const [user, setUser] = useState<UserProgressState>(() => {
    const local = loadLocalState();
    const regen = calculateRegeneratedHearts(local.hearts, local.heartsUpdatedAt, Date.now());
    return { ...local, hearts: regen.hearts, heartsUpdatedAt: regen.heartsUpdatedAt };
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = window.localStorage.getItem('catlangu_theme');
      if (savedTheme === 'light') return false;
    }
    return true;
  });

  const [activeTab, setActiveTab] = useState<AppTab>('learn');
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel>(() => loadLocalState().level || 'A1');
  const [showSavedWords, setShowSavedWords] = useState(false);

  const [activeTopic, setActiveTopic] = useState<LearningTopic | null>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return LEARNING_TOPICS[0] ?? null;
      }
    }
    return null;
  });
  const [activeTopicDailyMinutes, setActiveTopicDailyMinutes] = useState<DailyGoalMinutes | undefined>(
    undefined,
  );

  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [summary, setSummary] = useState<CompletedSummary | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [remoteLeaderboard, setRemoteLeaderboard] = useState<LeaderboardLearner[]>([]);
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const isSignedIn = user.uid !== 'guest';

  // Sync .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('catlangu_theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  // Persist local state
  useEffect(() => {
    saveLocalState(user);
  }, [user]);

  // Startup Firestore connectivity validation + Auth listener
  useEffect(() => {
    testFirestoreConnection();
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        try {
          const remoteState = await loadUserFromFirestore(
            fbUser.uid,
            fbUser.displayName || 'متعلّم Catlangu',
            fbUser.email || '',
          );
          setUser((prev) => {
            const mergedProgress = mergeLessonProgress(
              remoteState.lessonProgress,
              prev.lessonProgress,
            );
            const mergedStars = deriveTopicStarsFromProgress(
              mergedProgress,
              { ...remoteState.topicStars, ...prev.topicStars },
            );
            const mergedSaved = mergeSavedWords(remoteState.savedWords, prev.savedWords);
            const mergedCompletedIds = Array.from(
              new Set([...remoteState.completedLessonIds, ...prev.completedLessonIds]),
            );
            return {
              ...remoteState,
              savedWords: mergedSaved,
              lessonProgress: mergedProgress,
              topicStars: mergedStars,
              completedLessonIds: mergedCompletedIds,
              lastTopicId: remoteState.lastTopicId ?? prev.lastTopicId,
              dailySession: remoteState.dailySession ?? prev.dailySession,
              todayXp:
                remoteState.lastActive === formatDateKey()
                  ? Math.max(prev.todayXp, remoteState.todayXp)
                  : prev.lastActive === formatDateKey()
                    ? prev.todayXp
                    : 0,
            };
          });
          const lb = await fetchLeaderboardFromFirestore();
          setRemoteLeaderboard(lb);
        } catch {
          setAuthNotice('تعذّر مزامنة البيانات السحابية حالياً؛ يستمر الحفظ محلياً.');
        }
      }
    });
    return () => unsub();
  }, []);

  const dueReviewCount = useMemo(() => {
    const today = formatDateKey();
    return Object.values(user.srsItems).filter((item) => isSrsDue(item, today)).length;
  }, [user.srsItems]);

  const dueReviewTopicWords = useMemo<TopicWord[]>(() => {
    const today = formatDateKey();
    const words: TopicWord[] = [];
    for (const item of Object.values(user.srsItems)) {
      if (!isSrsDue(item, today)) continue;
      const meta = getWordMetaById(item.wordId);
      if (meta) words.push(meta);
    }
    return words;
  }, [user.srsItems]);

  const practiceLessons = useMemo(() => UNITS.flatMap((u) => u.lessons), []);

  const combinedLeaderboard = useMemo(() => {
    const map = new Map<string, LeaderboardLearner>();
    for (const demo of DEMO_LEADERBOARD) {
      map.set(demo.uid, demo);
    }
    for (const remote of remoteLeaderboard) {
      map.set(remote.uid, {
        ...remote,
        isCurrentUser: remote.uid === user.uid,
      });
    }
    map.set(user.uid, {
      uid: user.uid,
      displayName: user.displayName,
      level: user.level,
      weeklyXp: user.weeklyXp,
      streakDays: user.streakDays,
      isCurrentUser: true,
    });
    return Array.from(map.values()).sort((a, b) => b.weeklyXp - a.weeklyXp);
  }, [remoteLeaderboard, user]);

  const handleToggleSaveWord = (entry: SavedWordEntry) => {
    setUser((prev) => {
      const exists = prev.savedWords.some((s) => s.word === entry.word);
      const nextSaved = exists
        ? prev.savedWords.filter((s) => s.word !== entry.word)
        : [entry, ...prev.savedWords];

      if (prev.uid !== 'guest') {
        if (exists) {
          deleteSavedWordFromFirestore(prev.uid, entry.word).catch(() => {});
        } else {
          saveSavedWordToFirestore(prev.uid, entry).catch(() => {});
        }
      }
      return { ...prev, savedWords: nextSaved };
    });
  };

  const handleRemoveSavedWord = (word: string) => {
    setUser((prev) => {
      if (prev.uid !== 'guest') {
        deleteSavedWordFromFirestore(prev.uid, word).catch(() => {});
      }
      return {
        ...prev,
        savedWords: prev.savedWords.filter((s) => s.word !== word),
      };
    });
  };

  const handleWordMastered = useCallback(
    (wordId: string, meta?: { level: CEFRLevel; topicId: string }) => {
      const today = formatDateKey();
      setUser((prev) => {
        const nextSrs = calculateNextSrsState(prev.srsItems[wordId], true, today, wordId, meta);
        const updated = {
          ...prev,
          srsItems: { ...prev.srsItems, [wordId]: nextSrs },
        };
        if (updated.uid !== 'guest') {
          saveSrsItemToFirestore(updated.uid, nextSrs).catch(() => {});
        }
        return updated;
      });
    },
    [],
  );

  const handleWordMistake = useCallback(
    (wordId: string, meta?: { level: CEFRLevel; topicId: string }) => {
      const today = formatDateKey();
      setUser((prev) => {
        const nextSrs = calculateNextSrsState(prev.srsItems[wordId], false, today, wordId, meta);
        const updated = {
          ...prev,
          srsItems: { ...prev.srsItems, [wordId]: nextSrs },
        };
        if (updated.uid !== 'guest') {
          saveSrsItemToFirestore(updated.uid, nextSrs).catch(() => {});
        }
        return updated;
      });
    },
    [],
  );

  const handleSaveTopicProgress = useCallback(
    (topic: LearningTopic, stage: LessonStage, stepIndex: number) => {
      if (stage === 'results') return;
      const nowIso = new Date().toISOString();
      setUser((prev) => {
        const existing = prev.lessonProgress[topic.id];
        const nextRecord: LessonProgressRecord = {
          lessonId: topic.id,
          level: topic.level,
          stars: existing?.stars ?? prev.topicStars[topic.id] ?? 0,
          bestScore: existing?.bestScore ?? 0,
          lastScore: existing?.lastScore ?? 0,
          status: existing?.status === 'completed' ? 'completed' : 'in_progress',
          lastStage: stage,
          lastStepIndex: stepIndex,
          attempts: existing?.attempts ?? 0,
          completedAt: existing?.completedAt,
          updatedAt: nowIso,
        };

        const nextDailySession =
          prev.dailySession && prev.dailySession.topicId === topic.id
            ? { ...prev.dailySession, currentStepIndex: stepIndex }
            : prev.dailySession;

        const nextState: UserProgressState = {
          ...prev,
          lastTopicId: topic.id,
          dailySession: nextDailySession,
          lessonProgress: {
            ...prev.lessonProgress,
            [topic.id]: nextRecord,
          },
        };

        if (nextState.uid !== 'guest') {
          saveLessonProgressToFirestore(nextState.uid, nextRecord).catch(() => {});
        }
        return nextState;
      });
    },
    [],
  );

  const handleCompleteTopic = (topic: LearningTopic, outcome: TopicLessonOutcome) => {
    const today = formatDateKey();
    const nowIso = new Date().toISOString();
    setUser((prev) => {
      const streak = calculateStreakUpdate(prev.lastActive, prev.streakDays, today);
      const completedLessonIds = Array.from(
        new Set([...prev.completedLessonIds, `topic-${topic.id}`]),
      );
      const totalXp = prev.totalXp + outcome.xpEarned;
      const weeklyXp = prev.weeklyXp + outcome.xpEarned;
      const todayXp = (prev.lastActive === today ? prev.todayXp : 0) + outcome.xpEarned;
      const isPerfect = outcome.scorePercent >= 95;
      const perfectLessonsCount = prev.perfectLessonsCount + (isPerfect ? 1 : 0);

      const nextBadges = evaluateEarnedBadges({
        completedLessonIds,
        totalXp,
        streakDays: streak.streakDays,
        srsReviewedCount: prev.srsReviewedCount,
        perfectLessonsCount,
        existingBadges: prev.earnedBadges,
      });

      const prevRec = prev.lessonProgress[topic.id];
      const nextStars = Math.max(prevRec?.stars ?? prev.topicStars[topic.id] ?? 0, outcome.stars);
      const nextRecord: LessonProgressRecord = {
        lessonId: topic.id,
        level: topic.level,
        stars: nextStars,
        bestScore: Math.max(prevRec?.bestScore ?? 0, outcome.scorePercent),
        lastScore: outcome.scorePercent,
        status: outcome.scorePercent < 60 ? 'needs_review' : 'completed',
        lastStage: 'results',
        lastStepIndex: 0,
        attempts: (prevRec?.attempts ?? 0) + 1,
        completedAt: nowIso,
        updatedAt: nowIso,
      };

      const xpEvent = {
        id: `xp-${Date.now()}`,
        amount: outcome.xpEarned,
        source: `topic:${topic.id}`,
        createdAt: nowIso,
      };

      const nextDailySession =
        prev.dailySession && prev.dailySession.topicId === topic.id
          ? { ...prev.dailySession, completed: true }
          : prev.dailySession;

      const nextState: UserProgressState = {
        ...prev,
        totalXp,
        weeklyXp,
        todayXp,
        streakDays: streak.streakDays,
        lastActive: streak.lastActive,
        lastTopicId: topic.id,
        dailySession: nextDailySession,
        completedLessonIds,
        topicStars: { ...prev.topicStars, [topic.id]: nextStars },
        lessonProgress: { ...prev.lessonProgress, [topic.id]: nextRecord },
        perfectLessonsCount,
        earnedBadges: nextBadges,
        xpEvents: [xpEvent, ...prev.xpEvents].slice(0, 50),
      };

      if (nextState.uid !== 'guest') {
        syncUserProfileToFirestore(nextState).catch(() => {});
        saveLessonProgressToFirestore(nextState.uid, nextRecord).catch(() => {});
        recordXpEventToFirestore(nextState.uid, xpEvent).catch(() => {});
      }
      return nextState;
    });
    setActiveTopic(null);
    setActiveTopicDailyMinutes(undefined);
  };

  const handleSelectDailyGoalMinutes = (minutes: DailyGoalMinutes) => {
    setUser((prev) => {
      const next = { ...prev, dailyGoalMinutes: minutes };
      if (next.uid !== 'guest') {
        syncUserProfileToFirestore(next).catch(() => {});
      }
      return next;
    });
  };

  const handleStartDailySession = (topic: LearningTopic, minutes: DailyGoalMinutes) => {
    const today = formatDateKey();
    setUser((prev) => {
      const next: UserProgressState = {
        ...prev,
        dailyGoalMinutes: minutes,
        lastTopicId: topic.id,
        dailySession: {
          date: today,
          level: topic.level,
          minutes,
          topicId: topic.id,
          currentStepIndex:
            prev.dailySession?.date === today && prev.dailySession.topicId === topic.id
              ? prev.dailySession.currentStepIndex
              : 0,
          completed: false,
        },
      };
      if (next.uid !== 'guest') {
        syncUserProfileToFirestore(next).catch(() => {});
      }
      return next;
    });
    setSummary(null);
    setActiveTopicDailyMinutes(minutes);
    setActiveTopic(topic);
  };

  const handleExerciseResult = (exercise: Exercise, isCorrect: boolean) => {
    const today = formatDateKey();
    setUser((prev) => {
      const nextHearts = isCorrect ? prev.hearts : Math.max(0, prev.hearts - 1);
      const nextSrs = calculateNextSrsState(
        prev.srsItems[exercise.wordId],
        isCorrect,
        today,
        exercise.wordId,
      );
      const updated: UserProgressState = {
        ...prev,
        hearts: nextHearts,
        heartsUpdatedAt: isCorrect ? prev.heartsUpdatedAt : Date.now(),
        srsItems: {
          ...prev.srsItems,
          [exercise.wordId]: nextSrs,
        },
      };
      if (updated.uid !== 'guest') {
        saveSrsItemToFirestore(updated.uid, nextSrs).catch(() => {});
        syncUserProfileToFirestore(updated).catch(() => {});
      }
      return updated;
    });
  };

  const handleCompleteLesson = (stats: {
    lessonId: string;
    xpEarned: number;
    correctCount: number;
    totalCount: number;
  }) => {
    const today = formatDateKey();
    const isPerfect = stats.correctCount === stats.totalCount;

    setUser((prev) => {
      const streak = calculateStreakUpdate(prev.lastActive, prev.streakDays, today);
      const completedLessonIds = Array.from(
        new Set([...prev.completedLessonIds, stats.lessonId]),
      );
      const totalXp = prev.totalXp + stats.xpEarned;
      const weeklyXp = prev.weeklyXp + stats.xpEarned;
      const todayXp = (prev.lastActive === today ? prev.todayXp : 0) + stats.xpEarned;
      const perfectLessonsCount = prev.perfectLessonsCount + (isPerfect ? 1 : 0);

      const nextBadges = evaluateEarnedBadges({
        completedLessonIds,
        totalXp,
        streakDays: streak.streakDays,
        srsReviewedCount: prev.srsReviewedCount,
        perfectLessonsCount,
        existingBadges: prev.earnedBadges,
      });

      const newlyUnlocked = nextBadges.filter((b) => !prev.earnedBadges.includes(b));
      const xpEvent = {
        id: `xp-${Date.now()}`,
        amount: stats.xpEarned,
        source: `lesson:${stats.lessonId}`,
        createdAt: new Date().toISOString(),
      };

      const nextState: UserProgressState = {
        ...prev,
        totalXp,
        weeklyXp,
        todayXp,
        streakDays: streak.streakDays,
        lastActive: streak.lastActive,
        completedLessonIds,
        perfectLessonsCount,
        earnedBadges: nextBadges,
        xpEvents: [xpEvent, ...prev.xpEvents].slice(0, 50),
      };

      setSummary({
        lessonTitleAr: activeLesson?.titleAr || 'التمرين',
        xpEarned: stats.xpEarned,
        correctCount: stats.correctCount,
        totalCount: stats.totalCount,
        streakDays: streak.streakDays,
        newlyEarnedBadgeIds: newlyUnlocked,
      });

      if (nextState.uid !== 'guest') {
        syncUserProfileToFirestore(nextState).catch(() => {});
        recordXpEventToFirestore(nextState.uid, xpEvent).catch(() => {});
      }
      return nextState;
    });

    setActiveLesson(null);
  };

  const handleSrsReview = (wordId: string, remembered: boolean) => {
    const today = formatDateKey();
    setUser((prev) => {
      const nextSrs = calculateNextSrsState(prev.srsItems[wordId], remembered, today, wordId);
      const xpBonus = remembered ? 5 : 0;
      const nextHearts = remembered ? Math.min(5, prev.hearts + 1) : prev.hearts;
      const nextReviewed = prev.srsReviewedCount + 1;
      const totalXp = prev.totalXp + xpBonus;
      const nextBadges = evaluateEarnedBadges({
        completedLessonIds: prev.completedLessonIds,
        totalXp,
        streakDays: prev.streakDays,
        srsReviewedCount: nextReviewed,
        perfectLessonsCount: prev.perfectLessonsCount,
        existingBadges: prev.earnedBadges,
      });

      const nextState: UserProgressState = {
        ...prev,
        hearts: nextHearts,
        totalXp,
        weeklyXp: prev.weeklyXp + xpBonus,
        todayXp: prev.todayXp + xpBonus,
        srsReviewedCount: nextReviewed,
        earnedBadges: nextBadges,
        srsItems: {
          ...prev.srsItems,
          [wordId]: nextSrs,
        },
      };

      if (nextState.uid !== 'guest') {
        saveSrsItemToFirestore(nextState.uid, nextSrs).catch(() => {});
        syncUserProfileToFirestore(nextState).catch(() => {});
      }
      return nextState;
    });
  };

  const handleStartCustomPractice = (unitId: string, items: CustomExerciseItem[]) => {
    const customLesson: Lesson = {
      id: `custom-${unitId}`,
      unitId,
      orderNo: 99,
      title: 'Custom Practice',
      titleAr: 'تدريب مخصّص',
      xpReward: 15,
      estimatedMinutes: Math.max(1, items.length),
      exercises: items.map((c) => ({
        id: c.id,
        lessonId: `custom-${unitId}`,
        type: c.type,
        promptAr: c.prompt,
        promptEn: c.type === 'listen' ? undefined : c.word,
        audioText: c.word,
        targetText: c.correctAnswer,
        options: c.options,
        wordTiles: c.type === 'order' ? c.word.split(' ') : undefined,
        wordId: 'w-hello',
        explanationAr: `${c.word} تعني ${c.translationAr}`,
      })),
    };
    setSummary(null);
    setActiveLesson(customLesson);
  };

  const handleSignInGoogle = async () => {
    setAuthLoading(true);
    setAuthNotice(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setAuthNotice('تم إلغاء تسجيل الدخول أو تعذّر فتح نافذة المصادقة.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setUser((prev) => ({ ...prev, uid: 'guest', email: '' }));
  };

  const handleRefreshLeaderboard = async () => {
    setLeaderboardLoading(true);
    try {
      const lb = await fetchLeaderboardFromFirestore();
      setRemoteLeaderboard(lb);
    } catch {
      // keep current
    } finally {
      setLeaderboardLoading(false);
    }
  };

  const handleUpdateSettings = (updates: {
    displayName: string;
    level: CEFRLevel;
    dailyGoalXp: number;
    dailyGoalMinutes: DailyGoalMinutes;
  }) => {
    setSelectedLevel(updates.level);
    setUser((prev) => {
      const next = { ...prev, ...updates };
      if (next.uid !== 'guest') {
        syncUserProfileToFirestore(next).catch(() => {});
      }
      return next;
    });
  };

  const handleAddCustomExercise = (item: CustomExerciseItem) => {
    setUser((prev) => {
      const next = {
        ...prev,
        customExercises: [item, ...prev.customExercises],
      };
      if (next.uid !== 'guest') {
        saveCustomExerciseToFirestore(next.uid, item).catch(() => {});
      }
      return next;
    });
  };

  const handleDeleteCustomExercise = (id: string) => {
    setUser((prev) => {
      const next = {
        ...prev,
        customExercises: prev.customExercises.filter((c) => c.id !== id),
      };
      if (next.uid !== 'guest') {
        deleteCustomExerciseFromFirestore(next.uid, id).catch(() => {});
      }
      return next;
    });
  };

  const inActiveSession = Boolean(activeTopic || activeLesson || showSavedWords);
  const activeTopicProgress = activeTopic ? user.lessonProgress[activeTopic.id] : undefined;

  return (
    <AppShell
      activeTab={activeTab}
      onSelectTab={(tab) => {
        setActiveTopic(null);
        setActiveTopicDailyMinutes(undefined);
        setActiveLesson(null);
        setSummary(null);
        setShowSavedWords(false);
        setActiveTab(tab);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }}
      onOpenSavedWords={() => {
        setActiveTopic(null);
        setActiveTopicDailyMinutes(undefined);
        setActiveLesson(null);
        setSummary(null);
        setShowSavedWords(true);
      }}
      displayName={user.displayName}
      savedCount={user.savedWords.length}
      streakDays={user.streakDays}
      dueReviewCount={dueReviewCount}
      isDark={isDark}
      onToggleTheme={() => setIsDark((d) => !d)}
      hideChrome={inActiveSession}
    >
      {authNotice && (
        <div className="mb-4 px-4 py-3 bg-[#ffc400]/15 text-[#d97706] dark:text-[#ffc400] text-xs font-bold rounded-2xl">
          {authNotice}
        </div>
      )}

      {showSavedWords ? (
        <SavedWordsView
          savedWords={user.savedWords}
          onRemoveWord={handleRemoveSavedWord}
          onBack={() => setShowSavedWords(false)}
        />
      ) : activeTopic ? (
        <TopicLessonPlayer
          key={activeTopic.id}
          topic={activeTopic}
          savedWords={user.savedWords}
          initialStage={activeTopicProgress?.lastStage ?? 'intro'}
          initialStepIndex={activeTopicProgress?.lastStepIndex ?? 0}
          dailyMinutes={activeTopicDailyMinutes}
          reviewWords={dueReviewTopicWords}
          onToggleSaveWord={handleToggleSaveWord}
          onWordMastered={handleWordMastered}
          onWordMistake={handleWordMistake}
          onSaveProgress={handleSaveTopicProgress}
          onCompleteTopic={handleCompleteTopic}
          onExit={() => {
            setActiveTopic(null);
            setActiveTopicDailyMinutes(undefined);
          }}
        />
      ) : activeLesson ? (
        <LessonPlayer
          lesson={activeLesson}
          hearts={user.hearts}
          onExerciseResult={handleExerciseResult}
          onCompleteLesson={handleCompleteLesson}
          onExit={() => setActiveLesson(null)}
          onGoToReview={() => {
            setActiveLesson(null);
            setActiveTab('review');
          }}
        />
      ) : summary ? (
        <LessonSummaryView
          lessonTitleAr={summary.lessonTitleAr}
          xpEarned={summary.xpEarned}
          correctCount={summary.correctCount}
          totalCount={summary.totalCount}
          streakDays={summary.streakDays}
          newlyEarnedBadgeIds={summary.newlyEarnedBadgeIds}
          onContinue={() => {
            setSummary(null);
            setActiveTab('learn');
          }}
        />
      ) : activeTab === 'learn' ? (
        <TopicPathView
          topics={LEARNING_TOPICS}
          selectedLevel={selectedLevel}
          onSelectLevel={setSelectedLevel}
          user={user}
          dueReviewCount={dueReviewCount}
          onStartTopic={(topic) => {
            setSummary(null);
            setActiveTopicDailyMinutes(undefined);
            setActiveTopic(topic);
          }}
          onSelectDailyGoalMinutes={handleSelectDailyGoalMinutes}
          onStartDailySession={handleStartDailySession}
          onOpenSavedWords={() => setShowSavedWords(true)}
          onOpenReview={() => setActiveTab('review')}
          onStartPracticeQuiz={(lesson) => {
            setSummary(null);
            setActiveLesson(lesson);
          }}
          practiceLessons={practiceLessons}
        />
      ) : activeTab === 'review' ? (
        <SrsReviewView
          srsItems={user.srsItems}
          hearts={user.hearts}
          selectedLevel={selectedLevel}
          onSubmitReview={handleSrsReview}
        />
      ) : activeTab === 'practice' ? (
        <PracticeHubView
          units={UNITS}
          completedLessonIds={user.completedLessonIds}
          customExercises={user.customExercises}
          onStartLesson={(lesson) => {
            setSummary(null);
            setActiveLesson(lesson);
          }}
          onStartCustomPractice={handleStartCustomPractice}
        />
      ) : activeTab === 'leaderboard' ? (
        <LeaderboardView
          entries={combinedLeaderboard}
          earnedBadges={user.earnedBadges}
          isSignedIn={isSignedIn}
          isLoading={leaderboardLoading}
          onRefresh={handleRefreshLeaderboard}
        />
      ) : (
        <ProfileView
          user={user}
          isSignedIn={isSignedIn}
          authLoading={authLoading}
          onSignInGoogle={handleSignInGoogle}
          onSignOut={handleSignOut}
          onUpdateSettings={handleUpdateSettings}
          onAddCustomExercise={handleAddCustomExercise}
          onDeleteCustomExercise={handleDeleteCustomExercise}
          onOpenSavedWords={() => setShowSavedWords(true)}
        />
      )}
    </AppShell>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
