import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { getTopicById, getWordMetaById } from '../data/learnTopics';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type {
  CEFRLevel,
  CustomExerciseItem,
  DailyGoalMinutes,
  DailySessionState,
  LeaderboardLearner,
  LessonProgressRecord,
  LessonStage,
  SavedWordEntry,
  SrsState,
  UserProgressState,
  WordMasteryLevel,
  XpEventLocal,
} from '../types';
import { formatDateKey, MAX_HEARTS } from './learningEngine';

const LOCAL_STORAGE_KEY = 'catlangu_learner_state_v1';
const VALID_LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const VALID_STAGES: LessonStage[] = ['intro', 'words', 'sentences', 'drills', 'quiz', 'results'];
const VALID_MASTERY: WordMasteryLevel[] = ['new', 'learning', 'reviewing', 'mastered'];

function sanitizeLevel(value: unknown, fallback: CEFRLevel = 'A1'): CEFRLevel {
  return typeof value === 'string' && (VALID_LEVELS as string[]).includes(value)
    ? (value as CEFRLevel)
    : fallback;
}

function sanitizeGoalMinutes(value: unknown, fallback: DailyGoalMinutes = 10): DailyGoalMinutes {
  const num = Number(value);
  return num === 5 || num === 10 || num === 15 ? num : fallback;
}

function sanitizeStage(value: unknown): LessonStage {
  return typeof value === 'string' && (VALID_STAGES as string[]).includes(value)
    ? (value as LessonStage)
    : 'intro';
}

function sanitizeMastery(value: unknown): WordMasteryLevel {
  return typeof value === 'string' && (VALID_MASTERY as string[]).includes(value)
    ? (value as WordMasteryLevel)
    : 'new';
}

export function sanitizeFirestoreId(raw: string, prefix = 'id'): string {
  const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '_');
  const candidate = cleaned.length > 0 ? cleaned : prefix;
  return candidate.slice(0, 64);
}

export function toWordStorageKey(word: string): string {
  const base = word
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
  let hash = 0;
  for (let i = 0; i < word.length; i++) {
    hash = (hash * 31 + word.charCodeAt(i)) >>> 0;
  }
  const suffix = hash.toString(36).slice(0, 6);
  const stem = (base || 'word').slice(0, 50);
  return `${stem}_${suffix}`.slice(0, 64);
}

function hydrateLessonProgressFromLegacy(
  existingProgress: Record<string, LessonProgressRecord> | undefined,
  topicStars: Record<string, number> | undefined,
  completedLessonIds: string[] | undefined,
): Record<string, LessonProgressRecord> {
  const merged: Record<string, LessonProgressRecord> = { ...(existingProgress ?? {}) };
  const nowIso = new Date().toISOString();

  for (const [topicId, starsRaw] of Object.entries(topicStars ?? {})) {
    const stars = Math.min(3, Math.max(0, Math.round(Number(starsRaw || 0))));
    if (!merged[topicId] && stars > 0) {
      const topic = getTopicById(topicId);
      const score = stars === 3 ? 100 : stars === 2 ? 75 : 55;
      merged[topicId] = {
        lessonId: topicId,
        level: topic?.level ?? 'A1',
        stars,
        bestScore: score,
        lastScore: score,
        status: 'completed',
        lastStage: 'results',
        lastStepIndex: 0,
        attempts: 1,
        completedAt: nowIso,
        updatedAt: nowIso,
      };
    }
  }

  for (const rawId of completedLessonIds ?? []) {
    if (rawId.startsWith('topic-')) {
      const topicId = rawId.slice('topic-'.length);
      if (!merged[topicId]) {
        const topic = getTopicById(topicId);
        merged[topicId] = {
          lessonId: topicId,
          level: topic?.level ?? 'A1',
          stars: 3,
          bestScore: 100,
          lastScore: 100,
          status: 'completed',
          lastStage: 'results',
          lastStepIndex: 0,
          attempts: 1,
          completedAt: nowIso,
          updatedAt: nowIso,
        };
      }
    }
  }

  return merged;
}

export function deriveTopicStarsFromProgress(
  progressMap: Record<string, LessonProgressRecord>,
  existingStars: Record<string, number> = {},
): Record<string, number> {
  const stars: Record<string, number> = { ...existingStars };
  for (const [id, rec] of Object.entries(progressMap)) {
    if (rec.stars > 0) {
      stars[id] = Math.max(stars[id] ?? 0, rec.stars);
    }
  }
  return stars;
}

export function createInitialUserState(): UserProgressState {
  const today = formatDateKey();
  return {
    uid: 'guest',
    displayName: 'متعلّم Catlangu',
    email: '',
    level: 'A1',
    dailyGoalXp: 30,
    dailyGoalMinutes: 10,
    dailySession: null,
    todayXp: 0,
    totalXp: 0,
    weeklyXp: 0,
    streakDays: 1,
    lastActive: today,
    hearts: MAX_HEARTS,
    heartsUpdatedAt: Date.now(),
    isPremium: false,
    lastTopicId: null,
    completedLessonIds: [],
    topicStars: {},
    lessonProgress: {},
    savedWords: [],
    earnedBadges: [],
    srsReviewedCount: 0,
    perfectLessonsCount: 0,
    srsItems: {
      'w-hello': {
        wordId: 'w-hello',
        ease: 2.5,
        intervalDays: 0,
        repetitions: 0,
        nextReview: today,
        mistakesCount: 0,
        correctCount: 0,
        masteryLevel: 'new',
        level: 'A1',
      },
      'w-water': {
        wordId: 'w-water',
        ease: 2.5,
        intervalDays: 0,
        repetitions: 0,
        nextReview: today,
        mistakesCount: 0,
        correctCount: 0,
        masteryLevel: 'new',
        level: 'A1',
      },
    },
    xpEvents: [],
    customExercises: [],
  };
}

export function loadLocalState(): UserProgressState {
  if (typeof window === 'undefined') return createInitialUserState();
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return createInitialUserState();
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    const initial = createInitialUserState();
    const today = formatDateKey();
    const completedLessonIds = parsed.completedLessonIds ?? [];
    const lessonProgress = hydrateLessonProgressFromLegacy(
      parsed.lessonProgress,
      parsed.topicStars,
      completedLessonIds,
    );
    const topicStars = deriveTopicStarsFromProgress(lessonProgress, parsed.topicStars ?? {});

    return {
      ...initial,
      ...parsed,
      level: sanitizeLevel(parsed.level, initial.level),
      dailyGoalMinutes: sanitizeGoalMinutes(parsed.dailyGoalMinutes, 10),
      dailySession: parsed.dailySession ?? null,
      lastTopicId: typeof parsed.lastTopicId === 'string' && parsed.lastTopicId ? parsed.lastTopicId : null,
      todayXp: parsed.lastActive === today ? (parsed.todayXp ?? 0) : 0,
      srsItems: parsed.srsItems ?? initial.srsItems,
      xpEvents: parsed.xpEvents ?? [],
      customExercises: parsed.customExercises ?? [],
      completedLessonIds,
      topicStars,
      lessonProgress,
      savedWords: parsed.savedWords ?? [],
      earnedBadges: parsed.earnedBadges ?? [],
    };
  } catch {
    return createInitialUserState();
  }
}

export function saveLocalState(state: UserProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}

function buildUserProfilePayload(state: UserProgressState, isCreate: boolean) {
  const cleanName = (state.displayName.trim() || 'متعلّم Catlangu').slice(0, 60);
  const payload: Record<string, unknown> = {
    uid: state.uid,
    displayName: cleanName,
    email: (state.email || '').slice(0, 120),
    nativeLang: 'ar',
    level: sanitizeLevel(state.level, 'A1'),
    dailyGoalXp: Math.min(200, Math.max(10, Math.round(state.dailyGoalXp || 30))),
    dailyGoalMinutes: sanitizeGoalMinutes(state.dailyGoalMinutes, 10),
    srsReviewedCount: Math.min(1000000, Math.max(0, Math.round(state.srsReviewedCount || 0))),
    perfectLessonsCount: Math.min(100000, Math.max(0, Math.round(state.perfectLessonsCount || 0))),
    totalXp: Math.min(1000000, Math.max(0, Math.round(state.totalXp || 0))),
    weeklyXp: Math.min(100000, Math.max(0, Math.round(state.weeklyXp || 0))),
    streakDays: Math.min(10000, Math.max(0, Math.round(state.streakDays || 1))),
    lastActive: (state.lastActive || formatDateKey()).slice(0, 10),
    hearts: Math.min(MAX_HEARTS, Math.max(0, Math.round(state.hearts ?? MAX_HEARTS))),
    heartsUpdatedAt: Math.max(0, Math.floor(state.heartsUpdatedAt || Date.now())),
    isPremium: Boolean(state.isPremium),
    completedLessonIds: state.completedLessonIds.slice(-100).map((id) => id.slice(0, 64)),
    earnedBadges: state.earnedBadges.slice(0, 30).map((b) => b.slice(0, 40)),
    updatedAt: serverTimestamp(),
  };

  if (state.lastTopicId && state.lastTopicId.trim().length > 0) {
    payload.lastTopicId = sanitizeFirestoreId(state.lastTopicId).slice(0, 64);
  }

  if (state.dailySession && state.dailySession.topicId) {
    payload.dailySessionDate = state.dailySession.date.slice(0, 10);
    payload.dailySessionLevel = sanitizeLevel(state.dailySession.level, state.level);
    payload.dailySessionMinutes = sanitizeGoalMinutes(state.dailySession.minutes, state.dailyGoalMinutes);
    payload.dailySessionTopicId = sanitizeFirestoreId(state.dailySession.topicId).slice(0, 64);
    payload.dailySessionStep = Math.min(500, Math.max(0, Math.round(state.dailySession.currentStepIndex || 0)));
    payload.dailySessionCompleted = Boolean(state.dailySession.completed);
  }

  if (isCreate) {
    payload.createdAt = serverTimestamp();
  }

  return payload;
}

export async function loadUserFromFirestore(
  uid: string,
  fallbackDisplayName: string,
  fallbackEmail: string,
): Promise<UserProgressState> {
  const userPath = `users/${uid}`;
  try {
    const userSnap = await getDoc(doc(db, 'users', uid));
    const base = createInitialUserState();
    base.uid = uid;
    base.displayName = (fallbackDisplayName || 'متعلّم Catlangu').slice(0, 60);
    base.email = (fallbackEmail || '').slice(0, 120);

    if (userSnap.exists()) {
      const data = userSnap.data();
      base.displayName = String(data.displayName || base.displayName).slice(0, 60);
      base.email = String(data.email || base.email).slice(0, 120);
      base.level = sanitizeLevel(data.level, 'A1');
      base.dailyGoalXp = Number(data.dailyGoalXp || 30);
      base.dailyGoalMinutes = sanitizeGoalMinutes(data.dailyGoalMinutes, 10);
      base.srsReviewedCount = Number(data.srsReviewedCount || 0);
      base.perfectLessonsCount = Number(data.perfectLessonsCount || 0);
      base.totalXp = Number(data.totalXp || 0);
      base.weeklyXp = Number(data.weeklyXp || 0);
      base.streakDays = Number(data.streakDays || 1);
      base.lastActive = String(data.lastActive || formatDateKey());
      base.hearts = Math.min(MAX_HEARTS, Math.max(0, Number(data.hearts ?? MAX_HEARTS)));
      base.heartsUpdatedAt = Number(data.heartsUpdatedAt || Date.now());
      base.isPremium = Boolean(data.isPremium);
      base.lastTopicId = typeof data.lastTopicId === 'string' && data.lastTopicId ? data.lastTopicId : null;
      base.completedLessonIds = Array.isArray(data.completedLessonIds)
        ? data.completedLessonIds.slice(0, 100).map(String)
        : [];
      base.earnedBadges = Array.isArray(data.earnedBadges)
        ? data.earnedBadges.slice(0, 30).map(String)
        : [];

      if (
        typeof data.dailySessionDate === 'string' &&
        typeof data.dailySessionTopicId === 'string' &&
        data.dailySessionTopicId.length > 0
      ) {
        const session: DailySessionState = {
          date: data.dailySessionDate.slice(0, 10),
          level: sanitizeLevel(data.dailySessionLevel, base.level),
          minutes: sanitizeGoalMinutes(data.dailySessionMinutes, base.dailyGoalMinutes),
          topicId: data.dailySessionTopicId,
          currentStepIndex: Math.max(0, Number(data.dailySessionStep || 0)),
          completed: Boolean(data.dailySessionCompleted),
        };
        base.dailySession = session;
      }
    } else {
      await setDoc(doc(db, 'users', uid), buildUserProfilePayload(base, true));
    }

    // Load 600-lesson progress subcollection
    const lessonProgSnap = await getDocs(
      query(collection(db, 'users', uid, 'lessonProgress'), where('userId', '==', uid)),
    );
    const loadedProgress: Record<string, LessonProgressRecord> = {};
    lessonProgSnap.forEach((d) => {
      const val = d.data();
      const lessonId = String(val.lessonId || d.id);
      const stars = Math.min(3, Math.max(0, Number(val.stars || 0)));
      loadedProgress[lessonId] = {
        lessonId,
        level: sanitizeLevel(val.level, getTopicById(lessonId)?.level ?? 'A1'),
        stars,
        bestScore: Math.min(100, Math.max(0, Number(val.bestScore || 0))),
        lastScore: Math.min(100, Math.max(0, Number(val.lastScore || 0))),
        status:
          val.status === 'completed' ||
          val.status === 'in_progress' ||
          val.status === 'needs_review' ||
          val.status === 'not_started'
            ? val.status
            : stars > 0
              ? 'completed'
              : 'not_started',
        lastStage: sanitizeStage(val.lastStage),
        lastStepIndex: Math.max(0, Number(val.lastStepIndex || 0)),
        attempts: Math.max(0, Number(val.attempts || 0)),
        completedAt: typeof val.completedAt === 'string' ? val.completedAt : undefined,
        updatedAt: new Date().toISOString(),
      };
    });
    base.lessonProgress = hydrateLessonProgressFromLegacy(
      loadedProgress,
      {},
      base.completedLessonIds,
    );
    base.topicStars = deriveTopicStarsFromProgress(base.lessonProgress, {});

    // Load savedWords subcollection
    const savedWordsSnap = await getDocs(
      query(collection(db, 'users', uid, 'savedWords'), where('userId', '==', uid)),
    );
    const savedList: SavedWordEntry[] = [];
    savedWordsSnap.forEach((d) => {
      const val = d.data();
      if (typeof val.word === 'string' && typeof val.translationAr === 'string') {
        savedList.push({
          word: val.word,
          translationAr: val.translationAr,
          emoji: typeof val.emoji === 'string' ? val.emoji : undefined,
          level: val.level ? sanitizeLevel(val.level) : undefined,
          topicId: typeof val.topicId === 'string' ? val.topicId : undefined,
        });
      }
    });
    base.savedWords = savedList;

    // Load SRS subcollection
    const srsSnap = await getDocs(
      query(collection(db, 'users', uid, 'srs'), where('userId', '==', uid)),
    );
    const srsMap: Record<string, SrsState> = {};
    srsSnap.forEach((d) => {
      const val = d.data();
      const meta = getWordMetaById(String(val.wordId || d.id));
      srsMap[d.id] = {
        wordId: String(val.wordId || d.id),
        ease: Number(val.ease || 2.5),
        intervalDays: Number(val.intervalDays || 0),
        repetitions: Number(val.repetitions || 0),
        nextReview: String(val.nextReview || formatDateKey()),
        mistakesCount: Number(val.mistakesCount || 0),
        correctCount: Number(val.correctCount || 0),
        lastReviewedAt: typeof val.lastReviewedAt === 'string' ? val.lastReviewedAt : undefined,
        masteryLevel: sanitizeMastery(val.masteryLevel),
        level: val.level ? sanitizeLevel(val.level) : meta?.level,
        topicId: typeof val.topicId === 'string' ? val.topicId : meta?.topicId,
      };
    });
    if (Object.keys(srsMap).length > 0) {
      base.srsItems = srsMap;
    }

    // Load customExercises subcollection
    const customSnap = await getDocs(
      query(collection(db, 'users', uid, 'customExercises'), where('userId', '==', uid)),
    );
    const customList: CustomExerciseItem[] = [];
    customSnap.forEach((d) => {
      const val = d.data();
      customList.push({
        id: d.id,
        unitId: String(val.unitId || 'unit-a1-1'),
        type: val.type || 'mcq',
        prompt: String(val.prompt || ''),
        word: String(val.word || ''),
        translationAr: String(val.translationAr || ''),
        phonetic: String(val.phonetic || ''),
        correctAnswer: String(val.correctAnswer || ''),
        options: Array.isArray(val.options) ? val.options.map(String) : [],
      });
    });
    base.customExercises = customList;

    return base;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }
}

export async function syncUserProfileToFirestore(state: UserProgressState): Promise<void> {
  if (!state.uid || state.uid === 'guest') return;
  const userPath = `users/${state.uid}`;
  try {
    const userRef = doc(db, 'users', state.uid);
    const snap = await getDoc(userRef);
    const payload = buildUserProfilePayload(state, !snap.exists());
    if (snap.exists()) {
      await setDoc(userRef, payload, { merge: true });
    } else {
      await setDoc(userRef, payload);
    }

    const cleanName = (state.displayName.trim() || 'متعلّم Catlangu').slice(0, 60);
    await setDoc(doc(db, 'leaderboard', state.uid), {
      uid: state.uid,
      displayName: cleanName,
      level: sanitizeLevel(state.level, 'A1'),
      weeklyXp: Math.min(100000, Math.max(0, Math.round(state.weeklyXp || 0))),
      streakDays: Math.min(10000, Math.max(0, Math.round(state.streakDays || 0))),
      isPublic: true,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }
}

export async function saveLessonProgressToFirestore(
  uid: string,
  record: LessonProgressRecord,
): Promise<void> {
  if (!uid || uid === 'guest') return;
  const lessonId = sanitizeFirestoreId(record.lessonId, 'lesson').slice(0, 64);
  const path = `users/${uid}/lessonProgress/${lessonId}`;
  try {
    const payload: Record<string, unknown> = {
      lessonId,
      userId: uid,
      level: sanitizeLevel(record.level, 'A1'),
      stars: Math.min(3, Math.max(0, Math.round(record.stars || 0))),
      bestScore: Math.min(100, Math.max(0, Math.round(record.bestScore || 0))),
      lastScore: Math.min(100, Math.max(0, Math.round(record.lastScore || 0))),
      status: record.status,
      lastStage: sanitizeStage(record.lastStage),
      lastStepIndex: Math.min(500, Math.max(0, Math.round(record.lastStepIndex || 0))),
      attempts: Math.min(10000, Math.max(0, Math.round(record.attempts || 0))),
      updatedAt: serverTimestamp(),
    };
    if (record.completedAt && record.completedAt.trim().length > 0) {
      payload.completedAt = record.completedAt.slice(0, 40);
    }
    await setDoc(doc(db, 'users', uid, 'lessonProgress', lessonId), payload, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveSavedWordToFirestore(
  uid: string,
  entry: SavedWordEntry,
): Promise<void> {
  if (!uid || uid === 'guest') return;
  const wordKey = toWordStorageKey(entry.word);
  const path = `users/${uid}/savedWords/${wordKey}`;
  try {
    const ref = doc(db, 'users', uid, 'savedWords', wordKey);
    const snap = await getDoc(ref);
    const baseFields: Record<string, unknown> = {
      word: entry.word.trim().slice(0, 80) || 'word',
      translationAr: entry.translationAr.trim().slice(0, 120) || 'كلمة',
      updatedAt: serverTimestamp(),
    };
    if (entry.emoji && entry.emoji.trim().length > 0) {
      baseFields.emoji = entry.emoji.slice(0, 16);
    }
    if (entry.level) {
      baseFields.level = sanitizeLevel(entry.level);
    }
    if (entry.topicId && entry.topicId.trim().length > 0) {
      baseFields.topicId = sanitizeFirestoreId(entry.topicId).slice(0, 64);
    }

    if (snap.exists()) {
      await updateDoc(ref, baseFields);
    } else {
      await setDoc(ref, {
        ...baseFields,
        wordKey,
        userId: uid,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteSavedWordFromFirestore(uid: string, word: string): Promise<void> {
  if (!uid || uid === 'guest') return;
  const wordKey = toWordStorageKey(word);
  const path = `users/${uid}/savedWords/${wordKey}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'savedWords', wordKey));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveSrsItemToFirestore(uid: string, item: SrsState): Promise<void> {
  if (!uid || uid === 'guest') return;
  const wordId = sanitizeFirestoreId(item.wordId, 'word').slice(0, 64);
  const path = `users/${uid}/srs/${wordId}`;
  try {
    const payload: Record<string, unknown> = {
      wordId,
      userId: uid,
      ease: Math.min(5.0, Math.max(1.3, Number(item.ease || 2.5))),
      intervalDays: Math.min(3650, Math.max(0, Math.round(item.intervalDays || 0))),
      repetitions: Math.min(1000, Math.max(0, Math.round(item.repetitions || 0))),
      nextReview: (item.nextReview || formatDateKey()).slice(0, 10),
      mistakesCount: Math.min(1000, Math.max(0, Math.round(item.mistakesCount || 0))),
      updatedAt: serverTimestamp(),
    };
    if (typeof item.correctCount === 'number') {
      payload.correctCount = Math.min(10000, Math.max(0, Math.round(item.correctCount)));
    }
    if (item.lastReviewedAt && item.lastReviewedAt.trim().length > 0) {
      payload.lastReviewedAt = item.lastReviewedAt.slice(0, 40);
    }
    if (item.masteryLevel) {
      payload.masteryLevel = sanitizeMastery(item.masteryLevel);
    }
    if (item.level) {
      payload.level = sanitizeLevel(item.level);
    }
    if (item.topicId && item.topicId.trim().length > 0) {
      payload.topicId = sanitizeFirestoreId(item.topicId).slice(0, 64);
    }

    await setDoc(doc(db, 'users', uid, 'srs', wordId), payload, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function recordXpEventToFirestore(uid: string, event: XpEventLocal): Promise<void> {
  if (!uid || uid === 'guest') return;
  const eventId = sanitizeFirestoreId(event.id, 'xp').slice(0, 64);
  const path = `users/${uid}/xpEvents/${eventId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'xpEvents', eventId), {
      userId: uid,
      amount: Math.min(500, Math.max(1, Math.round(event.amount))),
      source: event.source.slice(0, 60),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveCustomExerciseToFirestore(
  uid: string,
  item: CustomExerciseItem,
): Promise<void> {
  if (!uid || uid === 'guest') return;
  const exerciseId = sanitizeFirestoreId(item.id, 'custom').slice(0, 64);
  const path = `users/${uid}/customExercises/${exerciseId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'customExercises', exerciseId), {
      userId: uid,
      unitId: item.unitId.slice(0, 40),
      type: item.type,
      prompt: item.prompt.slice(0, 200),
      word: item.word.slice(0, 80),
      translationAr: item.translationAr.slice(0, 120),
      phonetic: item.phonetic.slice(0, 80),
      correctAnswer: item.correctAnswer.slice(0, 160),
      options: item.options.slice(0, 8).map((o) => o.slice(0, 80)),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteCustomExerciseFromFirestore(
  uid: string,
  exerciseId: string,
): Promise<void> {
  if (!uid || uid === 'guest') return;
  const cleanId = sanitizeFirestoreId(exerciseId, 'custom').slice(0, 64);
  const path = `users/${uid}/customExercises/${cleanId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'customExercises', cleanId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchLeaderboardFromFirestore(): Promise<LeaderboardLearner[]> {
  const path = 'leaderboard';
  try {
    const q = query(
      collection(db, 'leaderboard'),
      where('isPublic', '==', true),
      limit(50),
    );
    const snap = await getDocs(q);
    const list: LeaderboardLearner[] = [];
    snap.forEach((d) => {
      const val = d.data();
      list.push({
        uid: String(val.uid || d.id),
        displayName: String(val.displayName || 'متعلّم'),
        level: sanitizeLevel(val.level, 'A1'),
        weeklyXp: Number(val.weeklyXp || 0),
        streakDays: Number(val.streakDays || 0),
      });
    });
    return list.sort((a, b) => b.weeklyXp - a.weeklyXp).slice(0, 15);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
