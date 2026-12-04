import { CheckCircle2, Clock, Play, RotateCcw, Search, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import type {
  CEFRLevel,
  DailyGoalMinutes,
  LearningTopic,
  Lesson,
  LessonStatusFilter,
  UserProgressState,
} from '../types';
import {
  filterTopicsForPath,
  formatDateKey,
  getTopicStatus,
  selectDailySessionTopic,
} from '../utils/learningEngine';

interface TopicPathViewProps {
  topics: LearningTopic[];
  selectedLevel: CEFRLevel;
  onSelectLevel: (level: CEFRLevel) => void;
  user: UserProgressState;
  dueReviewCount: number;
  onStartTopic: (topic: LearningTopic, isDailySession?: boolean) => void;
  onSelectDailyGoalMinutes: (minutes: DailyGoalMinutes) => void;
  onStartDailySession: (topic: LearningTopic, minutes: DailyGoalMinutes) => void;
  onOpenSavedWords: () => void;
  onOpenReview: () => void;
  onStartPracticeQuiz: (lesson: Lesson) => void;
  practiceLessons: Lesson[];
}

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const NODE_OFFSETS = ['translate-x-0', '-translate-x-10', '-translate-x-16'];

const STATUS_FILTERS: Array<{ id: LessonStatusFilter; label: string }> = [
  { id: 'all', label: 'الكل' },
  { id: 'not_started', label: 'لم تبدأ' },
  { id: 'in_progress', label: 'قيد التعلّم' },
  { id: 'completed', label: 'مكتمل' },
  { id: 'needs_review', label: 'للمراجعة' },
];

const RANGE_OPTIONS: Array<{ id: string; label: string; start: number; end: number }> = [
  { id: '1-25', label: '1–25', start: 0, end: 25 },
  { id: '26-50', label: '26–50', start: 25, end: 50 },
  { id: '51-75', label: '51–75', start: 50, end: 75 },
  { id: '76-100', label: '76–100', start: 75, end: 100 },
  { id: 'all', label: 'الكل (100)', start: 0, end: 100 },
];

export function TopicPathView({
  topics,
  selectedLevel,
  onSelectLevel,
  user,
  dueReviewCount,
  onStartTopic,
  onSelectDailyGoalMinutes,
  onStartDailySession,
  onOpenSavedWords,
  onOpenReview,
  onStartPracticeQuiz,
  practiceLessons,
}: TopicPathViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<LessonStatusFilter>('all');
  const [rangeId, setRangeId] = useState<string>('1-25');

  const levelTopics = useMemo(
    () => topics.filter((t) => t.level === selectedLevel),
    [topics, selectedLevel],
  );

  const completedInLevelCount = useMemo(
    () =>
      levelTopics.filter((t) => {
        const st = getTopicStatus(t.id, user);
        return st === 'completed' || (user.topicStars[t.id] ?? 0) > 0;
      }).length,
    [levelTopics, user],
  );

  const totalWordsInLevel = useMemo(
    () => levelTopics.reduce((sum, t) => sum + t.words.length, 0),
    [levelTopics],
  );
  const learnedWordsInLevel = useMemo(
    () =>
      levelTopics.reduce((sum, t) => {
        const stars = user.lessonProgress?.[t.id]?.stars ?? user.topicStars[t.id] ?? 0;
        return sum + (stars > 0 ? t.words.length : 0);
      }, 0),
    [levelTopics, user],
  );

  const pct =
    totalWordsInLevel > 0 ? Math.round((learnedWordsInLevel / totalWordsInLevel) * 100) : 0;

  const dailyGoalPct = Math.min(
    100,
    Math.round((user.todayXp / Math.max(1, user.dailyGoalXp)) * 100),
  );

  const today = formatDateKey();
  const dailySessionTopic = useMemo(
    () => selectDailySessionTopic(levelTopics, selectedLevel, user.dailyGoalMinutes, user, today),
    [levelTopics, selectedLevel, user, today],
  );

  const lastTopic = useMemo(() => {
    if (!user.lastTopicId) return undefined;
    return topics.find((t) => t.id === user.lastTopicId);
  }, [topics, user.lastTopicId]);

  const filteredTopics = useMemo(
    () => filterTopicsForPath(levelTopics, user, { search: searchQuery, statusFilter }),
    [levelTopics, user, searchQuery, statusFilter],
  );

  const isSearchingOrFiltering = searchQuery.trim().length > 0 || statusFilter !== 'all';

  const visibleTopics = useMemo(() => {
    if (isSearchingOrFiltering) {
      return filteredTopics;
    }
    const range = RANGE_OPTIONS.find((r) => r.id === rangeId) ?? RANGE_OPTIONS[0];
    return filteredTopics.slice(range.start, range.end);
  }, [filteredTopics, isSearchingOrFiltering, rangeId]);

  const handleChangeLevel = (lvl: CEFRLevel) => {
    setRangeId('1-25');
    setSearchQuery('');
    setStatusFilter('all');
    onSelectLevel(lvl);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Main Winding Path Column */}
      <div className="lg:col-span-7 w-full max-w-[520px] lg:max-w-none mx-auto space-y-4">
        {/* CEFR Level Switcher Pill Bar */}
        <div
          role="group"
          aria-label="اختيار المستوى الأوروبي"
          className="flex bg-[#e6e8ec] dark:bg-[#232323] rounded-[30px] p-1.5"
        >
          {LEVELS.map((lvl) => {
            const active = lvl === selectedLevel;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => handleChangeLevel(lvl)}
                className={`flex-1 py-2.5 rounded-[24px] text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#2b8be0] text-white'
                    : 'text-[#666] dark:text-[#8a8a8f] hover:text-[#111] dark:hover:text-white'
                }`}
              >
                {lvl}
              </button>
            );
          })}
        </div>

        {/* Sky-Blue Level Summary Card with Donut Ring */}
        <section
          aria-label={`ملخص المستوى ${selectedLevel}`}
          className="bg-[#d6e9f8] text-[#1d4e7a] rounded-[28px] px-6 py-5 flex items-center justify-between gap-4"
        >
          <div className="space-y-2">
            <div className="flex items-baseline gap-2.5">
              <span className="font-en text-5xl font-extrabold leading-none">{selectedLevel}</span>
              <span className="text-xs font-extrabold text-[#1d4e7a]/80 tabular-nums">
                {completedInLevelCount} / {levelTopics.length} درساً
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 bg-[#eef6fd] rounded-[20px] px-3 py-1.5 text-sm font-bold tabular-nums">
              <span aria-hidden="true">📚</span>
              <span dir="ltr">
                {learnedWordsInLevel}/{totalWordsInLevel}
              </span>
            </div>
          </div>

          <div
            className="w-[84px] h-[84px] rounded-full grid place-items-center font-extrabold text-lg tabular-nums shrink-0"
            style={{
              background: `conic-gradient(#2b8be0 ${pct}%, #ffffff 0)`,
            }}
          >
            <span className="w-[62px] h-[62px] rounded-full bg-[#eef6fd] text-[#1d4e7a] grid place-items-center">
              {pct}%
            </span>
          </div>
        </section>

        {/* Resume Last Lesson Quick Bar */}
        {lastTopic && (
          <div className="bg-[#e6e8ec] dark:bg-[#232323] rounded-2xl p-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-[#4f8cff]">متابعة من حيث توقفت</div>
              <div className="text-sm font-bold text-[#111] dark:text-white truncate">
                {lastTopic.emoji} #{lastTopic.orderNo} ({lastTopic.level}) — {lastTopic.titleAr}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onStartTopic(lastTopic)}
              className="px-4 py-2 rounded-full bg-[#2b8be0] text-white text-xs font-bold shrink-0 hover:opacity-95"
            >
              متابعة
            </button>
          </div>
        )}

        {/* Mobile Daily Session Goal Card */}
        <section className="lg:hidden bg-[#e6e8ec] dark:bg-[#232323] rounded-[24px] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#111] dark:text-white">
              <Clock className="w-4 h-4 text-[#4f8cff]" aria-hidden="true" />
              الهدف اليومي
            </span>
            <div className="flex items-center gap-1">
              {([5, 10, 15] as const).map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => onSelectDailyGoalMinutes(mins)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold transition-colors ${
                    user.dailyGoalMinutes === mins
                      ? 'bg-[#2b8be0] text-white'
                      : 'bg-white/80 dark:bg-[#121212] text-[#666] dark:text-[#8a8a8f]'
                  }`}
                >
                  {mins} د
                </button>
              ))}
            </div>
          </div>
          {dailySessionTopic && (
            <button
              type="button"
              onClick={() => onStartDailySession(dailySessionTopic, user.dailyGoalMinutes)}
              className="w-full py-2.5 px-4 rounded-2xl bg-[#4f8cff] text-white text-xs font-extrabold flex items-center justify-between"
            >
              <span className="truncate">
                جلسة اليوم: #{dailySessionTopic.orderNo} {dailySessionTopic.titleAr}
              </span>
              <span className="shrink-0 ms-2">ابدأ الآن ‹</span>
            </button>
          )}
        </section>

        {/* Search + Status Filters + Range Selector */}
        <section className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[24px] p-4 space-y-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#666] dark:text-[#8a8a8f] absolute top-1/2 -translate-y-1/2 start-3.5"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`ابحث في 100 درس بمستوى ${selectedLevel} (بالعربية أو الإنجليزية)...`}
              aria-label="بحث في دروس المستوى"
              className="w-full ps-10 pe-3.5 py-2.5 rounded-2xl bg-white/90 dark:bg-[#121212] text-sm text-[#111] dark:text-white placeholder:text-[#8a8a8f] focus:outline-none focus:ring-2 focus:ring-[#4f8cff]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {STATUS_FILTERS.map((sf) => (
              <button
                key={sf.id}
                type="button"
                onClick={() => setStatusFilter(sf.id)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                  statusFilter === sf.id
                    ? 'bg-[#2b8be0] text-white'
                    : 'bg-white/80 dark:bg-[#121212] text-[#666] dark:text-[#8a8a8f]'
                }`}
              >
                {sf.label}
              </button>
            ))}
          </div>

          {!isSearchingOrFiltering ? (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#c9ccd2]/60 dark:border-[#3a3a3c]/60">
              <span className="text-xs font-bold text-[#666] dark:text-[#8a8a8f]">
                نطاق الدروس:
              </span>
              <div className="flex flex-wrap gap-1">
                {RANGE_OPTIONS.map((rng) => (
                  <button
                    key={rng.id}
                    type="button"
                    onClick={() => setRangeId(rng.id)}
                    className={`px-2.5 py-1 rounded-full text-xs font-bold tabular-nums transition-colors ${
                      rangeId === rng.id
                        ? 'bg-[#1d3447] text-white dark:bg-[#4f8cff]'
                        : 'bg-white/80 dark:bg-[#121212] text-[#666] dark:text-[#8a8a8f]'
                    }`}
                  >
                    {rng.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-xs font-bold text-[#4f8cff] tabular-nums">
              نتائج البحث والتصفية: {visibleTopics.length} من {levelTopics.length} درساً
            </div>
          )}
        </section>

        {/* Winding Path Nodes (#path / .node) */}
        <div className="py-2 flex flex-col items-center">
          {visibleTopics.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#666] dark:text-[#8a8a8f] space-y-2">
              <p>لا توجد دروس مطابقة لعبارة البحث أو التصفية الحالية.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('all');
                }}
                className="px-4 py-2 rounded-full bg-[#2b8be0] text-white text-xs font-bold"
              >
                إظهار كل الدروس
              </button>
            </div>
          ) : (
            visibleTopics.map((topic, idx) => {
              const prog = user.lessonProgress?.[topic.id];
              const stars = prog?.stars ?? user.topicStars[topic.id] ?? 0;
              const status = getTopicStatus(topic.id, user);
              const offsetClass = NODE_OFFSETS[idx % NODE_OFFSETS.length];

              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => onStartTopic(topic)}
                  className={`group flex flex-col items-center w-[210px] mb-6 font-bold transition-transform hover:scale-[1.03] focus-visible:outline-none ${offsetClass}`}
                >
                  <div
                    className="flex items-center gap-0.5 text-xl tracking-wider mb-1"
                    aria-label={`${stars} من 3 نجوم`}
                  >
                    {[1, 2, 3].map((n) => (
                      <span
                        key={n}
                        className={
                          n <= stars ? 'text-[#ffc400]' : 'text-[#c9ccd2] dark:text-[#3a3a3c]'
                        }
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <div className="relative">
                    <div
                      className={`w-24 h-24 rounded-full border-[5px] bg-[#1d3447] grid place-items-center text-[42px] shadow-sm group-focus-visible:ring-4 group-focus-visible:ring-[#4f8cff] ${
                        status === 'completed'
                          ? 'border-[#34c759]'
                          : status === 'in_progress'
                            ? 'border-[#4f8cff]'
                            : status === 'needs_review'
                              ? 'border-[#ffc400]'
                              : 'border-[#c9ccd2] dark:border-[#3a3a3c]'
                      }`}
                    >
                      <span aria-hidden="true">{topic.emoji}</span>
                    </div>
                    <span
                      dir="ltr"
                      className="absolute -top-1 -end-1 px-2 py-0.5 rounded-full bg-[#2b8be0] text-white text-[11px] font-extrabold tabular-nums shadow"
                    >
                      #{topic.orderNo}
                    </span>
                    {status === 'completed' && (
                      <CheckCircle2
                        className="w-6 h-6 text-[#34c759] fill-white dark:fill-[#121212] absolute -bottom-1 -start-1"
                        aria-label="مكتمل"
                      />
                    )}
                  </div>
                  <span className="font-en text-sm sm:text-base font-bold text-[#111] dark:text-white mt-2 text-center line-clamp-2 leading-tight">
                    {topic.title}
                  </span>
                  <span className="text-xs text-[#666] dark:text-[#8a8a8f] text-center line-clamp-1 mt-0.5">
                    {topic.titleAr} · {topic.words.length} كلمات
                  </span>
                </button>
              );
            })
          )}

          {!isSearchingOrFiltering && rangeId !== 'all' && rangeId !== '76-100' && (
            <button
              type="button"
              onClick={() => {
                const nextMap: Record<string, string> = {
                  '1-25': '26-50',
                  '26-50': '51-75',
                  '51-75': '76-100',
                };
                setRangeId(nextMap[rangeId] ?? 'all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-2 px-6 py-3 rounded-full bg-[#e6e8ec] dark:bg-[#232323] text-[#111] dark:text-white text-sm font-bold hover:opacity-90 transition-opacity"
            >
              عرض المجموعة التالية (25 درساً إضافياً) ›
            </button>
          )}
        </div>
      </div>

      {/* Desktop Companion Panel */}
      <aside className="hidden lg:flex lg:col-span-5 flex-col gap-4 sticky top-20">
        {/* Daily 5/10/15-Minute Session Card */}
        <div className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[24px] p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#111] dark:text-white inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#4f8cff]" aria-hidden="true" />
              الهدف الزمني اليومي
            </h2>
            <div className="flex items-center gap-1">
              {([5, 10, 15] as const).map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => onSelectDailyGoalMinutes(mins)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                    user.dailyGoalMinutes === mins
                      ? 'bg-[#2b8be0] text-white'
                      : 'bg-white/80 dark:bg-[#121212] text-[#666] dark:text-[#8a8a8f]'
                  }`}
                >
                  {mins} د
                </button>
              ))}
            </div>
          </div>

          {dailySessionTopic && (
            <div className="bg-white/80 dark:bg-[#121212] rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs text-[#666] dark:text-[#8a8a8f]">
                <span>جلسة اليوم ({user.dailyGoalMinutes} دقائق)</span>
                <span className="font-bold text-[#4f8cff]">
                  {selectedLevel} · #{dailySessionTopic.orderNo}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-3xl leading-none" aria-hidden="true">
                  {dailySessionTopic.emoji}
                </span>
                <div className="min-w-0">
                  <div className="font-en text-sm font-bold text-[#111] dark:text-white truncate">
                    {dailySessionTopic.title}
                  </div>
                  <div className="text-xs text-[#666] dark:text-[#8a8a8f] truncate">
                    {dailySessionTopic.titleAr}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onStartDailySession(dailySessionTopic, user.dailyGoalMinutes)}
                className="w-full py-2.5 rounded-xl bg-[#4f8cff] text-white text-xs font-extrabold hover:opacity-95"
              >
                {user.dailySession?.date === today &&
                user.dailySession?.topicId === dailySessionTopic.id &&
                !user.dailySession.completed
                  ? 'متابعة جلسة اليوم'
                  : 'ابدأ جلسة اليوم'}
              </button>
            </div>
          )}
        </div>

        {/* Daily XP Progress */}
        <div className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[24px] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#111] dark:text-white">التقدّم اليومي</h2>
            <span dir="ltr" className="text-sm font-bold text-[#4f8cff] tabular-nums">
              {user.todayXp} / {user.dailyGoalXp} XP ({dailyGoalPct}%)
            </span>
          </div>
          <div className="h-3 bg-[#c9ccd2] dark:bg-[#3a3a3c] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#4f8cff] rounded-full transition-all duration-300"
              style={{ width: `${dailyGoalPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-[#666] dark:text-[#8a8a8f] pt-1 tabular-nums">
            <span className="inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#4f8cff]" aria-hidden="true" />
              <span dir="ltr">{user.totalXp} XP</span> إجمالي
            </span>
            <span>السلسلة: {user.streakDays} يوم</span>
            <span>القلوب: {user.hearts}/5</span>
          </div>
        </div>

        <div className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[24px] p-6 space-y-3">
          <h2 className="text-base font-bold text-[#111] dark:text-white">أدوات المراجعة السريعة</h2>
          <button
            type="button"
            onClick={onOpenReview}
            className="w-full py-3 px-4 rounded-2xl bg-white/80 dark:bg-[#121212] text-[#111] dark:text-white text-sm font-bold flex items-center justify-between hover:opacity-90 transition-opacity"
          >
            <span className="inline-flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-[#4f8cff]" aria-hidden="true" />
              المراجعة الذكية (SM-2)
            </span>
            <span className="text-xs text-[#4f8cff] tabular-nums">{dueReviewCount} مستحقة</span>
          </button>

          <button
            type="button"
            onClick={onOpenSavedWords}
            className="w-full py-3 px-4 rounded-2xl bg-white/80 dark:bg-[#121212] text-[#111] dark:text-white text-sm font-bold flex items-center justify-between hover:opacity-90 transition-opacity"
          >
            <span>🔖 الكلمات المحفوظة</span>
            <span className="text-xs text-[#4f8cff] tabular-nums">{user.savedWords.length} كلمة</span>
          </button>
        </div>

        <div className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[24px] p-6 space-y-3">
          <h2 className="text-base font-bold text-[#111] dark:text-white">تمارين تفاعلية سريعة</h2>
          <div className="space-y-2">
            {practiceLessons.slice(0, 3).map((lesson) => (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onStartPracticeQuiz(lesson)}
                className="w-full py-2.5 px-4 rounded-2xl bg-white/80 dark:bg-[#121212] text-[#111] dark:text-white text-sm font-semibold flex items-center justify-between hover:opacity-90 transition-opacity"
              >
                <span>{lesson.titleAr}</span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#4f8cff]">
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  ابدأ
                </span>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
