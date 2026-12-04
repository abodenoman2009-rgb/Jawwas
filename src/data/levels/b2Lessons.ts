import type { LearningTopic } from '../../types';
import { B2_TOPICS_PART1 } from './b2Part1';
import { B2_TOPICS_PART2 } from './b2Part2';

export const B2_TOPICS: LearningTopic[] = [...B2_TOPICS_PART1, ...B2_TOPICS_PART2].map(
  (topic, idx) => ({
    ...topic,
    orderNo: idx + 1,
  }),
);
