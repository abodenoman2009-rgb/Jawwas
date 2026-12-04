import type { LearningTopic } from '../../types';
import { C2_TOPICS_PART1 } from './c2Part1';
import { C2_TOPICS_PART2 } from './c2Part2';

export const C2_TOPICS: LearningTopic[] = [...C2_TOPICS_PART1, ...C2_TOPICS_PART2].map(
  (topic, idx) => ({
    ...topic,
    orderNo: idx + 1,
  }),
);
