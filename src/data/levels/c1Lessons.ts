import type { LearningTopic } from '../../types';
import { C1_TOPICS_PART1 } from './c1Part1';
import { C1_TOPICS_PART2 } from './c1Part2';

export const C1_TOPICS: LearningTopic[] = [...C1_TOPICS_PART1, ...C1_TOPICS_PART2].map(
  (topic, idx) => ({
    ...topic,
    orderNo: idx + 1,
  }),
);
