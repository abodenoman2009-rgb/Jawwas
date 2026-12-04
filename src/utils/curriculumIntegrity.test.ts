import assert from 'node:assert/strict';
import test from 'node:test';
import { getTopicById, getTopicsByLevel, getWordMetaById, LEARNING_TOPICS } from '../data/learnTopics';
import type { CEFRLevel } from '../types';
import { buildTopicLessonPack, calculateStarsFromQuizScore } from './lessonBuilder';

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

test('curriculum contains exact 600 lessons distributed 100 per CEFR level', () => {
  assert.equal(LEARNING_TOPICS.length, 600);
  for (const level of LEVELS) {
    const topics = getTopicsByLevel(level);
    assert.equal(topics.length, 100, `Expected 100 lessons for ${level}, got ${topics.length}`);
    topics.forEach((topic, idx) => {
      assert.equal(topic.level, level);
      assert.equal(topic.orderNo, idx + 1, `Order mismatch in ${level} lesson ${topic.id}`);
    });
  }
});

test('all 600 lessons have unique IDs, unique titles per level, and rich educational content', () => {
  const globalIds = new Set<string>();
  const globalWordIds = new Set<string>();

  for (const level of LEVELS) {
    const enTitles = new Set<string>();
    const arTitles = new Set<string>();

    for (const topic of getTopicsByLevel(level)) {
      assert.ok(!globalIds.has(topic.id), `Duplicate topic ID: ${topic.id}`);
      globalIds.add(topic.id);

      assert.ok(topic.title.trim().length >= 3, `Empty title on ${topic.id}`);
      assert.ok(topic.titleAr.trim().length >= 2, `Empty titleAr on ${topic.id}`);
      assert.ok(!/^Lesson\s+\d+$/i.test(topic.title), `Generic title found: ${topic.title}`);
      assert.ok(!/^درس\s+\d+$/.test(topic.titleAr), `Generic Arabic title found: ${topic.titleAr}`);
      assert.ok(!enTitles.has(topic.title.toLowerCase()), `Duplicate EN title in ${level}: ${topic.title}`);
      assert.ok(!arTitles.has(topic.titleAr), `Duplicate AR title in ${level}: ${topic.titleAr}`);
      enTitles.add(topic.title.toLowerCase());
      arTitles.add(topic.titleAr);

      assert.ok(topic.descriptionAr.trim().length >= 8, `Short description on ${topic.id}`);
      assert.ok(topic.objectiveAr.trim().length >= 6, `Short objective on ${topic.id}`);
      assert.ok(topic.words.length >= 4, `Expected >=4 words on ${topic.id}, got ${topic.words.length}`);
      assert.ok((topic.sentences?.length ?? 0) >= 3, `Expected >=3 sentences on ${topic.id}`);

      for (const word of topic.words) {
        assert.ok(word.word.trim().length >= 2, `Invalid word on ${topic.id}`);
        assert.ok(word.translationAr.trim().length >= 1, `Missing translation on ${topic.id}`);
        assert.ok(word.exampleEn.trim().length >= 5, `Short exampleEn on ${topic.id}:${word.word}`);
        assert.ok(word.exampleAr.trim().length >= 4, `Short exampleAr on ${topic.id}:${word.word}`);
        assert.ok(!globalWordIds.has(word.id), `Duplicate word ID: ${word.id}`);
        globalWordIds.add(word.id);
        assert.ok(Boolean(getWordMetaById(word.id)), `Word map missing ${word.id}`);
      }

      assert.equal(getTopicById(topic.id)?.id, topic.id);
    }
  }
});

test('legacy topic IDs remain intact for backward compatibility', () => {
  for (const legacyId of ['home', 'family', 'colors', 'travel', 'work', 'mindset', 'discourse', 'rhetoric']) {
    assert.ok(getTopicById(legacyId), `Missing legacy topic ID: ${legacyId}`);
  }
});

test('buildTopicLessonPack builds valid 5-stage drills and quiz for every single one of 600 lessons', () => {
  for (const topic of LEARNING_TOPICS) {
    const pack = buildTopicLessonPack(topic);
    assert.ok(pack.words.length >= 4, `Pack words <4 on ${topic.id}`);
    assert.ok(pack.sentences.length >= 3, `Pack sentences <3 on ${topic.id}`);
    assert.ok(pack.videoClips.length >= 2, `Pack videoClips <2 on ${topic.id}`);
    assert.ok(pack.drills.length >= 4, `Pack drills <4 on ${topic.id}`);
    assert.ok(pack.typingTargets.length >= 3, `Pack typingTargets <3 on ${topic.id}`);
    assert.ok(pack.quiz.length >= 3, `Pack quiz <3 on ${topic.id}`);
    for (const q of pack.quiz) {
      assert.ok((q.options?.length ?? 0) >= 2, `Quiz missing options on ${topic.id}`);
      assert.ok(q.options?.includes(q.targetText), `Quiz options missing answer on ${topic.id}`);
    }
  }
  assert.equal(calculateStarsFromQuizScore(95), 3);
  assert.equal(calculateStarsFromQuizScore(70), 2);
  assert.equal(calculateStarsFromQuizScore(40), 1);
});
