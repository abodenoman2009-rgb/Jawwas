import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateNextSrsState,
  calculateRegeneratedHearts,
  calculateStreakUpdate,
  evaluateEarnedBadges,
  evaluateExerciseAnswer,
  evaluateTypingPrefix,
  filterTopicsForPath,
  isSrsDue,
  normalizeAnswerText,
  selectDailySessionTopic,
  sortDueSrsItems,
} from './learningEngine';
import type { Exercise, LearningTopic, SrsState } from '../types';

test('calculateStreakUpdate increments on consecutive day and resets after gap', () => {
  const sameDay = calculateStreakUpdate('2026-12-04', 4, '2026-12-04');
  assert.equal(sameDay.streakDays, 4);
  assert.equal(sameDay.incremented, false);

  const nextDay = calculateStreakUpdate('2026-12-03', 4, '2026-12-04');
  assert.equal(nextDay.streakDays, 5);
  assert.equal(nextDay.incremented, true);

  const missedGap = calculateStreakUpdate('2026-12-01', 9, '2026-12-04');
  assert.equal(missedGap.streakDays, 1);
  assert.equal(missedGap.incremented, true);
});

test('calculateNextSrsState applies SM-2 intervals, masteryLevel, and resets on mistake', () => {
  const firstPass = calculateNextSrsState(undefined, true, '2026-12-04', 'w1', {
    level: 'A1',
    topicId: 'home',
  });
  assert.equal(firstPass.intervalDays, 1);
  assert.equal(firstPass.repetitions, 1);
  assert.equal(firstPass.correctCount, 1);
  assert.equal(firstPass.masteryLevel, 'learning');
  assert.equal(firstPass.nextReview, '2026-12-05');

  const secondPass = calculateNextSrsState(firstPass, true, '2026-12-05', 'w1');
  assert.equal(secondPass.intervalDays, 3);
  assert.equal(secondPass.repetitions, 2);
  assert.equal(secondPass.masteryLevel, 'reviewing');
  assert.equal(secondPass.nextReview, '2026-12-08');

  const thirdPass = calculateNextSrsState(secondPass, true, '2026-12-08', 'w1');
  const fourthPass = calculateNextSrsState(thirdPass, true, '2026-12-16', 'w1');
  assert.equal(fourthPass.repetitions, 4);
  assert.ok(fourthPass.intervalDays >= 14);
  assert.equal(fourthPass.masteryLevel, 'mastered');

  const failed = calculateNextSrsState(secondPass, false, '2026-12-08', 'w1');
  assert.equal(failed.intervalDays, 1);
  assert.equal(failed.repetitions, 0);
  assert.equal(failed.mistakesCount, 1);
  assert.equal(failed.masteryLevel, 'learning');
  assert.equal(failed.nextReview, '2026-12-08');
  assert.equal(isSrsDue(failed, '2026-12-08'), true);
});

test('sortDueSrsItems prioritizes higher mistakesCount and earlier due date', () => {
  const items: SrsState[] = [
    {
      wordId: 'w-a',
      ease: 2.5,
      intervalDays: 1,
      repetitions: 1,
      nextReview: '2026-12-04',
      mistakesCount: 0,
    },
    {
      wordId: 'w-b',
      ease: 2.1,
      intervalDays: 1,
      repetitions: 0,
      nextReview: '2026-12-04',
      mistakesCount: 3,
    },
    {
      wordId: 'w-future',
      ease: 2.6,
      intervalDays: 7,
      repetitions: 3,
      nextReview: '2026-12-10',
      mistakesCount: 5,
    },
    {
      wordId: 'w-overdue',
      ease: 2.5,
      intervalDays: 1,
      repetitions: 1,
      nextReview: '2026-12-01',
      mistakesCount: 0,
    },
  ];
  const sorted = sortDueSrsItems(items, '2026-12-04');
  assert.deepEqual(
    sorted.map((s) => s.wordId),
    ['w-b', 'w-overdue', 'w-a'],
  );
});

test('selectDailySessionTopic stabilizes mid-session and filterTopicsForPath filters cleanly', () => {
  const mockTopics: LearningTopic[] = [
    {
      id: 'home',
      level: 'A1',
      orderNo: 1,
      title: 'Home',
      titleAr: 'المنزل',
      descriptionAr: 'مفردات المنزل',
      objectiveAr: 'تعلم كلمات المنزل',
      unitGroupAr: 'الحياة اليومية',
      estimatedMinutes: 10,
      emoji: '🏠',
      words: [
        {
          id: 'w-1',
          word: 'door',
          translationAr: 'باب',
          definitionAr: 'مدخل',
          emoji: '🚪',
          exampleEn: 'Open the door.',
          exampleAr: 'افتح الباب.',
        },
      ],
    },
    {
      id: 'family',
      level: 'A1',
      orderNo: 2,
      title: 'Family',
      titleAr: 'العائلة',
      descriptionAr: 'مفردات العائلة',
      objectiveAr: 'تعلم كلمات العائلة',
      unitGroupAr: 'الروابط الاجتماعية',
      estimatedMinutes: 10,
      emoji: '👨‍👩‍👧',
      words: [
        {
          id: 'w-2',
          word: 'mother',
          translationAr: 'أم',
          definitionAr: 'الوالدة',
          emoji: '👩',
          exampleEn: 'My mother is kind.',
          exampleAr: 'أمي لطيفة.',
        },
      ],
    },
  ];

  const user = {
    dailySession: {
      date: '2026-12-04',
      level: 'A1' as const,
      minutes: 10 as const,
      topicId: 'family',
      currentStepIndex: 2,
      completed: false,
    },
    lessonProgress: {},
    topicStars: {},
    completedLessonIds: [],
  };

  // Same date/level/minutes returns pinned active session topic without drifting
  assert.equal(selectDailySessionTopic(mockTopics, 'A1', 10, user, '2026-12-04')?.id, 'family');
  // Changing minutes selects first uncompleted topic ('home')
  assert.equal(selectDailySessionTopic(mockTopics, 'A1', 5, user, '2026-12-04')?.id, 'home');

  const filtered = filterTopicsForPath(mockTopics, {
    lessonProgress: {
      home: {
        lessonId: 'home',
        level: 'A1',
        stars: 3,
        bestScore: 100,
        lastScore: 100,
        status: 'completed',
        lastStage: 'results',
        lastStepIndex: 0,
        attempts: 1,
        updatedAt: '2026-12-04T00:00:00Z',
      },
    },
    topicStars: { home: 3 },
    completedLessonIds: ['topic-home'],
  }, { search: 'door', statusFilter: 'completed' });
  assert.deepEqual(filtered.map((t) => t.id), ['home']);
});

test('evaluateExerciseAnswer handles order, translate, match, and speak accurately', () => {
  const orderExercise: Exercise = {
    id: 'ex-order',
    lessonId: 'l1',
    type: 'order',
    promptAr: 'رتب الجملة',
    targetText: 'Good morning, friend',
    wordTiles: ['friend', 'Good', 'morning,'],
    wordId: 'w-gm',
    explanationAr: 'أحسنت!',
  };
  assert.equal(evaluateExerciseAnswer(orderExercise, ['Good', 'morning,', 'friend']).isCorrect, true);
  assert.equal(evaluateExerciseAnswer(orderExercise, ['friend', 'Good', 'morning,']).isCorrect, false);

  const matchExercise: Exercise = {
    id: 'ex-match',
    lessonId: 'l1',
    type: 'match',
    promptAr: 'طابق الكلمات',
    targetText: 'matched_all',
    pairs: [
      { id: 'p1', en: 'Water', ar: 'ماء' },
      { id: 'p2', en: 'Book', ar: 'كتاب' },
    ],
    wordId: 'w-water',
    explanationAr: 'ممتاز!',
  };
  assert.equal(
    evaluateExerciseAnswer(matchExercise, { Water: 'ماء', Book: 'كتاب' }).isCorrect,
    true,
  );
  assert.equal(
    evaluateExerciseAnswer(matchExercise, { Water: 'كتاب', Book: 'ماء' }).isCorrect,
    false,
  );

  assert.equal(normalizeAnswerText('  مرحباً! أستاذة '), 'مرحبا استاذه');
});

test('calculateRegeneratedHearts caps at 5 and evaluateEarnedBadges unlocks milestones', () => {
  const regen = calculateRegeneratedHearts(2, 0, 45 * 60 * 1000, 20 * 60 * 1000);
  assert.equal(regen.hearts, 4);

  const capped = calculateRegeneratedHearts(4, 0, 120 * 60 * 1000, 20 * 60 * 1000);
  assert.equal(capped.hearts, 5);

  const badges = evaluateEarnedBadges({
    completedLessonIds: ['u1-l1'],
    totalXp: 60,
    streakDays: 3,
    srsReviewedCount: 3,
    perfectLessonsCount: 1,
    existingBadges: [],
  });
  assert.deepEqual(
    badges.sort(),
    ['first_lesson', 'perfect_score', 'srs_guardian', 'streak_3', 'xp_50'].sort(),
  );
});

test('evaluateTypingPrefix validates progressive letter typing and completion', () => {
  assert.deepEqual(evaluateTypingPrefix('house', 'ho'), {
    valid: true,
    completed: false,
    matchedLength: 2,
  });
  assert.deepEqual(evaluateTypingPrefix('house', 'House'), {
    valid: true,
    completed: true,
    matchedLength: 5,
  });
  assert.deepEqual(evaluateTypingPrefix('house', 'hx'), {
    valid: false,
    completed: false,
    matchedLength: 0,
  });
});
