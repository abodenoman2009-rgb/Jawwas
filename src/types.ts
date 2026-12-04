export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type ExerciseType = 'mcq' | 'translate' | 'listen' | 'speak' | 'order' | 'match';

export type AppTab = 'learn' | 'review' | 'practice' | 'leaderboard' | 'profile';

export type DailyGoalMinutes = 5 | 10 | 15;

export type LessonStage = 'intro' | 'words' | 'sentences' | 'drills' | 'quiz' | 'results';

export type LessonStatusFilter = 'all' | 'not_started' | 'in_progress' | 'completed' | 'needs_review';

export type WordMasteryLevel = 'new' | 'learning' | 'reviewing' | 'mastered';

export interface TopicWord {
  id: string;
  word: string;
  translationAr: string;
  definitionAr: string;
  emoji: string;
  exampleEn: string;
  exampleAr: string;
  phonetic?: string;
  audioUrl?: string;
  slowAudioUrl?: string;
}

export interface TopicSentence {
  id: string;
  en: string;
  ar: string;
  focusWord: string;
  audioUrl?: string;
  slowAudioUrl?: string;
  videoUrl?: string;
  startSec?: number;
  endSec?: number;
}

export interface TopicVideoClip {
  id: string;
  titleAr: string;
  captionEn: string;
  captionAr: string;
  highlightWords: string[];
  videoUrl?: string;
  durationSec: number;
}

export interface LearningTopic {
  id: string;
  level: CEFRLevel;
  orderNo: number;
  title: string;
  titleAr: string;
  descriptionAr: string;
  objectiveAr: string;
  unitGroupAr: string;
  estimatedMinutes: number;
  emoji: string;
  words: TopicWord[];
  sentences?: TopicSentence[];
  videoClips?: TopicVideoClip[];
}

export interface LessonProgressRecord {
  lessonId: string;
  level: CEFRLevel;
  stars: number; // 0..3
  bestScore: number; // 0..100
  lastScore: number; // 0..100
  status: 'not_started' | 'in_progress' | 'completed' | 'needs_review';
  lastStage: LessonStage;
  lastStepIndex: number;
  attempts: number;
  completedAt?: string;
  updatedAt: string;
}

export interface DailySessionState {
  date: string; // YYYY-MM-DD
  level: CEFRLevel;
  minutes: DailyGoalMinutes;
  topicId: string;
  currentStepIndex: number;
  completed: boolean;
}

export interface WordItem {
  id: string;
  word: string;
  translationAr: string;
  phonetic: string;
  exampleEn: string;
  exampleAr: string;
  level: CEFRLevel;
}

export interface MatchPair {
  id: string;
  en: string;
  ar: string;
}

export interface Exercise {
  id: string;
  lessonId: string;
  type: ExerciseType;
  promptAr: string;
  promptEn?: string;
  audioText?: string;
  audioUrl?: string;
  targetText: string;
  acceptableAnswers?: string[];
  options?: string[];
  wordTiles?: string[];
  pairs?: MatchPair[];
  wordId: string;
  explanationAr: string;
}

export interface Lesson {
  id: string;
  unitId: string;
  orderNo: number;
  title: string;
  titleAr: string;
  xpReward: number;
  estimatedMinutes: number;
  exercises: Exercise[];
}

export interface Unit {
  id: string;
  level: CEFRLevel;
  orderNo: number;
  title: string;
  titleAr: string;
  descriptionAr: string;
  lessons: Lesson[];
}

export interface SavedWordEntry {
  word: string;
  translationAr: string;
  emoji?: string;
  level?: CEFRLevel;
  topicId?: string;
}

export interface SrsState {
  wordId: string;
  ease: number;
  intervalDays: number;
  repetitions: number;
  nextReview: string; // YYYY-MM-DD
  mistakesCount: number;
  correctCount?: number;
  lastReviewedAt?: string;
  masteryLevel?: WordMasteryLevel;
  level?: CEFRLevel;
  topicId?: string;
}

export interface XpEventLocal {
  id: string;
  amount: number;
  source: string;
  createdAt: string;
}

export interface CustomExerciseItem {
  id: string;
  unitId: string;
  type: Exclude<ExerciseType, 'match'>;
  prompt: string;
  word: string;
  translationAr: string;
  phonetic: string;
  correctAnswer: string;
  options: string[];
}

export interface AchievementBadge {
  id: string;
  code: string;
  titleAr: string;
  descriptionAr: string;
  targetTextAr: string;
}

export interface LeaderboardLearner {
  uid: string;
  displayName: string;
  level: CEFRLevel;
  weeklyXp: number;
  streakDays: number;
  isCurrentUser?: boolean;
}

export interface UserProgressState {
  uid: string;
  displayName: string;
  email: string;
  level: CEFRLevel;
  dailyGoalXp: number;
  dailyGoalMinutes: DailyGoalMinutes;
  dailySession: DailySessionState | null;
  todayXp: number;
  totalXp: number;
  weeklyXp: number;
  streakDays: number;
  lastActive: string;
  hearts: number;
  heartsUpdatedAt: number;
  isPremium: boolean;
  lastTopicId: string | null;
  completedLessonIds: string[];
  topicStars: Record<string, number>;
  lessonProgress: Record<string, LessonProgressRecord>;
  savedWords: SavedWordEntry[];
  earnedBadges: string[];
  srsReviewedCount: number;
  perfectLessonsCount: number;
  srsItems: Record<string, SrsState>;
  xpEvents: XpEventLocal[];
  customExercises: CustomExerciseItem[];
}
