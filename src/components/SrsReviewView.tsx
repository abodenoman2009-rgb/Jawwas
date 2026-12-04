import { CheckCircle2, Heart, RotateCcw, Volume2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { WORDS } from '../data/curriculum';
import { getWordMetaById } from '../data/learnTopics';
import type { CEFRLevel, SrsState, WordMasteryLevel } from '../types';
import { formatDateKey, isSrsDue, MAX_HEARTS, sortDueSrsItems } from '../utils/learningEngine';
import {
  playEnglishAudio,
  playFeedbackTone,
  prefetchEnglishAudio,
} from '../utils/speech';
import { StudioVoiceToggle } from './StudioVoiceToggle';

interface SrsReviewViewProps {
  srsItems: Record<string, SrsState>;
  hearts: number;
  selectedLevel?: CEFRLevel;
  onSubmitReview: (wordId: string, remembered: boolean) => void;
}

type ReviewScopeFilter = 'all_due' | 'current_level' | 'mistakes_only';

function resolveWordMeta(wordId: string) {
  const fromCurr = WORDS[wordId];
  if (fromCurr) {
    return {
      word: fromCurr.word,
      translationAr: fromCurr.translationAr,
      phonetic: fromCurr.phonetic,
      exampleEn: fromCurr.exampleEn,
      exampleAr: fromCurr.exampleAr,
      level: fromCurr.level,
      emoji: '📘',
      audioUrl: undefined,
      slowAudioUrl: undefined,
    };
  }
  const fromTopics = getWordMetaById(wordId);
  if (fromTopics) {
    return {
      word: fromTopics.word,
      translationAr: fromTopics.translationAr,
      phonetic: fromTopics.phonetic || '',
      exampleEn: fromTopics.exampleEn,
      exampleAr: fromTopics.exampleAr,
      level: fromTopics.level,
      emoji: fromTopics.emoji,
      audioUrl: fromTopics.audioUrl,
      slowAudioUrl: fromTopics.slowAudioUrl,
    };
  }
  return undefined;
}

function getMasteryLabel(level?: WordMasteryLevel): { label: string; colorClass: string } {
  switch (level) {
    case 'mastered':
      return { label: 'متقنة', colorClass: 'text-[#34c759]' };
    case 'reviewing':
      return { label: 'قيد المراجعة', colorClass: 'text-[#4f8cff]' };
    case 'learning':
      return { label: 'قيد التعلّم', colorClass: 'text-[#d97706] dark:text-[#ffc400]' };
    default:
      return { label: 'جديدة', colorClass: 'text-[#666] dark:text-[#8a8a8f]' };
  }
}

export function SrsReviewView({
  srsItems,
  hearts,
  selectedLevel,
  onSubmitReview,
}: SrsReviewViewProps) {
  const today = formatDateKey();
  const [scope, setScope] = useState<ReviewScopeFilter>('all_due');
  const [revealed, setRevealed] = useState(false);

  const allDueSorted = useMemo(() => {
    const valid = Object.values(srsItems).filter((item) => Boolean(resolveWordMeta(item.wordId)));
    return sortDueSrsItems(valid, today);
  }, [srsItems, today]);

  const filteredDue = useMemo(() => {
    if (scope === 'current_level' && selectedLevel) {
      return allDueSorted.filter((item) => {
        const meta = resolveWordMeta(item.wordId);
        return (item.level ?? meta?.level) === selectedLevel;
      });
    }
    if (scope === 'mistakes_only') {
      return allDueSorted.filter((item) => item.mistakesCount > 0);
    }
    return allDueSorted;
  }, [allDueSorted, scope, selectedLevel]);

  const allTracked = useMemo(() => {
    return Object.values(srsItems)
      .filter((item) => Boolean(resolveWordMeta(item.wordId)))
      .sort((a, b) => b.mistakesCount - a.mistakesCount || a.nextReview.localeCompare(b.nextReview));
  }, [srsItems]);

  const activeSrs = filteredDue[0];
  const activeWord = activeSrs ? resolveWordMeta(activeSrs.wordId) : undefined;
  const masteryInfo = getMasteryLabel(activeSrs?.masteryLevel);

  useEffect(() => {
    if (activeWord?.word && !activeWord.audioUrl) {
      prefetchEnglishAudio(activeWord.word, { mode: 'word' });
    }
  }, [activeWord?.word, activeWord?.audioUrl]);

  const handleRate = (remembered: boolean) => {
    if (!activeSrs) return;
    playFeedbackTone(remembered ? 'success' : 'error');
    onSubmitReview(activeSrs.wordId, remembered);
    setRevealed(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-xl sm:text-2xl font-bold text-[#111] dark:text-white">
            المراجعة الذكية المتباعدة (SM-2)
          </h1>
          <p className="text-sm text-[#666] dark:text-[#8a8a8f]">
            الأولوية للكلمات التي أخطأت فيها والبطاقات المستحقة اليوم لاستعادة القلوب وتثبيت الحفظ.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm font-bold tabular-nums">
          <StudioVoiceToggle />
          <span className="text-[#4f8cff]">{allDueSorted.length} مستحقة اليوم</span>
          <span aria-hidden="true" className="text-[#c9ccd2] dark:text-[#3a3a3c]">
            ·
          </span>
          <span className="inline-flex items-center gap-1 text-[#ff453a]">
            <Heart className="w-4 h-4 fill-[#ff453a]" aria-hidden="true" />
            {hearts}/{MAX_HEARTS} قلوب
          </span>
        </div>
      </div>

      {/* Scope Filter Bar */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setScope('all_due');
            setRevealed(false);
          }}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
            scope === 'all_due'
              ? 'bg-[#2b8be0] text-white'
              : 'bg-[#e6e8ec] dark:bg-[#232323] text-[#666] dark:text-[#8a8a8f]'
          }`}
        >
          كل المستحقة ({allDueSorted.length})
        </button>
        {selectedLevel && (
          <button
            type="button"
            onClick={() => {
              setScope('current_level');
              setRevealed(false);
            }}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
              scope === 'current_level'
                ? 'bg-[#2b8be0] text-white'
                : 'bg-[#e6e8ec] dark:bg-[#232323] text-[#666] dark:text-[#8a8a8f]'
            }`}
          >
            المستوى {selectedLevel}
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            setScope('mistakes_only');
            setRevealed(false);
          }}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
            scope === 'mistakes_only'
              ? 'bg-[#2b8be0] text-white'
              : 'bg-[#e6e8ec] dark:bg-[#232323] text-[#666] dark:text-[#8a8a8f]'
          }`}
        >
          كلمات الأخطاء الصعبة
        </button>
      </div>

      {/* Active Review Card */}
      {activeWord && activeSrs ? (
        <section className="max-w-xl mx-auto bg-[#e6e8ec] dark:bg-[#232323] rounded-[28px] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#666] dark:text-[#8a8a8f]">
            <span className="tabular-nums">
              الفاصل الحالي: <strong>{activeSrs.intervalDays}</strong> يوم · أخطاء:{' '}
              <strong>{activeSrs.mistakesCount}</strong>
            </span>
            <span className="font-bold">
              <span className={masteryInfo.colorClass}>{masteryInfo.label}</span> · المستوى{' '}
              {activeWord.level}
            </span>
          </div>

          <div className="text-center py-4 space-y-3">
            <div className="text-6xl leading-none" aria-hidden="true">
              {activeWord.emoji}
            </div>
            <p className="font-en text-3xl sm:text-4xl font-extrabold text-[#111] dark:text-white">
              {activeWord.word}
            </p>
            {activeWord.phonetic && (
              <p className="font-mono-tabular text-sm text-[#666] dark:text-[#8a8a8f]" dir="ltr">
                {activeWord.phonetic}
              </p>
            )}
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() =>
                  playEnglishAudio(activeWord.word, {
                    rate: 0.85,
                    audioUrl: activeWord.audioUrl,
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#4f8cff]/15 text-[#2b8be0] dark:text-[#4f8cff] text-xs font-bold rounded-full hover:opacity-85 transition-opacity"
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                استمع للنطق
              </button>
              <button
                type="button"
                onClick={() =>
                  playEnglishAudio(activeWord.word, {
                    rate: 0.55,
                    slowAudioUrl: activeWord.slowAudioUrl,
                    audioUrl: activeWord.audioUrl,
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-2 bg-white/75 dark:bg-[#121212] text-[#666] dark:text-[#8a8a8f] text-xs font-bold rounded-full hover:opacity-85 transition-opacity"
              >
                🐢 بطيء
              </button>
            </div>
          </div>

          {!revealed ? (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="w-full py-3.5 bg-[#4f8cff] text-white text-base font-extrabold rounded-[30px] hover:opacity-95 transition-opacity"
            >
              إظهار المعنى والمثال
            </button>
          ) : (
            <div className="space-y-5 pt-4 border-t border-[#c9ccd2] dark:border-[#3a3a3c]">
              <div className="text-center space-y-1.5">
                <p className="text-2xl font-extrabold text-[#4f8cff]">{activeWord.translationAr}</p>
                <p className="font-en text-sm text-[#111] dark:text-white">{activeWord.exampleEn}</p>
                <p className="text-xs text-[#666] dark:text-[#8a8a8f]">{activeWord.exampleAr}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleRate(false)}
                  className="py-3 px-4 bg-[#ff453a]/15 text-[#ff453a] text-sm font-bold rounded-2xl hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  صعبة — أعدها اليوم
                </button>
                <button
                  type="button"
                  onClick={() => handleRate(true)}
                  className="py-3 px-4 bg-[#34c759] text-white text-sm font-bold rounded-2xl hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>
                    تذكّرتها{' '}
                    <span dir="ltr" className="inline-block font-mono-tabular">(+5 XP)</span>
                  </span>
                </button>
              </div>
            </div>
          )}
        </section>
      ) : (
        <section className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[28px] p-8 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-[#34c759] mx-auto" aria-hidden="true" />
          <h2 className="text-lg font-bold text-[#111] dark:text-white">
            لا توجد مراجعات مستحقة في هذا التصنيف الآن
          </h2>
          <p className="text-sm text-[#666] dark:text-[#8a8a8f] max-w-md mx-auto">
            أتممت جميع الكلمات المستحقة حالياً. استمر في دروسك اليومية لإضافة مفردات جديدة.
          </p>
        </section>
      )}

      {/* Tracked Vocabulary Table */}
      <section className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[24px] p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-bold text-[#111] dark:text-white">
          سجل المفردات المتابَعة ({allTracked.length})
        </h2>
        {allTracked.length === 0 ? (
          <p className="text-sm text-[#666] dark:text-[#8a8a8f]">
            ابدأ أول درس لتُسجَّل الكلمات تلقائياً في نظام المراجعة.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-start">
              <thead>
                <tr className="border-b border-[#c9ccd2] dark:border-[#3a3a3c] text-xs text-[#666] dark:text-[#8a8a8f]">
                  <th className="py-2.5 px-3 font-semibold text-start">الكلمة</th>
                  <th className="py-2.5 px-3 font-semibold text-start">المعنى</th>
                  <th className="py-2.5 px-3 font-semibold text-start">الإتقان</th>
                  <th className="py-2.5 px-3 font-semibold text-start">الفاصل القادم</th>
                  <th className="py-2.5 px-3 font-semibold text-start">موعد المراجعة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c9ccd2]/50 dark:divide-[#3a3a3c]/60">
                {allTracked.slice(0, 60).map((item) => {
                  const w = resolveWordMeta(item.wordId);
                  if (!w) return null;
                  const due = isSrsDue(item, today);
                  const mastery = getMasteryLabel(item.masteryLevel);
                  return (
                    <tr key={item.wordId}>
                      <td className="py-3 px-3 text-start">
                        <span className="font-en inline-block font-bold text-[#111] dark:text-white">
                          {w.word}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-[#4f8cff] font-semibold">{w.translationAr}</td>
                      <td className="py-3 px-3 text-xs font-bold">
                        <span className={mastery.colorClass}>{mastery.label}</span>
                      </td>
                      <td className="py-3 px-3 tabular-nums text-[#666] dark:text-[#8a8a8f]">
                        {item.intervalDays} يوم
                      </td>
                      <td className="py-3 px-3 tabular-nums">
                        <span className={due ? 'text-[#ffc400] font-bold' : 'text-[#34c759]'}>
                          {due ? 'مستحقة اليوم' : item.nextReview}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
