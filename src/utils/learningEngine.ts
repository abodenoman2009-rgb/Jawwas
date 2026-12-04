import type {
  CEFRLevel,
  DailyGoalMinutes,
  Exercise,
  LearningTopic,
  LessonStatusFilter,
  SrsState,
  UserProgressState,
  WordMasteryLevel,
} from '../types';

export const MAX_HEARTS = 5;
export const HEART_REGEN_MS = 20 * 60 * 1000;

export function formatDateKey(date: Date = new Date()): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysToDateKey(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + days);
  return formatDateKey(dt);
}

export function getPreviousDateKey(dateKey: string): string {
  return addDaysToDateKey(dateKey, -1);
}

export function calculateStreakUpdate(
  lastActive: string,
  currentStreak: number,
  todayKey: string,
): { streakDays: number; lastActive: string; incremented: boolean } {
  if (lastActive === todayKey) {
    return {
      streakDays: Math.max(1, currentStreak),
      lastActive: todayKey,
      incremented: false,
    };
  }
  const yesterdayKey = getPreviousDateKey(todayKey);
  if (lastActive === yesterdayKey) {
    return {
      streakDays: currentStreak + 1,
      lastActive: todayKey,
      incremented: true,
    };
  }
  return {
    streakDays: 1,
    lastActive: todayKey,
    incremented: true,
  };
}

export function deriveMasteryLevel(repetitions: number, intervalDays: number): WordMasteryLevel {
  if (repetitions >= 4 && intervalDays >= 14) return 'mastered';
  if (repetitions >= 2) return 'reviewing';
  if (repetitions === 1) return 'learning';
  return 'new';
}

export function calculateNextSrsState(
  current: SrsState | undefined,
  isCorrect: boolean,
  todayKey: string,
  wordId: string,
  meta?: { level?: CEFRLevel; topicId?: string },
): SrsState {
  const prevEase = current?.ease ?? 2.5;
  const prevMistakes = current?.mistakesCount ?? 0;
  const prevCorrect = current?.correctCount ?? 0;
  const level = meta?.level ?? current?.level;
  const topicId = meta?.topicId ?? current?.topicId;

  if (!isCorrect) {
    const nextEase = Math.max(1.3, Number((prevEase - 0.2).toFixed(2)));
    return {
      wordId,
      ease: nextEase,
      intervalDays: 1,
      repetitions: 0,
      nextReview: todayKey,
      mistakesCount: prevMistakes + 1,
      correctCount: prevCorrect,
      lastReviewedAt: todayKey,
      masteryLevel: current ? 'learning' : 'new',
      ...(level ? { level } : {}),
      ...(topicId ? { topicId } : {}),
    };
  }

  const repetitions = (current?.repetitions ?? 0) + 1;
  const nextEase = Math.min(3.0, Number((prevEase + 0.08).toFixed(2)));
  let intervalDays = 1;
  if (repetitions === 1) {
    intervalDays = 1;
  } else if (repetitions === 2) {
    intervalDays = 3;
  } else {
    intervalDays = Math.max(1, Math.round((current?.intervalDays ?? 1) * nextEase));
  }

  return {
    wordId,
    ease: nextEase,
    intervalDays,
    repetitions,
    nextReview: addDaysToDateKey(todayKey, intervalDays),
    mistakesCount: prevMistakes,
    correctCount: prevCorrect + 1,
    lastReviewedAt: todayKey,
    masteryLevel: deriveMasteryLevel(repetitions, intervalDays),
    ...(level ? { level } : {}),
    ...(topicId ? { topicId } : {}),
  };
}

export function isSrsDue(item: SrsState, todayKey: string): boolean {
  return item.nextReview <= todayKey;
}

export function sortDueSrsItems(items: SrsState[], todayKey: string): SrsState[] {
  return [...items]
    .filter((item) => isSrsDue(item, todayKey))
    .sort((a, b) => {
      if (b.mistakesCount !== a.mistakesCount) {
        return b.mistakesCount - a.mistakesCount;
      }
      if (a.nextReview !== b.nextReview) {
        return a.nextReview.localeCompare(b.nextReview);
      }
      if (a.repetitions !== b.repetitions) {
        return a.repetitions - b.repetitions;
      }
      return a.wordId.localeCompare(b.wordId);
    });
}

export function getTopicStatus(
  topicId: string,
  user: Pick<UserProgressState, 'lessonProgress' | 'topicStars' | 'completedLessonIds'>,
): 'not_started' | 'in_progress' | 'completed' | 'needs_review' {
  const rec = user.lessonProgress?.[topicId];
  if (rec) return rec.status;
  if ((user.topicStars?.[topicId] ?? 0) > 0) return 'completed';
  if (user.completedLessonIds?.includes(`topic-${topicId}`)) return 'completed';
  return 'not_started';
}

export function selectDailySessionTopic(
  topicsInLevel: LearningTopic[],
  level: CEFRLevel,
  minutes: DailyGoalMinutes,
  user: Pick<
    UserProgressState,
    'dailySession' | 'lessonProgress' | 'topicStars' | 'completedLessonIds'
  >,
  todayKey: string,
): LearningTopic | undefined {
  if (topicsInLevel.length === 0) return undefined;

  if (
    user.dailySession &&
    user.dailySession.date === todayKey &&
    user.dailySession.level === level &&
    user.dailySession.minutes === minutes &&
    !user.dailySession.completed
  ) {
    const pinned = topicsInLevel.find((t) => t.id === user.dailySession?.topicId);
    if (pinned) return pinned;
  }

  const needsReview = topicsInLevel.find(
    (t) => getTopicStatus(t.id, user) === 'needs_review',
  );
  if (needsReview) return needsReview;

  const inProgress = topicsInLevel.find(
    (t) => getTopicStatus(t.id, user) === 'in_progress',
  );
  if (inProgress) return inProgress;

  const uncompleted = topicsInLevel.find(
    (t) => getTopicStatus(t.id, user) === 'not_started',
  );
  if (uncompleted) return uncompleted;

  const sortedByLowestStars = [...topicsInLevel].sort((a, b) => {
    const starsA = user.lessonProgress?.[a.id]?.stars ?? user.topicStars?.[a.id] ?? 0;
    const starsB = user.lessonProgress?.[b.id]?.stars ?? user.topicStars?.[b.id] ?? 0;
    return starsA - starsB;
  });
  return sortedByLowestStars[0];
}

export function filterTopicsForPath(
  topics: LearningTopic[],
  user: Pick<UserProgressState, 'lessonProgress' | 'topicStars' | 'completedLessonIds'>,
  options: {
    search?: string;
    statusFilter?: LessonStatusFilter;
  },
): LearningTopic[] {
  const q = (options.search ?? '').trim().toLowerCase();
  const statusFilter = options.statusFilter ?? 'all';

  return topics.filter((topic) => {
    if (statusFilter !== 'all') {
      const st = getTopicStatus(topic.id, user);
      if (st !== statusFilter) return false;
    }
    if (!q) return true;
    return (
      topic.title.toLowerCase().includes(q) ||
      topic.titleAr.toLowerCase().includes(q) ||
      topic.unitGroupAr.toLowerCase().includes(q) ||
      String(topic.orderNo) === q ||
      topic.words.some(
        (w) =>
          w.word.toLowerCase().includes(q) || w.translationAr.toLowerCase().includes(q),
      )
    );
  });
}

export function normalizeAnswerText(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[.,!?;:'"؟،؛\-()]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ');
}

export function evaluateExerciseAnswer(
  exercise: Exercise,
  userInput: string | string[] | Record<string, string>,
): { isCorrect: boolean; feedbackAr: string } {
  if (exercise.type === 'match') {
    const pairs = exercise.pairs ?? [];
    if (typeof userInput === 'string' && userInput === 'matched_all') {
      return {
        isCorrect: true,
        feedbackAr: exercise.explanationAr,
      };
    }
    if (typeof userInput === 'object' && !Array.isArray(userInput)) {
      const allMatched =
        pairs.length > 0 && pairs.every((pair) => userInput[pair.en] === pair.ar);
      return {
        isCorrect: allMatched,
        feedbackAr: allMatched
          ? exercise.explanationAr
          : 'تأكّد من مطابقة جميع الكلمات الإنجليزية بمعانيها الصحيحة.',
      };
    }
    return {
      isCorrect: false,
      feedbackAr: 'أكمل مطابقة جميع الأزواج أولاً.',
    };
  }

  const rawString = Array.isArray(userInput)
    ? userInput.join(' ')
    : typeof userInput === 'string'
      ? userInput
      : '';

  const normalizedUser = normalizeAnswerText(rawString);
  if (!normalizedUser) {
    return {
      isCorrect: false,
      feedbackAr: 'يرجى إدخال أو اختيار إجابة أولاً.',
    };
  }

  const targets = [exercise.targetText, ...(exercise.acceptableAnswers ?? [])].map(
    normalizeAnswerText,
  );

  if (targets.includes(normalizedUser)) {
    return {
      isCorrect: true,
      feedbackAr: exercise.explanationAr,
    };
  }

  if (exercise.type === 'speak') {
    const expectedTokens = normalizeAnswerText(exercise.targetText).split(' ');
    const userTokens = new Set(normalizedUser.split(' '));
    const matchedCount = expectedTokens.filter((token) => userTokens.has(token)).length;
    const ratio = expectedTokens.length > 0 ? matchedCount / expectedTokens.length : 0;
    if (ratio >= 0.7) {
      return {
        isCorrect: true,
        feedbackAr: exercise.explanationAr,
      };
    }
  }

  return {
    isCorrect: false,
    feedbackAr: `الإجابة الصحيحة هي: ${exercise.targetText}`,
  };
}

export function calculateRegeneratedHearts(
  hearts: number,
  heartsUpdatedAt: number,
  nowMs: number,
  regenIntervalMs: number = HEART_REGEN_MS,
): { hearts: number; heartsUpdatedAt: number } {
  if (hearts >= MAX_HEARTS) {
    return { hearts: MAX_HEARTS, heartsUpdatedAt: nowMs };
  }
  const elapsed = Math.max(0, nowMs - heartsUpdatedAt);
  const gained = Math.floor(elapsed / regenIntervalMs);
  if (gained <= 0) {
    return { hearts, heartsUpdatedAt };
  }
  const nextHearts = Math.min(MAX_HEARTS, hearts + gained);
  return {
    hearts: nextHearts,
    heartsUpdatedAt:
      nextHearts >= MAX_HEARTS ? nowMs : heartsUpdatedAt + gained * regenIntervalMs,
  };
}

export function evaluateEarnedBadges(input: {
  completedLessonIds: string[];
  totalXp: number;
  streakDays: number;
  srsReviewedCount: number;
  perfectLessonsCount: number;
  existingBadges: string[];
}): string[] {
  const badges = new Set(input.existingBadges);
  if (input.completedLessonIds.length >= 1) badges.add('first_lesson');
  if (input.completedLessonIds.length >= 4) badges.add('unit_finisher');
  if (input.totalXp >= 50) badges.add('xp_50');
  if (input.totalXp >= 150) badges.add('xp_150');
  if (input.streakDays >= 3) badges.add('streak_3');
  if (input.srsReviewedCount >= 3) badges.add('srs_guardian');
  if (input.perfectLessonsCount >= 1) badges.add('perfect_score');
  return Array.from(badges);
}

export function evaluateTypingPrefix(
  target: string,
  candidate: string,
): { valid: boolean; completed: boolean; matchedLength: number } {
  const lowerTarget = target.toLowerCase();
  const lowerCandidate = candidate.toLowerCase();
  if (!lowerTarget.startsWith(lowerCandidate)) {
    return { valid: false, completed: false, matchedLength: 0 };
  }
  return {
    valid: true,
    completed: lowerCandidate.length === lowerTarget.length,
    matchedLength: lowerCandidate.length,
  };
}
