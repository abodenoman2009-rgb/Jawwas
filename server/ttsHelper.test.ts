import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AudioLruCache,
  ConcurrencyLimiter,
  buildBroadcastSpeechSpec,
  buildCacheKey,
  isValidWavBuffer,
  sanitizeSpeechText,
  validateTtsRequest,
} from './ttsHelper.ts';

test('sanitizeSpeechText strips control chars and collapses whitespace', () => {
  assert.equal(sanitizeSpeechText('  Hello\n\tworld!\u0007  '), 'Hello world!');
});

test('validateTtsRequest accepts valid word and infers word mode', () => {
  const res = validateTtsRequest({ text: '  Good morning  ', voice: 'male' });
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.deepEqual(res.value, {
      text: 'Good morning',
      voice: 'male',
      mode: 'word',
    });
  }
});

test('validateTtsRequest infers sentence mode for longer phrases and defaults voice to female', () => {
  const res = validateTtsRequest({ text: 'Welcome to the international airport.' });
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.deepEqual(res.value, {
      text: 'Welcome to the international airport.',
      voice: 'female',
      mode: 'sentence',
    });
  }
});

test('validateTtsRequest rejects invalid payloads cleanly', () => {
  assert.equal(validateTtsRequest(null).ok, false);
  assert.equal(validateTtsRequest({ text: '' }).ok, false);
  assert.equal(validateTtsRequest({ text: 'Hello', voice: 'robot' }).ok, false);
  assert.equal(validateTtsRequest({ text: 'Hello', mode: 'turbo' }).ok, false);
  assert.equal(validateTtsRequest({ text: 'a'.repeat(605) }).ok, false);
});

test('buildBroadcastSpeechSpec maps female->Kore and male->Charon on gemini-3.8-flash-lite-tts', () => {
  const female = buildBroadcastSpeechSpec({ text: 'Library', voice: 'female', mode: 'word' });
  assert.equal(female.model, 'gemini-3.8-flash-lite-tts');
  assert.equal(female.prebuiltVoiceName, 'Kore');
  assert.match(female.style, /studio/i);

  const male = buildBroadcastSpeechSpec({ text: 'How are you?', voice: 'male', mode: 'slow' });
  assert.equal(male.prebuiltVoiceName, 'Charon');
  assert.match(male.style, /pace|articulation/i);
});

test('buildCacheKey normalizes case while separating voice and mode', () => {
  const a = buildCacheKey({ text: 'Hello World', voice: 'female', mode: 'word' });
  const b = buildCacheKey({ text: 'hello world', voice: 'female', mode: 'word' });
  const c = buildCacheKey({ text: 'hello world', voice: 'male', mode: 'word' });
  assert.equal(a, b);
  assert.notEqual(a, c);
});

test('isValidWavBuffer detects RIFF/WAVE headers accurately', () => {
  const valid = new Uint8Array(48);
  valid.set([0x52, 0x49, 0x46, 0x46], 0); // RIFF
  valid.set([0x57, 0x41, 0x56, 0x45], 8); // WAVE
  assert.equal(isValidWavBuffer(valid), true);

  assert.equal(isValidWavBuffer(new Uint8Array(20)), false);
  const bad = new Uint8Array(48);
  assert.equal(isValidWavBuffer(bad), false);
});

test('AudioLruCache evicts least recently used items when full', () => {
  const cache = new AudioLruCache<string>(10);
  for (let i = 0; i < 10; i++) {
    cache.set(`k${i}`, `v${i}`);
  }
  // Touch k0 so k1 becomes oldest
  assert.equal(cache.get('k0'), 'v0');
  cache.set('k10', 'v10');
  assert.equal(cache.get('k1'), undefined);
  assert.equal(cache.get('k0'), 'v0');
  assert.equal(cache.size, 10);
});

test('ConcurrencyLimiter caps simultaneous running tasks cleanly', async () => {
  const limiter = new ConcurrencyLimiter(2);
  let active = 0;
  let maxObserved = 0;

  await Promise.all(
    [1, 2, 3, 4, 5].map((n) =>
      limiter.run(async () => {
        active += 1;
        maxObserved = Math.max(maxObserved, active);
        await new Promise((r) => setTimeout(r, 15));
        active -= 1;
        return n;
      }),
    ),
  );
  assert.equal(maxObserved, 2);
});

