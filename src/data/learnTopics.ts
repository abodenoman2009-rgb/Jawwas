import type { CEFRLevel, LearningTopic, TopicWord } from '../types';
import { A1_TOPICS } from './levels/a1Lessons';
import { A2_TOPICS } from './levels/a2Lessons';
import { B1_TOPICS } from './levels/b1Lessons';
import { B2_TOPICS } from './levels/b2Lessons';
import { C1_TOPICS } from './levels/c1Lessons';
import { C2_TOPICS } from './levels/c2Lessons';

export const LEVEL_TOPICS_MAP: Record<CEFRLevel, LearningTopic[]> = {
  A1: A1_TOPICS,
  A2: A2_TOPICS,
  B1: B1_TOPICS,
  B2: B2_TOPICS,
  C1: C1_TOPICS,
  C2: C2_TOPICS,
};

export const LEARNING_TOPICS: LearningTopic[] = [
  ...A1_TOPICS,
  ...A2_TOPICS,
  ...B1_TOPICS,
  ...B2_TOPICS,
  ...C1_TOPICS,
  ...C2_TOPICS,
];

const TOPIC_BY_ID = new Map<string, LearningTopic>();
const WORD_META_BY_ID = new Map<
  string,
  TopicWord & { level: CEFRLevel; topicId: string; topicTitleAr: string }
>();

for (const topic of LEARNING_TOPICS) {
  TOPIC_BY_ID.set(topic.id, topic);
  for (const word of topic.words) {
    if (!WORD_META_BY_ID.has(word.id)) {
      WORD_META_BY_ID.set(word.id, {
        ...word,
        level: topic.level,
        topicId: topic.id,
        topicTitleAr: topic.titleAr,
      });
    }
  }
}

export function getTopicsByLevel(level: CEFRLevel): LearningTopic[] {
  return LEVEL_TOPICS_MAP[level] ?? [];
}

export function getTopicById(topicId: string): LearningTopic | undefined {
  return TOPIC_BY_ID.get(topicId);
}

export function getWordMetaById(wordId: string) {
  return WORD_META_BY_ID.get(wordId);
}
