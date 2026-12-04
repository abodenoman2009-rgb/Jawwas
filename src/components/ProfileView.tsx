import { CheckCircle2, LogIn, LogOut, Mic, Plus, Trash2, Volume2 } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { UNITS } from '../data/curriculum';
import type { CEFRLevel, CustomExerciseItem, DailyGoalMinutes, UserProgressState } from '../types';
import {
  getVoicePersona,
  playEnglishAudio,
  setVoicePersona,
  STUDIO_VOICE_OPTIONS,
  subscribeAudioStatus,
  subscribeVoicePersona,
  type StudioVoicePersona,
} from '../utils/speech';

interface ProfileViewProps {
  user: UserProgressState;
  isSignedIn: boolean;
  authLoading: boolean;
  onSignInGoogle: () => void;
  onSignOut: () => void;
  onUpdateSettings: (updates: {
    displayName: string;
    level: CEFRLevel;
    dailyGoalXp: number;
    dailyGoalMinutes: DailyGoalMinutes;
  }) => void;
  onAddCustomExercise: (item: CustomExerciseItem) => void;
  onDeleteCustomExercise: (id: string) => void;
  onOpenSavedWords: () => void;
}

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const DAILY_GOALS = [20, 30, 50, 100];
const DAILY_MINUTES_OPTIONS: DailyGoalMinutes[] = [5, 10, 15];

export function ProfileView({
  user,
  isSignedIn,
  authLoading,
  onSignInGoogle,
  onSignOut,
  onUpdateSettings,
  onAddCustomExercise,
  onDeleteCustomExercise,
  onOpenSavedWords,
}: ProfileViewProps) {
  const [displayName, setDisplayName] = useState(user.displayName);
  const [level, setLevel] = useState<CEFRLevel>(user.level);
  const [dailyGoalXp, setDailyGoalXp] = useState(user.dailyGoalXp);
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<DailyGoalMinutes>(user.dailyGoalMinutes);
  const [savedNotice, setSavedNotice] = useState(false);

  // Content Studio State
  const [unitId, setUnitId] = useState(UNITS[0]?.id ?? 'unit-a1-1');
  const [exType, setExType] = useState<CustomExerciseItem['type']>('mcq');
  const [word, setWord] = useState('');
  const [translationAr, setTranslationAr] = useState('');
  const [phonetic, setPhonetic] = useState('');
  const [distractors, setDistractors] = useState('');
  const [studioError, setStudioError] = useState('');
  const [studioNotice, setStudioNotice] = useState('');
  const [voicePersona, setVoicePersonaState] = useState<StudioVoicePersona>(() =>
    getVoicePersona(),
  );
  const [testingVoice, setTestingVoice] = useState<StudioVoicePersona | null>(null);

  useEffect(() => {
    const unsubVoice = subscribeVoicePersona(setVoicePersonaState);
    const unsubAudio = subscribeAudioStatus((status) => {
      if (!status.isPlaying) {
        setTestingVoice(null);
      }
    });
    return () => {
      unsubVoice();
      unsubAudio();
    };
  }, []);

  const handleSelectStudioVoice = (next: StudioVoicePersona) => {
    setVoicePersona(next);
    setVoicePersonaState(next);
  };

  const handleTestStudioVoice = (option: (typeof STUDIO_VOICE_OPTIONS)[number]) => {
    setVoicePersona(option.id);
    setVoicePersonaState(option.id);
    setTestingVoice(option.id);
    void playEnglishAudio(option.sampleText, {
      voice: option.id,
      mode: 'sentence',
    });
  };

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    const clean = displayName.trim();
    if (!clean) return;
    onUpdateSettings({ displayName: clean, level, dailyGoalXp, dailyGoalMinutes });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleCreateExercise = (e: FormEvent) => {
    e.preventDefault();
    setStudioError('');
    setStudioNotice('');

    const w = word.trim();
    const tr = translationAr.trim();
    if (!w || !tr) {
      setStudioError('يرجى إدخال الكلمة الإنجليزية ومعناها العربي.');
      return;
    }

    const extraOpts = distractors
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const options =
      exType === 'mcq'
        ? Array.from(new Set([tr, ...(extraOpts.length > 0 ? extraOpts : ['مثال آخر', 'ترجمة بديلة', 'كلمة أخرى'])]))
        : exType === 'listen'
          ? Array.from(new Set([w, ...(extraOpts.length > 0 ? extraOpts : ['Welcome', 'Goodbye', 'Notebook'])]))
          : [];

    const item: CustomExerciseItem = {
      id: `custom-${Date.now()}`,
      unitId,
      type: exType,
      prompt:
        exType === 'mcq'
          ? `اختر الترجمة الصحيحة لكلمة "${w}"`
          : exType === 'listen'
            ? 'استمع إلى الكلمة واختر ما سمعته'
            : exType === 'translate'
              ? `ترجم إلى العربية: "${w}"`
              : exType === 'speak'
                ? `انطق الكلمة بصوت واضح: "${w}"`
                : `رتّب الكلمات لتكوين: "${w}"`,
      word: w,
      translationAr: tr,
      phonetic: phonetic.trim(),
      correctAnswer: exType === 'mcq' || exType === 'translate' ? tr : w,
      options,
    };

    onAddCustomExercise(item);
    setWord('');
    setTranslationAr('');
    setPhonetic('');
    setDistractors('');
    setStudioNotice('تمت إضافة التمرين بنجاح ويمكنك تشغيله من تبويب التمرين.');
  };

  return (
    <div className="space-y-6">
      {/* Account & Sync Card */}
      <section className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[24px] p-5 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#c9ccd2] dark:border-[#3a3a3c]">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-bold text-[#111] dark:text-white">
              الملف الشخصي والمزامنة
            </h1>
            <p className="text-sm text-[#666] dark:text-[#8a8a8f]">
              {isSignedIn
                ? `متصل بحساب Google (${user.email || user.displayName}) — تُحفظ بياناتك سحابياً.`
                : 'تعمل حالياً بالحفظ المحلي. سجّل الدخول بحساب Google لمزامنة تقدمك ولوحة المتصدرين.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenSavedWords}
              className="px-4 py-2.5 bg-white/85 dark:bg-[#121212] text-[#111] dark:text-white text-xs font-bold rounded-full hover:opacity-90"
            >
              🔖 المحفوظة ({user.savedWords.length})
            </button>

            {isSignedIn ? (
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/85 dark:bg-[#121212] text-[#111] dark:text-white text-xs font-bold rounded-full hover:opacity-90"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                خروج
              </button>
            ) : (
              <button
                type="button"
                disabled={authLoading}
                onClick={onSignInGoogle}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4f8cff] text-white text-xs font-bold rounded-full hover:opacity-95 disabled:opacity-60"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                دخول عبر Google
              </button>
            )}
          </div>
        </div>

        <form onSubmit={handleSaveProfile} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="profile-name" className="block text-xs font-semibold text-[#666] dark:text-[#8a8a8f] mb-1.5">
              اسم المتعلّم
            </label>
            <input
              id="profile-name"
              type="text"
              required
              maxLength={60}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white/90 dark:bg-[#121212] text-[#111] dark:text-white rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#4f8cff]"
            />
          </div>

          <div>
            <label htmlFor="profile-level" className="block text-xs font-semibold text-[#666] dark:text-[#8a8a8f] mb-1.5">
              المستوى المستهدف (CEFR)
            </label>
            <select
              id="profile-level"
              value={level}
              onChange={(e) => setLevel(e.target.value as CEFRLevel)}
              className="w-full px-3.5 py-2.5 text-sm bg-white/90 dark:bg-[#121212] text-[#111] dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4f8cff]"
            >
              {LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="profile-goal" className="block text-xs font-semibold text-[#666] dark:text-[#8a8a8f] mb-1.5">
              الهدف اليومي (XP)
            </label>
            <select
              id="profile-goal"
              value={dailyGoalXp}
              onChange={(e) => setDailyGoalXp(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 text-sm bg-white/90 dark:bg-[#121212] text-[#111] dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4f8cff]"
            >
              {DAILY_GOALS.map((g) => (
                <option key={g} value={g}>
                  {g} XP يومياً
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="profile-minutes" className="block text-xs font-semibold text-[#666] dark:text-[#8a8a8f] mb-1.5">
              مدة الجلسة اليومية
            </label>
            <select
              id="profile-minutes"
              value={dailyGoalMinutes}
              onChange={(e) => setDailyGoalMinutes(Number(e.target.value) as DailyGoalMinutes)}
              className="w-full px-3.5 py-2.5 text-sm bg-white/90 dark:bg-[#121212] text-[#111] dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4f8cff]"
            >
              {DAILY_MINUTES_OPTIONS.map((m) => (
                <option key={m} value={m}>
                  {m} دقائق يومياً
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 lg:col-span-4 flex items-center justify-between gap-4 pt-1">
            {savedNotice ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#34c759]">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                تم حفظ الإعدادات بنجاح
              </span>
            ) : (
              <span />
            )}
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#2b8be0] text-white text-sm font-bold rounded-full hover:opacity-95"
            >
              حفظ الإعدادات
            </button>
          </div>
        </form>
      </section>

      {/* Studio Voice Persona Settings */}
      <section className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[24px] p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-[#111] dark:text-white inline-flex items-center gap-2">
              <Mic className="w-5 h-5 text-[#4f8cff]" aria-hidden="true" />
              صوت المذيع الإنجليزي (جودة استوديو احترافية)
            </h2>
            <p className="text-sm text-[#666] dark:text-[#8a8a8f]">
              اختر الصوت المفضّل للاستماع إلى الدروس والكلمات والمحادثات بنطق بشري نقي وواضح.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STUDIO_VOICE_OPTIONS.map((option) => {
            const active = voicePersona === option.id;
            const isTesting = testingVoice === option.id;
            return (
              <div
                key={option.id}
                className={`rounded-2xl p-4 border-2 transition-colors space-y-3 ${
                  active
                    ? 'border-[#4f8cff] bg-white/95 dark:bg-[#121212]'
                    : 'border-transparent bg-white/75 dark:bg-[#121212]/75'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="text-sm sm:text-base font-extrabold text-[#111] dark:text-white">
                      {option.labelAr}
                    </h3>
                    <p className="text-xs text-[#666] dark:text-[#8a8a8f] leading-relaxed">
                      {option.descriptionAr}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelectStudioVoice(option.id)}
                    aria-pressed={active}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 transition-colors ${
                      active
                        ? 'bg-[#2b8be0] text-white'
                        : 'bg-[#e6e8ec] dark:bg-[#232323] text-[#111] dark:text-white hover:opacity-90'
                    }`}
                  >
                    {active ? 'مُفعّل' : 'اختيار'}
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#c9ccd2]/50 dark:border-[#3a3a3c]/60">
                  <p dir="ltr" className="font-en text-xs text-[#666] dark:text-[#8a8a8f] leading-relaxed flex-1 min-w-[180px]">
                    &ldquo;{option.sampleText}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => handleTestStudioVoice(option)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#4f8cff]/15 text-[#2b8be0] dark:text-[#4f8cff] text-xs font-bold shrink-0 hover:opacity-90"
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    {isTesting ? 'جارٍ التشغيل...' : 'استمع للعينة'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Custom Exercise / Content Studio */}
      <section className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[24px] p-5 sm:p-7 space-y-5">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-[#111] dark:text-white">
            استوديو إضافة التمارين المخصّصة
          </h2>
          <p className="text-sm text-[#666] dark:text-[#8a8a8f]">
            أضف مفردات أو تمارين مخصّصة إلى أي وحدة تعليمية وتدرّب عليها من تبويب التمرين.
          </p>
        </div>

        <form onSubmit={handleCreateExercise} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="studio-unit" className="block text-xs font-semibold text-[#666] dark:text-[#8a8a8f] mb-1.5">
              الوحدة المستهدفة
            </label>
            <select
              id="studio-unit"
              value={unitId}
              onChange={(e) => setUnitId(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white/90 dark:bg-[#121212] text-[#111] dark:text-white rounded-xl"
            >
              {UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.level} — {u.titleAr}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="studio-type" className="block text-xs font-semibold text-[#666] dark:text-[#8a8a8f] mb-1.5">
              نوع التمرين
            </label>
            <select
              id="studio-type"
              value={exType}
              onChange={(e) => setExType(e.target.value as CustomExerciseItem['type'])}
              className="w-full px-3.5 py-2.5 text-sm bg-white/90 dark:bg-[#121212] text-[#111] dark:text-white rounded-xl"
            >
              <option value="mcq">اختيار من متعدد (MCQ)</option>
              <option value="translate">ترجمة</option>
              <option value="listen">استماع</option>
              <option value="speak">نطق</option>
              <option value="order">ترتيب كلمات</option>
            </select>
          </div>

          <div>
            <label htmlFor="studio-word" className="block text-xs font-semibold text-[#666] dark:text-[#8a8a8f] mb-1.5">
              الكلمة أو الجملة بالإنجليزية
            </label>
            <input
              id="studio-word"
              type="text"
              dir="ltr"
              value={word}
              onChange={(e) => setWord(e.target.value)}
              placeholder="e.g. Library"
              className="font-en w-full px-3.5 py-2.5 text-sm bg-white/90 dark:bg-[#121212] text-[#111] dark:text-white rounded-xl"
            />
          </div>

          <div>
            <label htmlFor="studio-ar" className="block text-xs font-semibold text-[#666] dark:text-[#8a8a8f] mb-1.5">
              المعنى بالعربية
            </label>
            <input
              id="studio-ar"
              type="text"
              value={translationAr}
              onChange={(e) => setTranslationAr(e.target.value)}
              placeholder="مثال: مكتبة"
              className="w-full px-3.5 py-2.5 text-sm bg-white/90 dark:bg-[#121212] text-[#111] dark:text-white rounded-xl"
            />
          </div>

          <div>
            <label htmlFor="studio-phonetic" className="block text-xs font-semibold text-[#666] dark:text-[#8a8a8f] mb-1.5">
              النطق الصوتي (اختياري)
            </label>
            <input
              id="studio-phonetic"
              type="text"
              dir="ltr"
              value={phonetic}
              onChange={(e) => setPhonetic(e.target.value)}
              placeholder="/ˈlaɪbreri/"
              className="font-mono-tabular w-full px-3.5 py-2.5 text-sm bg-white/90 dark:bg-[#121212] text-[#111] dark:text-white rounded-xl"
            />
          </div>

          <div>
            <label htmlFor="studio-distractors" className="block text-xs font-semibold text-[#666] dark:text-[#8a8a8f] mb-1.5">
              خيارات مضلّلة مفصولة بفاصلة (اختياري)
            </label>
            <input
              id="studio-distractors"
              type="text"
              value={distractors}
              onChange={(e) => setDistractors(e.target.value)}
              placeholder="مدرسة, حديقة, مطعم"
              className="w-full px-3.5 py-2.5 text-sm bg-white/90 dark:bg-[#121212] text-[#111] dark:text-white rounded-xl"
            />
          </div>

          <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="text-xs font-bold">
              {studioError && <span className="text-[#ff453a]">{studioError}</span>}
              {studioNotice && <span className="text-[#34c759]">{studioNotice}</span>}
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#4f8cff] text-white text-sm font-bold rounded-full hover:opacity-95"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              إضافة التمرين
            </button>
          </div>
        </form>

        {user.customExercises.length > 0 && (
          <div className="border-t border-[#c9ccd2] dark:border-[#3a3a3c] pt-4 space-y-2">
            <h3 className="text-sm font-bold text-[#111] dark:text-white">
              التمارين المضافة ({user.customExercises.length})
            </h3>
            <div className="space-y-2">
              {user.customExercises.map((ex) => (
                <div
                  key={ex.id}
                  className="bg-white/85 dark:bg-[#121212] rounded-xl px-4 py-2.5 flex items-center justify-between gap-4 text-sm"
                >
                  <div>
                    <span className="font-en font-bold text-[#111] dark:text-white">{ex.word}</span>
                    <span className="mx-2 text-[#8a8a8f]">·</span>
                    <span className="text-[#4f8cff] font-semibold">{ex.translationAr}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteCustomExercise(ex.id)}
                    aria-label={`حذف تمرين ${ex.word}`}
                    className="p-1.5 text-[#8a8a8f] hover:text-[#ff453a]"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
