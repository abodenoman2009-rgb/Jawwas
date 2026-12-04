import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildClientAudioCacheKey,
  normalizeSpeechText,
  resolveEffectivePlaybackRate,
  resolveTtsMode,
} from './speechLogic';

test('normalizeSpeechText trims and collapses whitespace', () => {
  assert.equal(normalizeSpeechText('  Coffee\tshop \n'), 'Coffee shop');
});

test('resolveTtsMode distinguishes word, sentence, slow, and explicit mode', () => {
  assert.equal(resolveTtsMode('Airport', undefined, 1), 'word');
  assert.equal(resolveTtsMode('Good morning', undefined, 0.85), 'word');
  assert.equal(resolveTtsMode('Excuse me, where is the station?', undefined, 1), 'sentence');
  assert.equal(resolveTtsMode('Airport', undefined, 0.55), 'slow');
  assert.equal(resolveTtsMode('Welcome back everyone.', 'scene', 1), 'scene');
});

test('resolveEffectivePlaybackRate keeps 0.85..1.0 at natural 1.0 human cadence', () => {
  assert.equal(resolveEffectivePlaybackRate(0.85, 'word'), 1.0);
  assert.equal(resolveEffectivePlaybackRate(1.0, 'sentence'), 1.0);
  assert.equal(resolveEffectivePlaybackRate(1.25, 'sentence'), 1.25);
  assert.equal(resolveEffectivePlaybackRate(0.55, 'slow'), 0.92);
  assert.equal(resolveEffectivePlaybackRate(0.75, 'slow'), 0.98);
});

test('buildClientAudioCacheKey formats normalized key', () => {
  assert.equal(
    buildClientAudioCacheKey('  Hello World  ', 'male', 'sentence'),
    'male:sentence:hello world',
  );
});
