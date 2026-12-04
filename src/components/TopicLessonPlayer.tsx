import {
  CheckCircle2,
  Eye,
  EyeOff,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type {
  DailyGoalMinutes,
  Exercise,
  LearningTopic,
  LessonStage,
  SavedWordEntry,
  TopicSentence,
  TopicWord,
} from '../types';
import { evaluateExerciseAnswer, evaluateTypingPrefix } from '../utils/learningEngine';
import { buildTopicLessonPack, calculateStarsFromQuizScore } from '../utils/lessonBuilder';
import {
  playEnglishAudio,
  playFeedbackTone,
  prefetchEnglishAudio,
  stopAllAudio,
} from '../utils/speech';
import { StudioVoiceToggle } from './StudioVoiceToggle';

export interface TopicLessonOutcome {
  xpEarned: number;
  scorePercent: number;
  stars: number;
  mistakeWordIds: string[];
  masteredWordIds: string[];
}

interface TopicLessonPlayerProps {
  topic: LearningTopic;
  savedWords: SavedWordEntry[];
  initialStage?: LessonStage;
  initialStepIndex?: number;
  dailyMinutes?: DailyGoalMinutes;
  reviewWords?: TopicWord[];
  onToggleSaveWord: (entry: SavedWordEntry) => void;
  onWordMastered: (wordId: string, meta?: { level: LearningTopic['level']; topicId: string }) => void;
  onWordMistake: (wordId: string, meta?: { level: LearningTopic['level']; topicId: string }) => void;
  onSaveProgress?: (topic: LearningTopic, stage: LessonStage, stepIndex: number) => void;
  onCompleteTopic: (topic: LearningTopic, outcome: TopicLessonOutcome) => void;
  onExit: () => void;
}

type DrillSequenceItem =
  | { kind: 'exercise'; exercise: Exercise }
  | { kind: 'typing'; word: TopicWord; target: string; isSentence: boolean };

interface QuizSubmission {
  exercise: Exercise;
  userAnswer: string;
  isCorrect: boolean;
  feedbackAr: string;
}

const STAGE_ORDER: Array<{ id: Exclude<LessonStage, 'results'>; label: string }> = [
  { id: 'intro', label: '1. مقدمة' },
  { id: 'words', label: '2. المفردات' },
  { id: 'sentences', label: '3. الجمل والمشهد' },
  { id: 'drills', label: '4. التدريبات' },
  { id: 'quiz', label: '5. الاختبار' },
];

export function TopicLessonPlayer({
  topic,
  savedWords,
  initialStage = 'intro',
  initialStepIndex = 0,
  dailyMinutes,
  reviewWords,
  onToggleSaveWord,
  onWordMastered,
  onWordMistake,
  onSaveProgress,
  onCompleteTopic,
  onExit,
}: TopicLessonPlayerProps) {
  const initialReviewWordsRef = useRef(reviewWords);
  const pack = useMemo(
    () =>
      buildTopicLessonPack(topic, {
        dailyMinutes,
        reviewWords: initialReviewWordsRef.current,
      }),
    [topic, dailyMinutes],
  );

  const drillSequence = useMemo<DrillSequenceItem[]>(() => {
    const items: DrillSequenceItem[] = pack.drills.map((exercise) => ({
      kind: 'exercise',
      exercise,
    }));
    pack.typingTargets.forEach((t) =>
      items.push({ kind: 'typing', word: t.word, target: t.target, isSentence: t.isSentence }),
    );
    return items;
  }, [pack]);

  const [stage, setStage] = useState<LessonStage>(
    initialStage === 'results' ? 'intro' : initialStage,
  );
  const [wordIdx, setWordIdx] = useState(
    initialStage === 'words' ? Math.min(initialStepIndex, Math.max(0, pack.words.length - 1)) : 0,
  );
  const [drillIdx, setDrillIdx] = useState(
    initialStage === 'drills' ? Math.min(initialStepIndex, Math.max(0, drillSequence.length - 1)) : 0,
  );
  const [quizIdx, setQuizIdx] = useState(
    initialStage === 'quiz' ? Math.min(initialStepIndex, Math.max(0, pack.quiz.length - 1)) : 0,
  );

  // Stage 2: Flashcard UI state
  const [showEnExample, setShowEnExample] = useState(false);

  // Stage 3: Sentences + Video/Scene player state
  const [hideArabic, setHideArabic] = useState(false);
  const [hideEnglish, setHideEnglish] = useState(false);
  const [clipIdx, setClipIdx] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<0.75 | 1 | 1.25>(1);
  const [isPlayingScene, setIsPlayingScene] = useState(false);
  const [repeatingSentenceId, setRepeatingSentenceId] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const repeatTimerRef = useRef<number | null>(null);

  // Stage 4: Drills state (shared for exercise & typing)
  const [selectedOption, setSelectedOption] = useState('');
  const [textInput, setTextInput] = useState('');
  const [orderedTokens, setOrderedTokens] = useState<string[]>([]);
  const [selectedMatchEn, setSelectedMatchEn] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});
  const [drillChecked, setDrillChecked] = useState<{ isCorrect: boolean; feedbackAr: string } | null>(
    null,
  );

  // Letter-by-letter typing state
  const [typedValue, setTypedValue] = useState('');
  const [matchedPos, setMatchedPos] = useState(0);
  const [typingDone, setTypingDone] = useState(false);
  const [hideLetters, setHideLetters] = useState(false);
  const [shakeTrigger, setShakeTrigger] = useState(false);
  const typingInputRef = useRef<HTMLInputElement | null>(null);

  // Stage 5: Quiz state & Outcomes
  const [quizSelected, setQuizSelected] = useState('');
  const [quizSubmissions, setQuizSubmissions] = useState<QuizSubmission[]>([]);
  const [mistakeWordIds, setMistakeWordIds] = useState<string[]>([]);
  const [masteredWordIds, setMasteredWordIds] = useState<string[]>([]);

  const activeWord = pack.words[wordIdx];
  const activeClip = pack.videoClips[clipIdx] ?? pack.videoClips[0];
  const activeDrill = drillSequence[drillIdx];
  const activeQuiz = pack.quiz[quizIdx];

  const hasRecordingAudio = useMemo(
    () => pack.words.some((w) => Boolean(w.audioUrl)),
    [pack.words],
  );

  const isWordSaved = (w: TopicWord) => savedWords.some((s) => s.word === w.word);

  // Sync HTML5 video playback rate if video exists
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackSpeed;
    }
  }, [playbackSpeed, clipIdx]);

  // Persist stage & step index cleanly
  useEffect(() => {
    if (!onSaveProgress) return;
    const step =
      stage === 'words'
        ? wordIdx
        : stage === 'drills'
          ? drillIdx
          : stage === 'quiz'
            ? quizIdx
            : 0;
    onSaveProgress(topic, stage, step);
  }, [stage, wordIdx, drillIdx, quizIdx, topic, onSaveProgress]);

  // Cleanup audio & timers on unmount
  useEffect(() => {
    return () => {
      if (repeatTimerRef.current) window.clearTimeout(repeatTimerRef.current);
      stopAllAudio();
    };
  }, []);

  // Reset per-drill state whenever drillIdx or stage changes
  useEffect(() => {
    if (stage !== 'drills') return;
    const item = drillSequence[drillIdx];
    if (!item) return;
    setSelectedOption('');
    setTextInput('');
    setOrderedTokens([]);
    setSelectedMatchEn(null);
    setMatchedPairs({});
    setDrillChecked(null);
    setTypedValue('');
    setMatchedPos(0);
    setTypingDone(false);
    setShakeTrigger(false);

    if (item.kind === 'typing') {
      const t = window.setTimeout(() => {
        playEnglishAudio(item.target, {
          rate: 0.85,
          audioUrl: item.word.audioUrl,
        });
        typingInputRef.current?.focus();
      }, 180);
      return () => window.clearTimeout(t);
    }

    if (item.kind === 'exercise' && item.exercise.audioText) {
      const ex = item.exercise;
      const t = window.setTimeout(() => {
        playEnglishAudio(ex.audioText || ex.targetText, {
          rate: 0.85,
          audioUrl: ex.audioUrl,
        });
      }, 180);
      return () => window.clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, drillIdx]);

  // Auto pronounce card when entering/changing flashcard & prefetch next card
  useEffect(() => {
    if (stage !== 'words') return;
    const w = pack.words[wordIdx];
    if (!w) return;
    setShowEnExample(false);
    const nextWord = pack.words[wordIdx + 1];
    if (nextWord && !nextWord.audioUrl) {
      prefetchEnglishAudio(nextWord.word, { mode: 'word' });
    }
    const t = window.setTimeout(() => {
      void playEnglishAudio(w.word, { rate: 1, audioUrl: w.audioUrl, mode: 'word' });
    }, 180);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, wordIdx]);

  // Prefetch scene and sentences when entering Stage 3
  useEffect(() => {
    if (stage !== 'sentences') return;
    if (activeClip?.captionEn && !activeClip.videoUrl) {
      prefetchEnglishAudio(activeClip.captionEn, { mode: 'scene' });
    }
    pack.sentences.slice(0, 3).forEach((s) => {
      if (!s.audioUrl) {
        prefetchEnglishAudio(s.en, { mode: 'sentence' });
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, clipIdx]);

  // Auto pronounce listening quiz item
  useEffect(() => {
    if (stage !== 'quiz') return;
    const q = pack.quiz[quizIdx];
    if (!q) return;
    setQuizSelected('');
    if (q.type === 'listen' && q.audioText) {
      const t = window.setTimeout(() => {
        void playEnglishAudio(q.audioText!, { rate: 1, audioUrl: q.audioUrl });
      }, 180);
      return () => window.clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, quizIdx]);

  const progressPercent = useMemo(() => {
    switch (stage) {
      case 'intro':
        return 5;
      case 'words':
        return 10 + Math.round(((wordIdx + 1) / Math.max(1, pack.words.length)) * 20);
      case 'sentences':
        return 45;
      case 'drills':
        return 50 + Math.round(((drillIdx + 1) / Math.max(1, drillSequence.length)) * 30);
      case 'quiz':
        return 82 + Math.round(((quizIdx + 1) / Math.max(1, pack.quiz.length)) * 15);
      case 'results':
        return 100;
    }
  }, [stage, wordIdx, drillIdx, quizIdx, pack.words.length, drillSequence.length, pack.quiz.length]);

  const recordMastery = (wordId: string) => {
    setMasteredWordIds((prev) => (prev.includes(wordId) ? prev : [...prev, wordId]));
    onWordMastered(wordId, { level: topic.level, topicId: topic.id });
  };

  const recordMistake = (wordId: string) => {
    setMistakeWordIds((prev) => (prev.includes(wordId) ? prev : [...prev, wordId]));
    onWordMistake(wordId, { level: topic.level, topicId: topic.id });
  };

  const handleTogglePlayScene = () => {
    if (!activeClip) return;
    if (isPlayingScene) {
      stopAllAudio();
      videoRef.current?.pause();
      setIsPlayingScene(false);
      return;
    }
    setIsPlayingScene(true);
    if (videoRef.current && activeClip.videoUrl) {
      videoRef.current.playbackRate = playbackSpeed;
      videoRef.current.play().catch(() => {});
    } else {
      playEnglishAudio(activeClip.captionEn, {
        rate: playbackSpeed,
        mode: playbackSpeed < 0.8 ? 'slow' : 'scene',
      }).finally(() => {
        setIsPlayingScene(false);
      });
    }
  };

  const handleRepeatSentence = (sentence: TopicSentence) => {
    if (repeatTimerRef.current) {
      window.clearTimeout(repeatTimerRef.current);
      repeatTimerRef.current = null;
    }
    if (repeatingSentenceId === sentence.id) {
      stopAllAudio();
      setRepeatingSentenceId(null);
      return;
    }
    setRepeatingSentenceId(sentence.id);
    playEnglishAudio(sentence.en, { rate: playbackSpeed, audioUrl: sentence.audioUrl });
    repeatTimerRef.current = window.setTimeout(() => {
      playEnglishAudio(sentence.en, { rate: playbackSpeed, audioUrl: sentence.audioUrl });
      setRepeatingSentenceId(null);
    }, 2400);
  };

  const handleCheckExerciseDrill = () => {
    if (!activeDrill || activeDrill.kind !== 'exercise' || drillChecked) return;
    const ex = activeDrill.exercise;
    const input =
      ex.type === 'mcq' || ex.type === 'listen'
        ? selectedOption
        : ex.type === 'order'
          ? orderedTokens
          : ex.type === 'match'
            ? matchedPairs
            : textInput;
    const result = evaluateExerciseAnswer(ex, input);
    setDrillChecked(result);
    playFeedbackTone(result.isCorrect ? 'success' : 'error');
    if (result.isCorrect) {
      recordMastery(ex.wordId);
    } else {
      recordMistake(ex.wordId);
    }
  };

  const handleMatchRightClick = (arOption: string, pairs: NonNullable<Exercise['pairs']>) => {
    if (!selectedMatchEn || drillChecked) return;
    const matchingPair = pairs.find((p) => p.en === selectedMatchEn);
    if (matchingPair && matchingPair.ar === arOption) {
      const next = { ...matchedPairs, [selectedMatchEn]: arOption };
      setMatchedPairs(next);
      setSelectedMatchEn(null);
      playFeedbackTone('success');
      if (Object.keys(next).length === pairs.length) {
        const res = evaluateExerciseAnswer(
          (activeDrill as Extract<DrillSequenceItem, { kind: 'exercise' }>).exercise,
          next,
        );
        setDrillChecked(res);
        recordMastery(
          (activeDrill as Extract<DrillSequenceItem, { kind: 'exercise' }>).exercise.wordId,
        );
      }
    } else {
      playFeedbackTone('error');
      setSelectedMatchEn(null);
    }
  };

  const handleTypingChange = (raw: string) => {
    if (!activeDrill || activeDrill.kind !== 'typing' || typingDone) return;
    const res = evaluateTypingPrefix(activeDrill.target, raw);
    if (res.valid) {
      setTypedValue(raw);
      setMatchedPos(res.matchedLength);
      if (res.completed) {
        setTypingDone(true);
        playFeedbackTone('success');
        playEnglishAudio(activeDrill.target, {
          rate: 0.85,
          audioUrl: activeDrill.word.audioUrl,
        });
        recordMastery(activeDrill.word.id);
      }
    } else {
      const validPrefix = activeDrill.target.slice(0, matchedPos);
      if (typingInputRef.current) {
        typingInputRef.current.value = validPrefix;
      }
      setTypedValue(validPrefix);
      playFeedbackTone('error');
      setShakeTrigger(false);
      window.requestAnimationFrame(() => setShakeTrigger(true));
    }
  };

  const handleNextDrill = () => {
    if (drillIdx + 1 < drillSequence.length) {
      setDrillIdx((i) => i + 1);
    } else {
      setQuizIdx(0);
      setQuizSubmissions([]);
      setStage('quiz');
    }
  };

  const handleSubmitQuizQuestion = () => {
    if (!activeQuiz || !quizSelected) return;
    const res = evaluateExerciseAnswer(activeQuiz, quizSelected);
    playFeedbackTone(res.isCorrect ? 'success' : 'error');
    if (res.isCorrect) {
      recordMastery(activeQuiz.wordId);
    } else {
      recordMistake(activeQuiz.wordId);
    }
    const nextSubmissions: QuizSubmission[] = [
      ...quizSubmissions,
      {
        exercise: activeQuiz,
        userAnswer: quizSelected,
        isCorrect: res.isCorrect,
        feedbackAr: res.feedbackAr,
      },
    ];
    setQuizSubmissions(nextSubmissions);

    if (quizIdx + 1 < pack.quiz.length) {
      setQuizIdx((i) => i + 1);
    } else {
      playFeedbackTone('complete');
      setStage('results');
    }
  };

  const renderWordSlots = (target: string, isSentence: boolean) => {
    const words = target.split(' ');
    let charCounter = 0;
    return (
      <div
        dir="ltr"
        className={`text-center font-en font-extrabold leading-[1.5] select-none ${
          isSentence ? 'text-xl sm:text-[28px] mt-8' : 'text-3xl sm:text-[42px] mt-4'
        } ${shakeTrigger ? 'animate-shake' : ''}`}
      >
        {words.map((wordToken, wIdx) => (
          <span key={`${wordToken}-${wIdx}`} className="inline-block mx-1.5 whitespace-nowrap">
            {[...wordToken].map((ch, cIdx) => {
              const idx = charCounter++;
              const isTyped = idx < matchedPos;
              const isCurrent = idx === matchedPos && !typingDone;
              return (
                <span
                  key={`${idx}-${cIdx}`}
                  className={`inline-block min-w-[0.55em] border-b-4 mx-[2px] rounded-[2px] transition-colors ${
                    typingDone
                      ? 'text-[#34c759] border-[#34c759]'
                      : isTyped
                        ? 'text-[#111] dark:text-white border-[#c9ccd2] dark:border-[#3a3a3c]'
                        : isCurrent
                          ? hideLetters
                            ? 'text-transparent border-[#4f8cff]'
                            : 'text-[#999] dark:text-[#555] border-[#4f8cff]'
                          : hideLetters
                            ? 'text-transparent border-[#c9ccd2] dark:border-[#3a3a3c]'
                            : 'text-[#b5b8bf] dark:text-[#444] border-[#c9ccd2] dark:border-[#3a3a3c]'
                  }`}
                >
                  {ch}
                </span>
              );
            })}
            {(() => {
              if (wIdx < words.length - 1) charCounter++;
              return null;
            })()}
          </span>
        ))}
      </div>
    );
  };

  // ==================== STAGE 5 RESULTS ====================
  if (stage === 'results') {
    const correctCount = quizSubmissions.filter((s) => s.isCorrect).length;
    const totalCount = Math.max(1, quizSubmissions.length);
    const scorePercent = Math.round((correctCount / totalCount) * 100);
    const stars = calculateStarsFromQuizScore(scorePercent);
    const xpEarned = pack.words.length * 2 + Math.round(scorePercent / 10);

    return (
      <div className="max-w-[560px] mx-auto py-4 space-y-6">
        <div className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[28px] p-6 sm:p-8 text-center space-y-4">
          <div className="text-6xl leading-none" aria-hidden="true">
            {stars === 3 ? '🏆' : stars === 2 ? '🎉' : '👏'}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111] dark:text-white">
            {scorePercent >= 85 ? 'إتقان رائع!' : scorePercent >= 60 ? 'أحسنت!' : 'بداية موفّقة!'}
          </h2>
          <div
            className="text-4xl tracking-wider flex items-center justify-center gap-1"
            aria-label={`${stars} من 3 نجوم`}
          >
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={n <= stars ? 'text-[#ffc400]' : 'text-[#c9ccd2] dark:text-[#3a3a3c]'}
              >
                ★
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-bold tabular-nums">
            <span className="px-4 py-1.5 rounded-full bg-white/80 dark:bg-[#121212] text-[#111] dark:text-white">
              النتيجة: {scorePercent}% ({correctCount}/{totalCount})
            </span>
            <span
              dir="ltr"
              className="px-4 py-1.5 rounded-full bg-[#4f8cff]/15 text-[#2b8be0] dark:text-[#4f8cff]"
            >
              +{xpEarned} XP
            </span>
          </div>
          <p className="text-xs text-[#666] dark:text-[#8a8a8f]">
            درس #{topic.orderNo} ({topic.level}): <span className="font-en font-bold">{topic.title}</span> — {topic.titleAr}
          </p>
        </div>

        {/* Question Breakdown */}
        <div className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[24px] p-5 space-y-3">
          <h3 className="text-sm font-bold text-[#111] dark:text-white">
            تفاصيل الإجابات والشرح
          </h3>
          <div className="space-y-2.5">
            {quizSubmissions.map((sub, i) => (
              <div
                key={sub.exercise.id}
                className="bg-white/85 dark:bg-[#121212] rounded-2xl p-3.5 space-y-1.5 text-xs sm:text-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-bold text-[#111] dark:text-white">
                    {i + 1}. {sub.exercise.promptAr}
                  </span>
                  {sub.isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-[#34c759] shrink-0" aria-label="صحيح" />
                  ) : (
                    <XCircle className="w-4 h-4 text-[#ff453a] shrink-0" aria-label="خطأ" />
                  )}
                </div>
                <p className="text-xs text-[#666] dark:text-[#8a8a8f]">
                  إجابتك: <strong className="text-[#111] dark:text-white">{sub.userAnswer}</strong>
                  {!sub.isCorrect && (
                    <>
                      {' · '}الصحيح:{' '}
                      <strong className="text-[#34c759]">{sub.exercise.targetText}</strong>
                    </>
                  )}
                </p>
                <p className="text-xs text-[#4f8cff]">{sub.exercise.explanationAr}</p>
              </div>
            ))}
          </div>
          {mistakeWordIds.length > 0 && (
            <p className="text-xs font-bold text-[#d97706] dark:text-[#ffc400] pt-1">
              تمت جدولة {mistakeWordIds.length} كلمة في المراجعة المتباعدة (SM-2) لتركيز التدريب عليها.
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setQuizIdx(0);
              setQuizSubmissions([]);
              setStage('quiz');
            }}
            className="px-5 py-4 rounded-[30px] bg-[#e6e8ec] dark:bg-[#232323] text-[#111] dark:text-white font-bold text-sm hover:opacity-90 inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            إعادة الاختبار
          </button>
          <button
            type="button"
            onClick={() =>
              onCompleteTopic(topic, {
                xpEarned,
                scorePercent,
                stars,
                mistakeWordIds,
                masteredWordIds,
              })
            }
            className="flex-1 py-4 rounded-[30px] bg-[#4f8cff] text-white font-extrabold text-lg hover:opacity-95 transition-opacity"
          >
            حفظ والمتابعة
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[580px] mx-auto flex flex-col min-h-[80vh] justify-between gap-4">
      {/* Top Bar + 5-Stage Indicator */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-3 py-1">
          <button
            type="button"
            onClick={() => {
              stopAllAudio();
              onExit();
            }}
            aria-label="إغلاق الدرس والعودة للمسار"
            className="w-10 h-10 rounded-full grid place-items-center text-2xl text-[#111] dark:text-white hover:bg-[#e6e8ec] dark:hover:bg-[#232323] transition-colors shrink-0"
          >
            ‹
          </button>

          <div className="flex-1 h-3 bg-[#e6e8ec] dark:bg-[#232323] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#4f8cff] rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <StudioVoiceToggle />
            <span className="inline-flex items-center gap-1.5 text-sm font-bold tabular-nums text-[#111] dark:text-white shrink-0">
              <span aria-hidden="true">📚</span>
              <span>{savedWords.length}</span>
            </span>
          </div>
        </div>

        {/* Interactive Stage Stepper */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 pb-1">
          {STAGE_ORDER.map((s) => {
            const active = stage === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStage(s.id)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#2b8be0] text-white'
                    : 'bg-[#e6e8ec] dark:bg-[#232323] text-[#666] dark:text-[#8a8a8f] hover:text-[#111] dark:hover:text-white'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================== STAGE 1: INTRO ==================== */}
      {stage === 'intro' && (
        <div className="flex-1 flex flex-col justify-center">
          <section className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[28px] p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <span className="px-3 py-1 rounded-full bg-[#2b8be0]/15 text-[#2b8be0] dark:text-[#4f8cff] text-xs font-extrabold tabular-nums">
                {topic.level} · درس #{topic.orderNo}
              </span>
              <span className="text-xs font-bold text-[#666] dark:text-[#8a8a8f]">
                {topic.unitGroupAr}
              </span>
            </div>

            <div className="text-center space-y-2 py-2">
              <div className="text-7xl leading-none mb-2" aria-hidden="true">
                {topic.emoji}
              </div>
              <h1 className="font-en text-2xl sm:text-3xl font-extrabold text-[#111] dark:text-white">
                {topic.title}
              </h1>
              <p className="text-xl font-bold text-[#4f8cff]">{topic.titleAr}</p>
              <p className="text-sm text-[#666] dark:text-[#8a8a8f] leading-relaxed max-w-md mx-auto pt-1">
                {topic.descriptionAr}
              </p>
            </div>

            <div className="bg-white/80 dark:bg-[#121212] rounded-2xl p-4 space-y-2 text-xs sm:text-sm">
              <div className="flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-[#4f8cff] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-bold text-[#111] dark:text-white">هدف الدرس: </span>
                  <span className="text-[#666] dark:text-[#8a8a8f]">{topic.objectiveAr}</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-bold text-[#666] dark:text-[#8a8a8f] tabular-nums">
                <span>⏱️ {dailyMinutes ?? topic.estimatedMinutes} دقائق</span>
                <span>·</span>
                <span>📘 {pack.words.length} مفردات أساسية</span>
                <span>·</span>
                <span>🔊 {hasRecordingAudio ? 'تسجيل صوتي' : 'صوت استوديو بشري'}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setWordIdx(0);
                setStage('words');
              }}
              className="w-full py-4 rounded-[30px] bg-[#4f8cff] text-white font-extrabold text-lg hover:opacity-95 transition-opacity"
            >
              ابدأ الدرس الآن
            </button>
          </section>
        </div>
      )}

      {/* ==================== STAGE 2: WORDS FLASHCARDS ==================== */}
      {stage === 'words' && activeWord && (
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex-1 flex flex-col items-center justify-center relative py-6 px-4 text-center">
            <div className="absolute top-2 end-2 flex flex-col gap-3 items-center text-2xl">
              <button
                type="button"
                onClick={() =>
                  playEnglishAudio(activeWord.word, { rate: 0.85, audioUrl: activeWord.audioUrl })
                }
                aria-label={`استمع لنطق ${activeWord.word}`}
                className="w-11 h-11 rounded-full grid place-items-center text-[#4f8cff] hover:bg-[#e6e8ec] dark:hover:bg-[#232323]"
              >
                🔊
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
                aria-label={`استمع ببطء لنطق ${activeWord.word}`}
                className="w-11 h-11 rounded-full grid place-items-center text-[#4f8cff] hover:bg-[#e6e8ec] dark:hover:bg-[#232323]"
              >
                🐢
              </button>
              <button
                type="button"
                onClick={() =>
                  onToggleSaveWord({
                    word: activeWord.word,
                    translationAr: activeWord.translationAr,
                    emoji: activeWord.emoji,
                    level: topic.level,
                    topicId: topic.id,
                  })
                }
                aria-label={
                  isWordSaved(activeWord)
                    ? `إزالة ${activeWord.word} من المحفوظات`
                    : `حفظ ${activeWord.word}`
                }
                className="w-11 h-11 rounded-full grid place-items-center hover:bg-[#e6e8ec] dark:hover:bg-[#232323]"
              >
                {isWordSaved(activeWord) ? '🔖' : '🏷️'}
              </button>
            </div>

            <div className="text-[96px] sm:text-[116px] leading-none mb-3" aria-hidden="true">
              {activeWord.emoji}
            </div>
            <h2 className="font-en text-3xl sm:text-[42px] font-extrabold text-[#111] dark:text-white">
              {activeWord.word}
            </h2>
            {activeWord.phonetic && (
              <p dir="ltr" className="font-mono-tabular text-xs text-[#666] dark:text-[#8a8a8f] mt-1">
                {activeWord.phonetic}
              </p>
            )}
            <p className="text-2xl sm:text-3xl font-extrabold text-[#4f8cff] mt-2">
              {activeWord.translationAr}
            </p>

            <div className="flex items-center justify-center gap-3 mt-4 text-[#666] dark:text-[#8a8a8f] text-sm sm:text-base max-w-md">
              <button
                type="button"
                onClick={() => setShowEnExample((s) => !s)}
                className="border-2 border-[#c9ccd2] dark:border-[#3a3a3c] rounded-[20px] px-3 py-1 text-xs font-extrabold hover:border-[#4f8cff] shrink-0"
              >
                {showEnExample ? 'AR' : 'EN'}
              </button>
              <span dir={showEnExample ? 'ltr' : 'rtl'}>
                {showEnExample ? activeWord.exampleEn : activeWord.definitionAr}
              </span>
            </div>

            <p dir="ltr" className="text-xs text-[#666] dark:text-[#8a8a8f] mt-6 tabular-nums">
              {wordIdx + 1} / {pack.words.length}
            </p>
          </div>

          <div dir="ltr" className="flex items-center gap-3 py-2">
            {wordIdx > 0 && (
              <button
                type="button"
                onClick={() => setWordIdx((i) => Math.max(0, i - 1))}
                aria-label="البطاقة السابقة"
                className="w-14 h-14 rounded-full bg-[#e6e8ec] dark:bg-[#232323] text-[#111] dark:text-white text-2xl grid place-items-center shrink-0"
              >
                ‹
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (wordIdx + 1 < pack.words.length) {
                  setWordIdx((i) => i + 1);
                } else {
                  setStage('sentences');
                }
              }}
              className="flex-1 py-4 rounded-[30px] bg-[#4f8cff] text-white font-extrabold text-lg hover:opacity-95"
            >
              {wordIdx + 1 < pack.words.length ? 'الكلمة التالية' : 'الانتقال للجمل والمشهد'}
            </button>
          </div>
        </div>
      )}

      {/* ==================== STAGE 3: SENTENCES & VIDEO/SCENE PLAYER ==================== */}
      {stage === 'sentences' && (
        <div className="flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            {/* Contextual Video / Storyboard Scene Card */}
            {activeClip && (
              <section className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[24px] p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#2b8be0] dark:text-[#4f8cff]">
                    🎬 {activeClip.titleAr}
                  </span>
                  <div className="flex items-center gap-1" dir="ltr">
                    {([0.75, 1, 1.25] as const).map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => setPlaybackSpeed(spd)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${
                          playbackSpeed === spd
                            ? 'bg-[#2b8be0] text-white'
                            : 'bg-white/75 dark:bg-[#121212] text-[#666] dark:text-[#8a8a8f]'
                        }`}
                      >
                        {spd}x
                      </button>
                    ))}
                  </div>
                </div>

                {activeClip.videoUrl ? (
                  <video
                    ref={videoRef}
                    src={activeClip.videoUrl}
                    controls
                    playsInline
                    onEnded={() => setIsPlayingScene(false)}
                    className="w-full rounded-2xl bg-black max-h-48 object-cover"
                  />
                ) : (
                  <div className="bg-gradient-to-br from-[#1d3447] to-[#132230] text-white rounded-2xl p-4 sm:p-5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-[#9ecbff]">
                      <span>مشهد سياقي تفاعلي ({clipIdx + 1}/{pack.videoClips.length})</span>
                      <span dir="ltr">{activeClip.durationSec}s</span>
                    </div>
                    {!hideEnglish && (
                      <p dir="ltr" className="font-en text-base sm:text-lg font-bold leading-relaxed">
                        {activeClip.captionEn}
                      </p>
                    )}
                    {!hideArabic && (
                      <p className="text-sm text-[#d6e9f8] leading-relaxed">{activeClip.captionAr}</p>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleTogglePlayScene}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#4f8cff] text-white text-xs font-bold hover:opacity-95"
                    >
                      {isPlayingScene ? (
                        <>
                          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                          إيقاف
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          تشغيل المشهد
                        </>
                      )}
                    </button>
                    {pack.videoClips.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setClipIdx((c) => (c + 1) % pack.videoClips.length)
                        }
                        className="px-3 py-2 rounded-full bg-white/80 dark:bg-[#121212] text-xs font-bold text-[#111] dark:text-white"
                      >
                        مشهد تالٍ
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setHideArabic((v) => !v)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/80 dark:bg-[#121212] text-[11px] font-bold text-[#111] dark:text-white"
                    >
                      {hideArabic ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      {hideArabic ? 'إظهار العربية' : 'إخفاء العربية'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setHideEnglish((v) => !v)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/80 dark:bg-[#121212] text-[11px] font-bold text-[#111] dark:text-white"
                    >
                      {hideEnglish ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      {hideEnglish ? 'إظهار الإنجليزية' : 'إخفاء الإنجليزية'}
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* Sentence Audio Drills */}
            <div className="space-y-2.5">
              <h2 className="text-sm font-bold text-[#111] dark:text-white">
                الجمل التطبيقية ({pack.sentences.length})
              </h2>
              {pack.sentences.map((s) => (
                <div
                  key={s.id}
                  className="bg-[#e6e8ec] dark:bg-[#232323] rounded-2xl p-4 space-y-2"
                >
                  {!hideEnglish && (
                    <p dir="ltr" className="font-en text-sm sm:text-base font-bold text-[#111] dark:text-white">
                      {s.en}
                    </p>
                  )}
                  {!hideArabic && (
                    <p className="text-xs sm:text-sm text-[#4f8cff] font-semibold">{s.ar}</p>
                  )}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        playEnglishAudio(s.en, { rate: playbackSpeed, audioUrl: s.audioUrl })
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/85 dark:bg-[#121212] text-xs font-bold text-[#2b8be0] dark:text-[#4f8cff]"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      استمع
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        playEnglishAudio(s.en, {
                          rate: 0.6,
                          slowAudioUrl: s.slowAudioUrl,
                          audioUrl: s.audioUrl,
                        })
                      }
                      className="px-3 py-1.5 rounded-full bg-white/85 dark:bg-[#121212] text-xs font-bold text-[#666] dark:text-[#8a8a8f]"
                    >
                      🐢 بطيء
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRepeatSentence(s)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold ${
                        repeatingSentenceId === s.id
                          ? 'bg-[#2b8be0] text-white'
                          : 'bg-white/85 dark:bg-[#121212] text-[#666] dark:text-[#8a8a8f]'
                      }`}
                    >
                      <Repeat className="w-3.5 h-3.5" aria-hidden="true" />
                      تكرار
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setDrillIdx(0);
              setStage('drills');
            }}
            className="w-full py-4 rounded-[30px] bg-[#4f8cff] text-white font-extrabold text-lg hover:opacity-95"
          >
            ابدأ التدريبات التفاعلية ({drillSequence.length})
          </button>
        </div>
      )}

      {/* ==================== STAGE 4: VARIED DRILLS + TYPING ==================== */}
      {stage === 'drills' && activeDrill && (
        <div className="flex-1 flex flex-col justify-between gap-4">
          {activeDrill.kind === 'typing' ? (
            <div
              onClick={() => typingInputRef.current?.focus()}
              className="flex-1 flex flex-col items-center justify-center relative py-4 px-3 text-center cursor-text"
            >
              <div className="absolute top-2 start-2 flex flex-col gap-2.5 text-2xl">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    playEnglishAudio(activeDrill.target, {
                      rate: 0.85,
                      audioUrl: activeDrill.word.audioUrl,
                    });
                  }}
                  aria-label="استمع بسرعة عادية"
                  className="w-11 h-11 rounded-full grid place-items-center text-[#4f8cff] hover:bg-[#e6e8ec] dark:hover:bg-[#232323]"
                >
                  🔊
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    playEnglishAudio(activeDrill.target, {
                      rate: 0.55,
                      slowAudioUrl: activeDrill.word.slowAudioUrl,
                      audioUrl: activeDrill.word.audioUrl,
                    });
                  }}
                  aria-label="استمع ببطء"
                  className="w-11 h-11 rounded-full grid place-items-center text-[#4f8cff] hover:bg-[#e6e8ec] dark:hover:bg-[#232323]"
                >
                  🐢
                </button>
              </div>

              <div className="absolute top-2 end-2 flex flex-col gap-2.5 text-2xl">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setHideLetters((h) => !h);
                    typingInputRef.current?.focus();
                  }}
                  aria-label={hideLetters ? 'إظهار الحروف' : 'إخفاء الحروف'}
                  className="w-11 h-11 rounded-full grid place-items-center hover:bg-[#e6e8ec] dark:hover:bg-[#232323]"
                >
                  {hideLetters ? '🙈' : '👁️'}
                </button>
                {!activeDrill.isSentence && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSaveWord({
                        word: activeDrill.word.word,
                        translationAr: activeDrill.word.translationAr,
                        emoji: activeDrill.word.emoji,
                        level: topic.level,
                        topicId: topic.id,
                      });
                    }}
                    aria-label="حفظ الكلمة"
                    className="w-11 h-11 rounded-full grid place-items-center hover:bg-[#e6e8ec] dark:hover:bg-[#232323]"
                  >
                    {isWordSaved(activeDrill.word) ? '🔖' : '🏷️'}
                  </button>
                )}
              </div>

              {!activeDrill.isSentence && (
                <div className="text-[84px] leading-none mb-2" aria-hidden="true">
                  {activeDrill.word.emoji}
                </div>
              )}

              <p className="text-xs font-bold text-[#666] dark:text-[#8a8a8f]">
                تدريب الإملاء ({drillIdx + 1}/{drillSequence.length})
              </p>

              {renderWordSlots(activeDrill.target, activeDrill.isSentence)}

              <p className="mt-3 text-xl sm:text-2xl font-extrabold text-[#4f8cff]">
                {activeDrill.isSentence
                  ? activeDrill.word.exampleAr
                  : activeDrill.word.translationAr}
              </p>

              <div className="mt-5 w-full max-w-[260px]">
                <input
                  ref={typingInputRef}
                  id="typing-drill-input"
                  type="text"
                  dir="ltr"
                  aria-label="اكتب الكلمة أو الجملة بالإنجليزية"
                  autoCapitalize="off"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  value={typedValue}
                  onChange={(e) => handleTypingChange(e.target.value)}
                  placeholder="اكتب الحروف هنا..."
                  className="font-en w-full text-center px-4 py-2.5 text-sm rounded-full border border-[#c9ccd2] dark:border-[#3a3a3c] bg-[#e6e8ec]/70 dark:bg-[#232323]/70 text-[#111] dark:text-white placeholder:text-[#8a8a8f] focus:outline-none focus:border-[#4f8cff]"
                />
              </div>
            </div>
          ) : (
            <section className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[26px] p-5 sm:p-7 space-y-5 my-auto">
              <div className="flex items-center justify-between text-xs font-bold text-[#666] dark:text-[#8a8a8f]">
                <span>
                  تدريب تفاعلي ({drillIdx + 1} / {drillSequence.length})
                </span>
                <span>{topic.level}</span>
              </div>

              <div className="space-y-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-[#111] dark:text-white leading-snug">
                  {activeDrill.exercise.promptAr}
                </h2>
                {activeDrill.exercise.promptEn && (
                  <p dir="ltr" className="font-en text-xl font-extrabold text-[#4f8cff]">
                    {activeDrill.exercise.promptEn}
                  </p>
                )}
                {activeDrill.exercise.audioText && (
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        playEnglishAudio(activeDrill.exercise.audioText!, {
                          rate: 0.85,
                          audioUrl: activeDrill.exercise.audioUrl,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/85 dark:bg-[#121212] text-xs font-bold text-[#2b8be0] dark:text-[#4f8cff]"
                    >
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                      استمع
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        playEnglishAudio(activeDrill.exercise.audioText!, {
                          rate: 0.55,
                          audioUrl: activeDrill.exercise.audioUrl,
                        })
                      }
                      className="px-3 py-2 rounded-full bg-white/85 dark:bg-[#121212] text-xs font-bold text-[#666] dark:text-[#8a8a8f]"
                    >
                      🐢 بطيء
                    </button>
                  </div>
                )}
              </div>

              {/* MCQ / Listen */}
              {(activeDrill.exercise.type === 'mcq' || activeDrill.exercise.type === 'listen') &&
                activeDrill.exercise.options && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeDrill.exercise.options.map((opt) => {
                      const active = selectedOption === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={Boolean(drillChecked)}
                          onClick={() => setSelectedOption(opt)}
                          className={`p-3.5 rounded-2xl text-sm font-bold text-start transition-colors border-2 ${
                            active
                              ? 'border-[#4f8cff] bg-[#4f8cff]/15 text-[#111] dark:text-white'
                              : 'border-transparent bg-white/85 dark:bg-[#121212] text-[#111] dark:text-white hover:border-[#c9ccd2] dark:hover:border-[#3a3a3c]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                )}

              {/* Order Tiles */}
              {activeDrill.exercise.type === 'order' && activeDrill.exercise.wordTiles && (
                <div className="space-y-4">
                  <div
                    dir="ltr"
                    className="min-h-[56px] p-3 rounded-2xl bg-white/85 dark:bg-[#121212] flex flex-wrap gap-2 items-center"
                  >
                    {orderedTokens.length === 0 ? (
                      <span className="text-xs text-[#8a8a8f]">اضغط على الكلمات لترتيب الجملة...</span>
                    ) : (
                      orderedTokens.map((tok, i) => (
                        <button
                          key={`${tok}-${i}`}
                          type="button"
                          disabled={Boolean(drillChecked)}
                          onClick={() =>
                            setOrderedTokens((prev) => prev.filter((_, idx) => idx !== i))
                          }
                          className="font-en px-3 py-1.5 rounded-xl bg-[#4f8cff] text-white text-sm font-bold"
                        >
                          {tok}
                        </button>
                      ))
                    )}
                  </div>
                  <div dir="ltr" className="flex flex-wrap gap-2">
                    {activeDrill.exercise.wordTiles.map((tile, i) => {
                      const usedCount = orderedTokens.filter((t) => t === tile).length;
                      const totalAvailable = activeDrill.exercise.wordTiles!.filter(
                        (t) => t === tile,
                      ).length;
                      const disabled = Boolean(drillChecked) || usedCount >= totalAvailable;
                      return (
                        <button
                          key={`${tile}-${i}`}
                          type="button"
                          disabled={disabled}
                          onClick={() => setOrderedTokens((prev) => [...prev, tile])}
                          className="font-en px-3.5 py-2 rounded-xl bg-white/85 dark:bg-[#121212] text-[#111] dark:text-white text-sm font-bold disabled:opacity-35"
                        >
                          {tile}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Match Pairs */}
              {activeDrill.exercise.type === 'match' && activeDrill.exercise.pairs && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2" dir="ltr">
                    {activeDrill.exercise.pairs.map((p) => {
                      const done = Boolean(matchedPairs[p.en]);
                      const active = selectedMatchEn === p.en;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          disabled={done || Boolean(drillChecked)}
                          onClick={() => setSelectedMatchEn(p.en)}
                          className={`w-full py-2.5 px-3 rounded-xl font-en text-sm font-bold border-2 transition-colors ${
                            done
                              ? 'bg-[#34c759]/15 border-[#34c759] text-[#34c759]'
                              : active
                                ? 'bg-[#4f8cff]/15 border-[#4f8cff] text-[#111] dark:text-white'
                                : 'bg-white/85 dark:bg-[#121212] border-transparent text-[#111] dark:text-white'
                          }`}
                        >
                          {p.en}
                        </button>
                      );
                    })}
                  </div>
                  <div className="space-y-2">
                    {[...activeDrill.exercise.pairs].reverse().map((p) => {
                      const done = Object.values(matchedPairs).includes(p.ar);
                      return (
                        <button
                          key={p.id}
                          type="button"
                          disabled={done || !selectedMatchEn || Boolean(drillChecked)}
                          onClick={() =>
                            handleMatchRightClick(p.ar, activeDrill.exercise.pairs!)
                          }
                          className={`w-full py-2.5 px-3 rounded-xl text-sm font-bold border-2 transition-colors ${
                            done
                              ? 'bg-[#34c759]/15 border-[#34c759] text-[#34c759]'
                              : 'bg-white/85 dark:bg-[#121212] border-transparent text-[#111] dark:text-white disabled:opacity-60'
                          }`}
                        >
                          {p.ar}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Translate Input */}
              {activeDrill.exercise.type === 'translate' && (
                <input
                  type="text"
                  dir="ltr"
                  value={textInput}
                  disabled={Boolean(drillChecked)}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="اكتب الكلمة بالإنجليزية..."
                  className="font-en w-full px-4 py-3 rounded-2xl bg-white/90 dark:bg-[#121212] text-[#111] dark:text-white text-base font-bold focus:outline-none focus:ring-2 focus:ring-[#4f8cff]"
                />
              )}

              {drillChecked && (
                <div
                  className={`p-3.5 rounded-2xl text-xs sm:text-sm font-bold ${
                    drillChecked.isCorrect
                      ? 'bg-[#34c759]/15 text-[#1f8a3d] dark:text-[#34c759]'
                      : 'bg-[#ff453a]/15 text-[#d72b20] dark:text-[#ff453a]'
                  }`}
                >
                  {drillChecked.feedbackAr}
                </div>
              )}
            </section>
          )}

          {/* Drills Footer */}
          <div dir="ltr" className="flex items-center gap-3 py-2">
            {drillIdx > 0 && (
              <button
                type="button"
                onClick={() => setDrillIdx((i) => Math.max(0, i - 1))}
                aria-label="التدريب السابق"
                className="w-14 h-14 rounded-full bg-[#e6e8ec] dark:bg-[#232323] text-[#111] dark:text-white text-2xl grid place-items-center shrink-0"
              >
                ‹
              </button>
            )}
            {activeDrill.kind === 'typing' ? (
              <button
                type="button"
                disabled={!typingDone}
                onClick={handleNextDrill}
                className="flex-1 py-4 rounded-[30px] bg-[#4f8cff] text-white font-extrabold text-lg disabled:opacity-35 hover:opacity-95"
              >
                {drillIdx + 1 < drillSequence.length ? 'التالي' : 'بدء اختبار نهاية الدرس'}
              </button>
            ) : !drillChecked ? (
              activeDrill.exercise.type !== 'match' ? (
                <button
                  type="button"
                  disabled={
                    (activeDrill.exercise.type === 'mcq' || activeDrill.exercise.type === 'listen')
                      ? !selectedOption
                      : activeDrill.exercise.type === 'order'
                        ? orderedTokens.length === 0
                        : !textInput.trim()
                  }
                  onClick={handleCheckExerciseDrill}
                  className="flex-1 py-4 rounded-[30px] bg-[#2b8be0] text-white font-extrabold text-lg disabled:opacity-35 hover:opacity-95"
                >
                  تحقّق
                </button>
              ) : (
                <div className="flex-1 text-center text-xs font-bold text-[#666] dark:text-[#8a8a8f]">
                  اختر الكلمة الإنجليزية ثم معناها العربي لمطابقة كل الأزواج
                </div>
              )
            ) : (
              <button
                type="button"
                onClick={handleNextDrill}
                className="flex-1 py-4 rounded-[30px] bg-[#4f8cff] text-white font-extrabold text-lg hover:opacity-95"
              >
                {drillIdx + 1 < drillSequence.length ? 'التالي' : 'بدء اختبار نهاية الدرس'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* ==================== STAGE 5: GRADED QUIZ ==================== */}
      {stage === 'quiz' && activeQuiz && (
        <div className="flex-1 flex flex-col justify-between gap-4">
          <section className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[28px] p-5 sm:p-7 space-y-5 my-auto">
            <div className="flex items-center justify-between text-xs font-extrabold text-[#2b8be0] dark:text-[#4f8cff]">
              <span>اختبار التقييم النهائي</span>
              <span className="tabular-nums">
                {quizIdx + 1} / {pack.quiz.length}
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#111] dark:text-white leading-snug">
                {activeQuiz.promptAr}
              </h2>
              {activeQuiz.promptEn && (
                <p dir="ltr" className="font-en text-2xl font-extrabold text-[#4f8cff]">
                  {activeQuiz.promptEn}
                </p>
              )}
              {activeQuiz.audioText && (
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      playEnglishAudio(activeQuiz.audioText!, {
                        rate: 0.85,
                        audioUrl: activeQuiz.audioUrl,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/85 dark:bg-[#121212] text-xs font-bold text-[#2b8be0] dark:text-[#4f8cff]"
                  >
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                    استمع للسؤال
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      playEnglishAudio(activeQuiz.audioText!, {
                        rate: 0.55,
                        audioUrl: activeQuiz.audioUrl,
                      })
                    }
                    className="px-3 py-2 rounded-full bg-white/85 dark:bg-[#121212] text-xs font-bold text-[#666] dark:text-[#8a8a8f]"
                  >
                    🐢 بطيء
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(activeQuiz.options ?? []).map((opt) => {
                const active = quizSelected === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setQuizSelected(opt)}
                    className={`p-3.5 rounded-2xl text-sm font-bold text-start border-2 transition-colors ${
                      active
                        ? 'border-[#4f8cff] bg-[#4f8cff]/15 text-[#111] dark:text-white'
                        : 'border-transparent bg-white/85 dark:bg-[#121212] text-[#111] dark:text-white hover:border-[#c9ccd2] dark:hover:border-[#3a3a3c]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </section>

          <button
            type="button"
            disabled={!quizSelected}
            onClick={handleSubmitQuizQuestion}
            className="w-full py-4 rounded-[30px] bg-[#4f8cff] text-white font-extrabold text-lg disabled:opacity-35 hover:opacity-95"
          >
            {quizIdx + 1 < pack.quiz.length ? 'تأكيد والانتقال للسؤال التالي' : 'إنهاء الاختبار وعرض النتيجة'}
          </button>
        </div>
      )}
    </div>
  );
}
