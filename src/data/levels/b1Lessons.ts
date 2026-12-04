import type { LearningTopic } from '../../types';
import { B1_TOPICS_PART1 } from './b1Part1';
import { B1_TOPICS_PART2 } from './b1Part2';

export const B1_TOPICS: LearningTopic[] = [...B1_TOPICS_PART1, ...B1_TOPICS_PART2].map(
  (topic, idx) => ({
    ...topic,
    orderNo: idx + 1,
  }),
);
