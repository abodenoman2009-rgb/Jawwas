import type {
  CEFRLevel,
  DailyGoalMinutes,
  Exercise,
  LearningTopic,
  MatchPair,
  TopicSentence,
  TopicVideoClip,
  TopicWord,
} from '../types';

export interface TopicLessonPack {
  topic: LearningTopic;
  words: TopicWord[];
  sentences: TopicSentence[];
  videoClips: TopicVideoClip[];
  drills: Exercise[];
  typingTargets: Array<{ word: TopicWord; target: string; isSentence: boolean }>;
  quiz: Exercise[];
}

function deterministicShift<T>(arr: T[], seed: number): T[] {
  if (arr.length <= 1) return [...arr];
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = (seed * (i + 3) + i * 7) % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function hashSeed(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) {
    h = (h * 31 + id.charCodeAt(i)) >>> 0;
  }
  return h;
}

function buildFallbackDistractorsAr(words: TopicWord[], current: TopicWord): string[] {
  const pool = words.filter((w) => w.id !== current.id).map((w) => w.translationAr);
  const extras = ['المكتبة العامة', 'العمل اليومي', 'الطريق السريع', 'الفكرة الجديدة'];
  const combined = Array.from(new Set([...pool, ...extras])).filter(
    (x) => x !== current.translationAr,
  );
  return combined.slice(0, 3);
}

function buildFallbackDistractorsEn(words: TopicWord[], current: TopicWord): string[] {
  const pool = words.filter((w) => w.id !== current.id).map((w) => w.word);
  const extras = ['schedule', 'notebook', 'journey', 'bridge'];
  const combined = Array.from(new Set([...pool, ...extras])).filter(
    (x) => x.toLowerCase() !== current.word.toLowerCase(),
  );
  return combined.slice(0, 3);
}

function createClozeSentence(exampleEn: string, word: string): string {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`\\b${escaped}\\b`, 'i');
  if (regex.test(exampleEn)) {
    return exampleEn.replace(regex, '_____');
  }
  return `${exampleEn} (_____)`;
}

/**
 * Builds the full 5-stage pedagogical pack (words, sentences, clips, drills, typing, quiz)
 * dynamically from any of the 600 LearningTopic records, calibrated to level & daily minutes.
 */
export function buildTopicLessonPack(
  topic: LearningTopic,
  options?: {
    dailyMinutes?: DailyGoalMinutes;
    reviewWords?: TopicWord[];
  },
): TopicLessonPack {
  const seed = hashSeed(topic.id);
  const minutes = options?.dailyMinutes;
  const maxWords =
    minutes === 5
      ? Math.min(3, topic.words.length)
      : minutes === 10
        ? Math.min(5, topic.words.length)
        : topic.words.length;

  const baseWords = topic.words.slice(0, Math.max(1, maxWords));
  const extraReview =
    minutes === 15 && options?.reviewWords?.length ? options.reviewWords.slice(0, 2) : [];
  const words = [...baseWords, ...extraReview.filter((r) => !baseWords.some((b) => b.word === r.word))];

  const sentences: TopicSentence[] =
    topic.sentences && topic.sentences.length > 0 && !minutes
      ? topic.sentences
      : words.map((w, idx) => ({
          id: `${topic.id}-s-${idx + 1}`,
          en: w.exampleEn,
          ar: w.exampleAr,
          focusWord: w.word,
        }));

  const videoClips: TopicVideoClip[] =
    topic.videoClips && topic.videoClips.length > 0
      ? topic.videoClips
      : sentences.slice(0, 2).map((s, idx) => ({
          id: `${topic.id}-clip-${idx + 1}`,
          titleAr: `مقطع سياقي ${idx + 1}: ${topic.titleAr}`,
          captionEn: s.en,
          captionAr: s.ar,
          highlightWords: [s.focusWord],
          videoUrl: s.videoUrl,
          durationSec: 20,
        }));

  const drills: Exercise[] = [];
  const w0 = words[0];
  const w1 = words[1] ?? words[0];
  const w2 = words[2] ?? words[0];
  const w3 = words[3] ?? words[words.length - 1];

  // 1. MCQ: Choose Arabic translation
  if (w0) {
    drills.push({
      id: `${topic.id}-drill-mcq`,
      lessonId: topic.id,
      type: 'mcq',
      promptAr: `اختر الترجمة العربية الصحيحة لكلمة "${w0.word}"`,
      promptEn: w0.word,
      audioText: w0.word,
      audioUrl: w0.audioUrl,
      targetText: w0.translationAr,
      options: deterministicShift(
        [w0.translationAr, ...buildFallbackDistractorsAr(words, w0)],
        seed + 1,
      ),
      wordId: w0.id,
      explanationAr: `"${w0.word}" تعني "${w0.translationAr}" — ${w0.definitionAr}`,
    });
  }

  // 2. Cloze / Choose the right English word for context
  if (w1) {
    const cloze = createClozeSentence(w1.exampleEn, w1.word);
    drills.push({
      id: `${topic.id}-drill-cloze`,
      lessonId: topic.id,
      type: 'mcq',
      promptAr: `أكمل الجملة بالكلمة المناسبة: "${w1.exampleAr}"`,
      promptEn: cloze,
      audioText: w1.exampleEn,
      targetText: w1.word,
      options: deterministicShift(
        [w1.word, ...buildFallbackDistractorsEn(words, w1)],
        seed + 2,
      ),
      wordId: w1.id,
      explanationAr: `الكلمة المناسبة هي "${w1.word}" (${w1.translationAr}) في جملة: ${w1.exampleEn}`,
    });
  }

  // 3. Listening comprehension
  if (w2) {
    drills.push({
      id: `${topic.id}-drill-listen`,
      lessonId: topic.id,
      type: 'listen',
      promptAr: 'استمع إلى النطق ثم اختر الكلمة الصحيحة',
      audioText: w2.word,
      audioUrl: w2.audioUrl,
      targetText: w2.word,
      options: deterministicShift(
        [w2.word, ...buildFallbackDistractorsEn(words, w2)],
        seed + 3,
      ),
      wordId: w2.id,
      explanationAr: `سمعت كلمة "${w2.word}" ومعناها "${w2.translationAr}".`,
    });
  }

  // 4. Word ordering (for 10/15 min or full lessons)
  if (minutes !== 5 && w0) {
    const tokens = w0.exampleEn.replace(/[.!?]+$/, '').split(/\s+/).filter(Boolean);
    if (tokens.length >= 3) {
      drills.push({
        id: `${topic.id}-drill-order`,
        lessonId: topic.id,
        type: 'order',
        promptAr: `رتّب الكلمات لتكوين الجملة الإنجليزية: "${w0.exampleAr}"`,
        audioText: w0.exampleEn,
        targetText: w0.exampleEn.replace(/[.!?]+$/, ''),
        acceptableAnswers: [w0.exampleEn, w0.exampleEn.replace(/[.!?]+$/, '')],
        wordTiles: deterministicShift(tokens, seed + 4),
        wordId: w0.id,
        explanationAr: `الترتيب الصحيح هو: ${w0.exampleEn}`,
      });
    }
  }

  // 5. Match pairs (connect English words with Arabic meanings)
  if (words.length >= 3) {
    const matchSubset = words.slice(0, Math.min(4, words.length));
    const pairs: MatchPair[] = matchSubset.map((w, idx) => ({
      id: `${topic.id}-pair-${idx}`,
      en: w.word,
      ar: w.translationAr,
    }));
    drills.push({
      id: `${topic.id}-drill-match`,
      lessonId: topic.id,
      type: 'match',
      promptAr: 'طابق كل كلمة إنجليزية بمعناها العربي',
      targetText: 'matched_all',
      pairs,
      wordId: matchSubset[0].id,
      explanationAr: 'أحسنت في ربط جميع المفردات بمعانيها الصحيحة.',
    });
  }

  // 6. Translation / writing prompt calibrated to CEFR level
  const isAdvanced: boolean = (['B2', 'C1', 'C2'] as CEFRLevel[]).includes(topic.level);
  if (w3 && minutes !== 5) {
    drills.push({
      id: `${topic.id}-drill-translate`,
      lessonId: topic.id,
      type: 'translate',
      promptAr: isAdvanced
        ? `اكتب الكلمة الإنجليزية الدقيقة التي تعبّر عن: "${w3.translationAr}" (${w3.definitionAr})`
        : `اكتب المعنى أو الكلمة الإنجليزية لـ "${w3.translationAr}"`,
      promptEn: isAdvanced ? undefined : w3.definitionAr,
      audioText: w3.word,
      targetText: w3.word,
      acceptableAnswers: [w3.word, w3.translationAr],
      wordId: w3.id,
      explanationAr: `"${w3.word}" تعني "${w3.translationAr}". مثال: ${w3.exampleEn}`,
    });
  }

  // Interactive letter-by-letter typing drills (word typing + sentence typing)
  const wordTypingCount = minutes === 5 ? 2 : minutes === 10 ? 3 : Math.min(4, words.length);
  const sentenceTypingCount = minutes === 5 ? 1 : 2;
  const typingTargets: Array<{ word: TopicWord; target: string; isSentence: boolean }> = [
    ...words.slice(0, wordTypingCount).map((word) => ({
      word,
      target: word.word,
      isSentence: false,
    })),
    ...words.slice(0, sentenceTypingCount).map((word) => ({
      word,
      target: word.exampleEn,
      isSentence: true,
    })),
  ];

  // End-of-lesson graded Quiz (3 to 4 questions)
  const quiz: Exercise[] = [];
  words.slice(0, 3).forEach((w, qIdx) => {
    if (qIdx % 2 === 0) {
      quiz.push({
        id: `${topic.id}-quiz-${qIdx + 1}`,
        lessonId: topic.id,
        type: 'mcq',
        promptAr: `اختبار الدرس (${qIdx + 1}): ما معنى "${w.word}"؟`,
        promptEn: w.word,
        audioText: w.word,
        targetText: w.translationAr,
        options: deterministicShift(
          [w.translationAr, ...buildFallbackDistractorsAr(words, w)],
          seed + 10 + qIdx,
        ),
        wordId: w.id,
        explanationAr: `"${w.word}" تعني "${w.translationAr}" — مثال: ${w.exampleEn}`,
      });
    } else {
      quiz.push({
        id: `${topic.id}-quiz-${qIdx + 1}`,
        lessonId: topic.id,
        type: 'listen',
        promptAr: `اختبار الاستماع (${qIdx + 1}): اختر الكلمة التي سمعتها`,
        audioText: w.word,
        targetText: w.word,
        options: deterministicShift(
          [w.word, ...buildFallbackDistractorsEn(words, w)],
          seed + 10 + qIdx,
        ),
        wordId: w.id,
        explanationAr: `الكلمة المنطوقة هي "${w.word}" (${w.translationAr}).`,
      });
    }
  });

  if (w3 && words.length >= 4) {
    const cloze = createClozeSentence(w3.exampleEn, w3.word);
    quiz.push({
      id: `${topic.id}-quiz-4`,
      lessonId: topic.id,
      type: 'mcq',
      promptAr: `اختبار السياق (4): اختر الكلمة الصحيحة لإكمال الجملة ("${w3.exampleAr}")`,
      promptEn: cloze,
      audioText: w3.exampleEn,
      targetText: w3.word,
      options: deterministicShift(
        [w3.word, ...buildFallbackDistractorsEn(words, w3)],
        seed + 25,
      ),
      wordId: w3.id,
      explanationAr: `الإجابة الصحيحة هي "${w3.word}" في الجملة: ${w3.exampleEn}`,
    });
  }

  return {
    topic,
    words,
    sentences,
    videoClips,
    drills,
    typingTargets,
    quiz,
  };
}

export function calculateStarsFromQuizScore(scorePercent: number): number {
  if (scorePercent >= 85) return 3;
  if (scorePercent >= 60) return 2;
  return 1;
}
