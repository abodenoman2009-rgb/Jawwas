import {
  CheckCircle2,
  Heart,
  Mic,
  RotateCcw,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { WORDS } from '../data/curriculum';
import type { Exercise, Lesson } from '../types';
import { evaluateExerciseAnswer, MAX_HEARTS } from '../utils/learningEngine';
import {
  createSpeechRecognition,
  playEnglishAudio,
  playFeedbackTone,
  stopAllAudio,
} from '../utils/speech';
import { StudioVoiceToggle } from './StudioVoiceToggle';

interface LessonPlayerProps {
  lesson: Lesson;
  hearts: number;
  onExerciseResult: (exercise: Exercise, isCorrect: boolean) => void;
  onCompleteLesson: (stats: {
    lessonId: string;
    xpEarned: number;
    correctCount: number;
    totalCount: number;
    mistakesWordIds: string[];
  }) => void;
  onExit: () => void;
  onGoToReview: () => void;
}

const TYPE_LABELS_AR: Record<Exercise['type'], string> = {
  mcq: 'اختيار من متعدد',
  translate: 'ترجمة',
  listen: 'استماع',
  speak: 'تحدّث ونطق',
  order: 'ترتيب الكلمات',
  match: 'مطابقة الأزواج',
};

export function LessonPlayer({
  lesson,
  hearts,
  onExerciseResult,
  onCompleteLesson,
  onExit,
  onGoToReview,
}: LessonPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState('');
  const [textAnswer, setTextAnswer] = useState('');
  const [orderedTiles, setOrderedTiles] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});
  const [pendingEn, setPendingEn] = useState<string | null>(null);
  const [matchError, setMatchError] = useState<string | null>(null);
  const [checkedResult, setCheckedResult] = useState<{
    isCorrect: boolean;
    feedbackAr: string;
  } | null>(null);

  const [correctCount, setCorrectCount] = useState(0);
  const [mistakesWordIds, setMistakesWordIds] = useState<string[]>([]);
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [speechNote, setSpeechNote] = useState<string | null>(null);

  const recognitionRef = useRef(createSpeechRecognition());
  const exercise = lesson.exercises[currentIndex];
  const wordInfo = exercise ? WORDS[exercise.wordId] : undefined;

  const shuffledArColumn = useMemo(() => {
    if (!exercise?.pairs) return [];
    return [...exercise.pairs].sort((a, b) => a.ar.localeCompare(b.ar, 'ar'));
  }, [exercise]);

  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, []);

  useEffect(() => {
    if (!exercise) return;
    setSelectedOption('');
    setTextAnswer('');
    setOrderedTiles([]);
    setMatchedPairs({});
    setPendingEn(null);
    setMatchError(null);
    setCheckedResult(null);
    setSpeechNote(null);
    if (exercise.audioText && (exercise.type === 'listen' || exercise.type === 'mcq')) {
      void playEnglishAudio(exercise.audioText, { rate: 1 });
    }
  }, [exercise]);

  if (hearts <= 0 && !checkedResult) {
    return (
      <div className="max-w-xl mx-auto bg-[#e6e8ec] dark:bg-[#232323] rounded-[28px] p-8 text-center space-y-6 my-8">
        <div className="w-14 h-14 mx-auto rounded-full bg-[#ff453a]/15 flex items-center justify-center">
          <Heart className="w-7 h-7 text-[#ff453a]" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-[#111] dark:text-white">نفدت المحاولات (0 قلوب)</h2>
          <p className="text-sm text-[#666] dark:text-[#8a8a8f] leading-relaxed">
            يمكنك استعادة قلب فوراً عبر إتمام مراجعة ذكية للكلمات الصعبة.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onGoToReview}
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#4f8cff] text-white text-sm font-bold rounded-full hover:opacity-95"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            استعد قلباً عبر المراجعة
          </button>
          <button
            type="button"
            onClick={onExit}
            className="px-5 py-3 bg-white/80 dark:bg-[#121212] text-[#111] dark:text-white text-sm font-bold rounded-full hover:opacity-90"
          >
            العودة
          </button>
        </div>
      </div>
    );
  }

  if (!exercise) return null;

  const progressPct = Math.round(
    ((currentIndex + (checkedResult ? 1 : 0)) / lesson.exercises.length) * 100,
  );

  const availableOrderTiles = (exercise.wordTiles ?? []).filter((tile) => {
    const usedCount = orderedTiles.filter((t) => t === tile).length;
    const totalCount = (exercise.wordTiles ?? []).filter((t) => t === tile).length;
    return usedCount < totalCount;
  });

  const canCheck = (() => {
    if (checkedResult) return false;
    switch (exercise.type) {
      case 'mcq':
      case 'listen':
        return selectedOption.length > 0;
      case 'translate':
      case 'speak':
        return textAnswer.trim().length > 0;
      case 'order':
        return orderedTiles.length > 0;
      case 'match':
        return (
          (exercise.pairs?.length ?? 0) > 0 &&
          Object.keys(matchedPairs).length === (exercise.pairs?.length ?? 0)
        );
      default:
        return false;
    }
  })();

  const handleCheck = () => {
    let payload: string | string[] | Record<string, string> = selectedOption;
    if (exercise.type === 'translate' || exercise.type === 'speak') {
      payload = textAnswer;
    } else if (exercise.type === 'order') {
      payload = orderedTiles;
    } else if (exercise.type === 'match') {
      payload = matchedPairs;
    }

    const res = evaluateExerciseAnswer(exercise, payload);
    setCheckedResult(res);
    playFeedbackTone(res.isCorrect ? 'success' : 'error');

    if (res.isCorrect) {
      setCorrectCount((c) => c + 1);
    } else {
      setMistakesWordIds((prev) => Array.from(new Set([...prev, exercise.wordId])));
    }
    onExerciseResult(exercise, res.isCorrect);
  };

  const handleContinue = () => {
    if (currentIndex + 1 >= lesson.exercises.length) {
      playFeedbackTone('complete');
      onCompleteLesson({
        lessonId: lesson.id,
        xpEarned: lesson.xpReward,
        correctCount,
        totalCount: lesson.exercises.length,
        mistakesWordIds,
      });
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleMatchEnClick = (enWord: string) => {
    if (checkedResult || matchedPairs[enWord]) return;
    setMatchError(null);
    setPendingEn(enWord);
    void playEnglishAudio(enWord, { rate: 1 });
  };

  const handleMatchArClick = (arMeaning: string) => {
    if (checkedResult || !pendingEn) return;
    const correctPair = exercise.pairs?.find((p) => p.en === pendingEn);
    if (correctPair && correctPair.ar === arMeaning) {
      const next = { ...matchedPairs, [pendingEn]: arMeaning };
      setMatchedPairs(next);
      setPendingEn(null);
      setMatchError(null);
      playFeedbackTone('success');
      if (Object.keys(next).length === (exercise.pairs?.length ?? 0)) {
        const res = evaluateExerciseAnswer(exercise, next);
        setCheckedResult(res);
        setCorrectCount((c) => c + 1);
        onExerciseResult(exercise, true);
      }
    } else {
      setMatchError(`"${pendingEn}" لا تطابق "${arMeaning}" — حاول مجدداً.`);
      setPendingEn(null);
      playFeedbackTone('error');
      onExerciseResult(exercise, false);
    }
  };

  const handleStartMic = () => {
    if (!recognitionRef.current.supported) {
      setSpeechNote('المتصفح الحالي لا يدعم الميكروفون مباشرة؛ استخدم زر تأكيد النطق.');
      return;
    }
    setIsListeningMic(true);
    setSpeechNote('جارٍ الاستماع... انطق الجملة بالإنجليزية');
    recognitionRef.current.start(
      (transcript) => {
        setTextAnswer(transcript);
        setSpeechNote(`تم التقاط: "${transcript}"`);
      },
      () => {
        setSpeechNote('تعذّر التقاط الصوت. استخدم خيار التأكيد اليدوي.');
      },
      () => {
        setIsListeningMic(false);
      },
    );
  };

  return (
    <div className="max-w-2xl mx-auto py-3 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            stopAllAudio();
            onExit();
          }}
          aria-label="إغلاق التمرين"
          className="w-10 h-10 rounded-full grid place-items-center bg-[#e6e8ec] dark:bg-[#232323] text-[#111] dark:text-white"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex-1 min-w-[120px] h-3.5 bg-[#e6e8ec] dark:bg-[#232323] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#4f8cff] rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex items-center gap-2.5 text-sm font-bold tabular-nums shrink-0">
          <StudioVoiceToggle />
          <span className="text-[#666] dark:text-[#8a8a8f]">
            {currentIndex + 1}/{lesson.exercises.length}
          </span>
          <span className="inline-flex items-center gap-1 text-[#ff453a]">
            <Heart className="w-4 h-4 fill-[#ff453a]" aria-hidden="true" />
            {hearts}/{MAX_HEARTS}
          </span>
        </div>
      </div>

      <div className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[28px] p-6 sm:p-8 space-y-6">
        <div className="space-y-1.5">
          <div className="text-xs font-bold text-[#4f8cff]">
            {TYPE_LABELS_AR[exercise.type]} · {lesson.titleAr}
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#111] dark:text-white">
            {exercise.promptAr}
          </h2>
        </div>

        {(exercise.promptEn || exercise.audioText) && (
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white/80 dark:bg-[#121212] rounded-2xl p-4">
            <div className="space-y-1">
              {exercise.promptEn && (
                <p className="font-en text-xl font-extrabold text-[#111] dark:text-white">
                  {exercise.promptEn}
                </p>
              )}
              {wordInfo?.phonetic && (
                <p className="font-mono-tabular text-xs text-[#666] dark:text-[#8a8a8f]" dir="ltr">
                  {wordInfo.phonetic}
                </p>
              )}
            </div>
            {exercise.audioText && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void playEnglishAudio(exercise.audioText!, { rate: 1 })}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#4f8cff] text-white text-xs font-bold rounded-full hover:opacity-90"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  استمع
                </button>
                {exercise.type === 'listen' && (
                  <button
                    type="button"
                    onClick={() =>
                      void playEnglishAudio(exercise.audioText!, { rate: 0.55, mode: 'slow' })
                    }
                    className="px-3 py-2 bg-[#e6e8ec] dark:bg-[#232323] text-[#111] dark:text-white text-xs font-bold rounded-full"
                  >
                    🐢 ببطء
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {(exercise.type === 'mcq' || exercise.type === 'listen') && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(exercise.options ?? []).map((opt, idx) => {
              const isSelected = selectedOption === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={Boolean(checkedResult)}
                  onClick={() => {
                    setSelectedOption(opt);
                    if (exercise.type === 'listen') void playEnglishAudio(opt, { rate: 1 });
                  }}
                  className={`min-h-[54px] px-4 py-3 text-start rounded-2xl border-2 text-base font-bold transition-colors flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'border-[#4f8cff] bg-[#4f8cff]/15 text-[#111] dark:text-white'
                      : 'border-transparent bg-white/85 dark:bg-[#121212] text-[#111] dark:text-white hover:border-[#4f8cff]/40'
                  }`}
                >
                  <span className={exercise.type === 'listen' ? 'font-en' : ''}>{opt}</span>
                  <span className="font-mono-tabular text-xs text-[#8a8a8f]">{idx + 1}</span>
                </button>
              );
            })}
          </div>
        )}

        {exercise.type === 'translate' && (
          <div className="space-y-4">
            <input
              id="translate-input"
              type="text"
              dir="auto"
              aria-label="اكتب الترجمة هنا"
              disabled={Boolean(checkedResult)}
              value={textAnswer}
              onChange={(e) => setTextAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && canCheck) handleCheck();
              }}
              placeholder="اكتب الترجمة..."
              className="w-full px-4 py-3 text-base bg-white/90 dark:bg-[#121212] text-[#111] dark:text-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4f8cff]"
            />
            {exercise.wordTiles && exercise.wordTiles.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {exercise.wordTiles.map((tile) => (
                  <button
                    key={tile}
                    type="button"
                    disabled={Boolean(checkedResult)}
                    onClick={() =>
                      setTextAnswer((prev) => (prev.trim() ? `${prev.trim()} ${tile}` : tile))
                    }
                    className="px-3.5 py-2 text-sm font-bold bg-white/85 dark:bg-[#121212] text-[#111] dark:text-white rounded-xl hover:opacity-85"
                  >
                    {tile}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {exercise.type === 'order' && (
          <div className="space-y-4">
            <div
              dir="ltr"
              className="min-h-[68px] p-3 bg-white/80 dark:bg-[#121212] rounded-2xl flex flex-wrap items-center gap-2"
            >
              {orderedTiles.length === 0 ? (
                <span className="text-sm text-[#8a8a8f]" dir="rtl">
                  اضغط على الكلمات لترتيب الجملة...
                </span>
              ) : (
                orderedTiles.map((tile, idx) => (
                  <button
                    key={`${tile}-${idx}`}
                    type="button"
                    disabled={Boolean(checkedResult)}
                    onClick={() =>
                      setOrderedTiles((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="font-en px-3.5 py-2 bg-[#4f8cff] text-white text-sm font-bold rounded-xl"
                  >
                    {tile}
                  </button>
                ))
              )}
            </div>

            <div dir="ltr" className="flex flex-wrap items-center gap-2">
              {availableOrderTiles.map((tile, idx) => (
                <button
                  key={`${tile}-bank-${idx}`}
                  type="button"
                  disabled={Boolean(checkedResult)}
                  onClick={() => setOrderedTiles((prev) => [...prev, tile])}
                  className="font-en px-4 py-2 bg-white/85 dark:bg-[#121212] text-[#111] dark:text-white text-sm font-bold rounded-xl hover:opacity-85"
                >
                  {tile}
                </button>
              ))}
            </div>
          </div>
        )}

        {exercise.type === 'match' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3.5">
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#666] dark:text-[#8a8a8f]">الإنجليزية</p>
                {(exercise.pairs ?? []).map((pair) => {
                  const isMatched = Boolean(matchedPairs[pair.en]);
                  const isPending = pendingEn === pair.en;
                  return (
                    <button
                      key={pair.id}
                      type="button"
                      disabled={isMatched || Boolean(checkedResult)}
                      onClick={() => handleMatchEnClick(pair.en)}
                      className={`w-full min-h-[48px] px-4 py-2.5 font-en text-sm font-bold rounded-2xl border-2 text-center transition-colors ${
                        isMatched
                          ? 'bg-[#34c759]/20 border-[#34c759] text-[#34c759]'
                          : isPending
                            ? 'bg-[#4f8cff]/20 border-[#4f8cff] text-[#4f8cff]'
                            : 'bg-white/85 dark:bg-[#121212] border-transparent text-[#111] dark:text-white'
                      }`}
                    >
                      {pair.en}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-[#666] dark:text-[#8a8a8f]">المعنى العربي</p>
                {shuffledArColumn.map((pair) => {
                  const isMatched = Object.values(matchedPairs).includes(pair.ar);
                  return (
                    <button
                      key={`${pair.id}-ar`}
                      type="button"
                      disabled={isMatched || Boolean(checkedResult)}
                      onClick={() => handleMatchArClick(pair.ar)}
                      className={`w-full min-h-[48px] px-4 py-2.5 text-sm font-bold rounded-2xl border-2 text-center transition-colors ${
                        isMatched
                          ? 'bg-[#34c759]/20 border-[#34c759] text-[#34c759]'
                          : 'bg-white/85 dark:bg-[#121212] border-transparent text-[#111] dark:text-white'
                      }`}
                    >
                      {pair.ar}
                    </button>
                  );
                })}
              </div>
            </div>
            {matchError && (
              <p className="text-xs font-bold text-[#ff453a] bg-[#ff453a]/15 px-3 py-2 rounded-xl">
                {matchError}
              </p>
            )}
          </div>
        )}

        {exercise.type === 'speak' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={Boolean(checkedResult) || isListeningMic}
                onClick={handleStartMic}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#4f8cff] text-white text-sm font-bold rounded-full disabled:opacity-60"
              >
                <Mic className="w-4 h-4" aria-hidden="true" />
                {isListeningMic ? 'جارٍ الاستماع...' : 'تحدّث بالإنجليزية'}
              </button>
              <button
                type="button"
                disabled={Boolean(checkedResult)}
                onClick={() => {
                  setTextAnswer(exercise.targetText);
                  setSpeechNote('تم تأكيد التمرّن على النطق.');
                }}
                className="px-4 py-3 bg-white/85 dark:bg-[#121212] text-[#111] dark:text-white text-sm font-bold rounded-full"
              >
                تأكيد النطق بعد الاستماع
              </button>
            </div>
            {speechNote && <p className="text-xs text-[#666] dark:text-[#8a8a8f]">{speechNote}</p>}
            <input
              type="text"
              dir="ltr"
              aria-label="نص النطق الملتقط"
              disabled={Boolean(checkedResult)}
              value={textAnswer}
              onChange={(e) => setTextAnswer(e.target.value)}
              placeholder="Or type the spoken phrase..."
              className="font-en w-full px-4 py-2.5 text-sm bg-white/90 dark:bg-[#121212] text-[#111] dark:text-white rounded-xl"
            />
          </div>
        )}

        <div className="pt-3 border-t border-[#c9ccd2] dark:border-[#3a3a3c]">
          {!checkedResult ? (
            <div className="flex justify-end">
              {exercise.type !== 'match' && (
                <button
                  type="button"
                  disabled={!canCheck}
                  onClick={handleCheck}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#4f8cff] text-white text-sm font-extrabold rounded-[40px] disabled:opacity-35"
                >
                  تحقق من الإجابة
                </button>
              )}
            </div>
          ) : (
            <div
              className={`p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                checkedResult.isCorrect
                  ? 'bg-[#34c759]/15 text-[#111] dark:text-white'
                  : 'bg-[#ff453a]/15 text-[#111] dark:text-white'
              }`}
            >
              <div className="flex items-start gap-3">
                {checkedResult.isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-[#34c759] shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <XCircle className="w-5 h-5 text-[#ff453a] shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div className="space-y-0.5">
                  <p className="text-sm font-extrabold">
                    {checkedResult.isCorrect ? 'إجابة صحيحة!' : 'تحتاج لمراجعة'}
                  </p>
                  <p className="text-xs sm:text-sm text-[#666] dark:text-[#d1d1d6]">
                    {checkedResult.feedbackAr}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleContinue}
                className={`px-6 py-2.5 text-sm font-extrabold text-white rounded-full shrink-0 ${
                  checkedResult.isCorrect ? 'bg-[#34c759]' : 'bg-[#ff453a]'
                }`}
              >
                {currentIndex + 1 >= lesson.exercises.length ? 'إنهاء' : 'متابعة'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
