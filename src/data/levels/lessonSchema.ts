import type { CEFRLevel, LearningTopic, TopicSentence, TopicVideoClip, TopicWord } from '../../types';

// Compact tuple: [word, translationAr, definitionAr, emoji, exampleEn, exampleAr, phonetic?]
export type CompactWordTuple = [
  word: string,
  translationAr: string,
  definitionAr: string,
  emoji: string,
  exampleEn: string,
  exampleAr: string,
  phonetic?: string,
];

export interface CompactLessonSpec {
  id: string;
  title: string;
  titleAr: string;
  descriptionAr: string;
  objectiveAr: string;
  unitGroupAr: string;
  emoji: string;
  estimatedMinutes?: number;
  words: CompactWordTuple[];
  videoUrl?: string;
}

function slugifyId(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);
}

export function hydrateLevelLessons(
  level: CEFRLevel,
  specs: CompactLessonSpec[],
): LearningTopic[] {
  return specs.map((spec, index) => {
    const words: TopicWord[] = spec.words.map((tuple, wIdx) => {
      const [word, translationAr, definitionAr, emoji, exampleEn, exampleAr, phonetic] = tuple;
      const wordSlug = slugifyId(word) || `w${wIdx + 1}`;
      return {
        id: `${spec.id}-${wIdx + 1}-${wordSlug}`,
        word,
        translationAr,
        definitionAr,
        emoji,
        exampleEn,
        exampleAr,
        phonetic,
      };
    });

    const sentences: TopicSentence[] = words.map((w, sIdx) => ({
      id: `${spec.id}-sent-${sIdx + 1}`,
      en: w.exampleEn,
      ar: w.exampleAr,
      focusWord: w.word,
      videoUrl: spec.videoUrl,
    }));

    const videoClips: TopicVideoClip[] = [
      {
        id: `${spec.id}-clip-1`,
        titleAr: `مشهد سياقي: ${spec.titleAr}`,
        captionEn: words[0]?.exampleEn ?? spec.title,
        captionAr: words[0]?.exampleAr ?? spec.titleAr,
        highlightWords: words.slice(0, 2).map((w) => w.word),
        videoUrl: spec.videoUrl,
        durationSec: 18,
      },
      {
        id: `${spec.id}-clip-2`,
        titleAr: `تطبيق المحادثة: ${spec.titleAr}`,
        captionEn: words[1]?.exampleEn ?? words[0]?.exampleEn ?? spec.title,
        captionAr: words[1]?.exampleAr ?? words[0]?.exampleAr ?? spec.titleAr,
        highlightWords: words.slice(1, 3).map((w) => w.word),
        videoUrl: spec.videoUrl,
        durationSec: 22,
      },
    ];

    return {
      id: spec.id,
      level,
      orderNo: index + 1,
      title: spec.title,
      titleAr: spec.titleAr,
      descriptionAr: spec.descriptionAr,
      objectiveAr: spec.objectiveAr,
      unitGroupAr: spec.unitGroupAr,
      estimatedMinutes: spec.estimatedMinutes ?? (words.length >= 8 ? 10 : words.length >= 5 ? 7 : 5),
      emoji: spec.emoji,
      words,
      sentences,
      videoClips,
    };
  });
}
