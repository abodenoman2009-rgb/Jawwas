import {
  buildClientAudioCacheKey,
  normalizeSpeechText,
  resolveEffectivePlaybackRate,
  resolveTtsMode,
  splitSpeechText,
  type StudioTtsMode,
  type StudioVoicePersona,
} from './speechLogic';

export type { StudioTtsMode, StudioVoicePersona } from './speechLogic';
export { STUDIO_VOICE_OPTIONS } from './speechLogic';

const VOICE_STORAGE_KEY = 'catlangu_voice_persona';
const MAX_CLIENT_AUDIO_CACHE = 120;
const MAX_TTS_CHUNK_LENGTH = 480;

export interface AudioPlaybackStatus {
  isPlaying: boolean;
  activeText: string | null;
  source: 'studio' | 'recording' | 'fallback' | null;
  error?: string | null;
}

let activeAudioEl: HTMLAudioElement | null = null;
let activeAudioFinishResolve: (() => void) | null = null;
let activeSpeechFinishResolve: (() => void) | null = null;
let currentPlayToken = 0;

let currentStatus: AudioPlaybackStatus = {
  isPlaying: false,
  activeText: null,
  source: null,
};

const statusListeners = new Set<(status: AudioPlaybackStatus) => void>();
const voiceListeners = new Set<(voice: StudioVoicePersona) => void>();
const blobUrlCache = new Map<string, string>();
const inFlightAudioFetches = new Map<string, Promise<string>>();

function emitStatus(next: AudioPlaybackStatus): void {
  currentStatus = next;
  statusListeners.forEach((cb) => {
    try {
      cb(next);
    } catch {
      // Ignore listener errors so one subscriber cannot break playback.
    }
  });
}

export function getAudioStatus(): AudioPlaybackStatus {
  return currentStatus;
}

export function subscribeAudioStatus(listener: (status: AudioPlaybackStatus) => void): () => void {
  statusListeners.add(listener);
  return () => statusListeners.delete(listener);
}

export function getVoicePersona(): StudioVoicePersona {
  if (typeof window === 'undefined') return 'female';
  try {
    return window.localStorage.getItem(VOICE_STORAGE_KEY) === 'male' ? 'male' : 'female';
  } catch {
    return 'female';
  }
}

export function setVoicePersona(voice: StudioVoicePersona): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(VOICE_STORAGE_KEY, voice);
    } catch {
      // Ignore storage errors.
    }
  }
  voiceListeners.forEach((cb) => {
    try {
      cb(voice);
    } catch {
      // Ignore listener errors.
    }
  });
}

export function subscribeVoicePersona(listener: (voice: StudioVoicePersona) => void): () => void {
  voiceListeners.add(listener);
  return () => voiceListeners.delete(listener);
}

function getCachedBlobUrl(key: string): string | undefined {
  const existing = blobUrlCache.get(key);
  if (!existing) return undefined;
  blobUrlCache.delete(key);
  blobUrlCache.set(key, existing);
  return existing;
}

function putCachedBlobUrl(key: string, url: string): void {
  if (blobUrlCache.has(key)) {
    const previous = blobUrlCache.get(key);
    blobUrlCache.delete(key);
    if (previous && previous !== url) URL.revokeObjectURL(previous);
  } else if (blobUrlCache.size >= MAX_CLIENT_AUDIO_CACHE) {
    const oldestKey = blobUrlCache.keys().next().value;
    if (oldestKey !== undefined) {
      const oldestUrl = blobUrlCache.get(oldestKey);
      blobUrlCache.delete(oldestKey);
      if (oldestUrl) URL.revokeObjectURL(oldestUrl);
    }
  }
  blobUrlCache.set(key, url);
}

const PERSISTENT_AUDIO_CACHE = 'catlangu-studio-wav-v1';

async function readPersistentCacheBlob(key: string): Promise<Blob | null> {
  if (typeof window === 'undefined' || !('caches' in window)) return null;
  try {
    const cache = await window.caches.open(PERSISTENT_AUDIO_CACHE);
    const match = await cache.match(new Request(`/__tts_cache/${encodeURIComponent(key)}`));
    if (!match) return null;
    const blob = await match.blob();
    return blob.size >= 44 ? blob : null;
  } catch {
    return null;
  }
}

async function writePersistentCacheBlob(key: string, blob: Blob): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const cache = await window.caches.open(PERSISTENT_AUDIO_CACHE);
    await cache.put(
      new Request(`/__tts_cache/${encodeURIComponent(key)}`),
      new Response(blob, { status: 200, headers: { 'Content-Type': 'audio/wav' } }),
    );
  } catch {
    // CacheStorage quota failures must not stop audio playback.
  }
}

async function fetchStudioAudioBlobUrl(
  text: string,
  voice: StudioVoicePersona,
  mode: StudioTtsMode,
): Promise<string> {
  const clean = normalizeSpeechText(text);
  const key = buildClientAudioCacheKey(clean, voice, mode);
  const cached = getCachedBlobUrl(key);
  if (cached) return cached;
  const existingFlight = inFlightAudioFetches.get(key);
  if (existingFlight) return existingFlight;

  const promise = (async () => {
    const diskBlob = await readPersistentCacheBlob(key);
    if (diskBlob) {
      const objectUrl = URL.createObjectURL(diskBlob);
      putCachedBlobUrl(key, objectUrl);
      return objectUrl;
    }

    let lastError: unknown;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        const response = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: clean, voice, mode }),
        });
        if (!response.ok) throw new Error(`STUDIO_TTS_HTTP_${response.status}`);
        const contentType = response.headers.get('content-type') || '';
        if (contentType.includes('application/json')) throw new Error('STUDIO_TTS_QUOTA_FALLBACK');
        const blob = await response.blob();
        if (blob.size < 44) throw new Error('STUDIO_TTS_EMPTY_BLOB');
        void writePersistentCacheBlob(key, blob);
        const objectUrl = URL.createObjectURL(blob);
        putCachedBlobUrl(key, objectUrl);
        return objectUrl;
      } catch (error) {
        lastError = error;
        if (attempt < 2) await new Promise((resolve) => window.setTimeout(resolve, 300 * (attempt + 1)));
      }
    }
    throw lastError instanceof Error ? lastError : new Error('STUDIO_TTS_REQUEST_FAILED');
  })();

  inFlightAudioFetches.set(key, promise);
  return promise.finally(() => {
    if (inFlightAudioFetches.get(key) === promise) inFlightAudioFetches.delete(key);
  });
}

export function prefetchEnglishAudio(
  text: string,
  options?: { rate?: number; mode?: StudioTtsMode; voice?: StudioVoicePersona },
): void {
  if (typeof window === 'undefined') return;
  const clean = normalizeSpeechText(text);
  if (!clean) return;
  const voice = options?.voice ?? getVoicePersona();
  const mode = resolveTtsMode(clean, options?.mode, options?.rate ?? 1);
  const key = buildClientAudioCacheKey(clean, voice, mode);
  if (getCachedBlobUrl(key)) return;
  void readPersistentCacheBlob(key).then((blob) => {
    if (blob && !getCachedBlobUrl(key)) putCachedBlobUrl(key, URL.createObjectURL(blob));
  });
}

export function stopAllAudio(): void {
  currentPlayToken += 1;
  if (typeof window === 'undefined') return;
  try {
    if (activeAudioEl) {
      activeAudioEl.onended = null;
      activeAudioEl.onerror = null;
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
      activeAudioEl = null;
    }
  } catch {
    // Ignore media stop errors.
  }
  const finishAudio = activeAudioFinishResolve;
  activeAudioFinishResolve = null;
  finishAudio?.();
  const finishSpeech = activeSpeechFinishResolve;
  activeSpeechFinishResolve = null;
  finishSpeech?.();
  try {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  } catch {
    // Ignore speech synthesis cancellation errors.
  }
  if (currentStatus.isPlaying) emitStatus({ isPlaying: false, activeText: null, source: null });
}

function chooseBrowserVoice(voicePersona: StudioVoicePersona): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices().filter((voice) => /^en/i.test(voice.lang));
  if (voicePersona === 'male') {
    return voices.find((voice) => /daniel|alex|david|mark|male/i.test(voice.name)) ?? voices[0] ?? null;
  }
  return voices.find((voice) => /samantha|karen|zira|susan|victoria|ava|serena|female|google us/i.test(voice.name)) ?? voices[0] ?? null;
}

async function speakBrowserChunks(text: string, rate: number, playToken: number): Promise<void> {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    throw new Error('BROWSER_SPEECH_UNAVAILABLE');
  }
  const chunks = splitSpeechText(text);
  const voicePersona = getVoicePersona();
  const voice = chooseBrowserVoice(voicePersona);

  for (const chunk of chunks) {
    if (playToken !== currentPlayToken) return;
    await new Promise<void>((resolve, reject) => {
      const utterance = new SpeechSynthesisUtterance(chunk);
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        if (activeSpeechFinishResolve === finish) activeSpeechFinishResolve = null;
        resolve();
      };
      utterance.lang = 'en-US';
      utterance.rate = Math.max(0.55, Math.min(1.4, rate));
      utterance.pitch = voicePersona === 'male' ? 0.96 : 1.03;
      if (voice) utterance.voice = voice;
      utterance.onend = finish;
      utterance.onerror = (event) => {
        if (settled) return;
        settled = true;
        if (activeSpeechFinishResolve === finish) activeSpeechFinishResolve = null;
        if (event.error === 'canceled' || event.error === 'interrupted') resolve();
        else reject(new Error(`BROWSER_SPEECH_${event.error || 'FAILED'}`));
      };
      activeSpeechFinishResolve = finish;
      window.speechSynthesis.speak(utterance);
    });
  }
}

export function speakEnglish(text: string, rate: number = 0.95): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const token = currentPlayToken;
  void speakBrowserChunks(text, rate, token).catch(() => {
    if (token === currentPlayToken) emitStatus({ isPlaying: false, activeText: null, source: null, error: 'تعذّر تشغيل النطق في هذا المتصفح.' });
  });
}

async function playAudioElement(url: string, playbackRate: number, playToken: number): Promise<void> {
  if (playToken !== currentPlayToken) return;
  const audio = new Audio(url);
  audio.preload = 'auto';
  audio.playbackRate = Math.max(0.6, Math.min(1.35, playbackRate));
  activeAudioEl = audio;

  await new Promise<void>((resolve, reject) => {
    let settled = false;
    const clearActive = () => {
      if (activeAudioEl === audio) activeAudioEl = null;
      if (activeAudioFinishResolve === finish) activeAudioFinishResolve = null;
    };
    const finish = () => {
      if (settled) return;
      settled = true;
      clearActive();
      resolve();
    };
    activeAudioFinishResolve = finish;
    audio.onended = finish;
    audio.onerror = () => {
      if (settled) return;
      settled = true;
      clearActive();
      reject(new Error('audio_element_playback_failed'));
    };
    try {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((error) => {
          if (settled) return;
          settled = true;
          clearActive();
          reject(error);
        });
      }
    } catch (error) {
      settled = true;
      clearActive();
      reject(error);
    }
  });
}

export async function playEnglishAudio(
  text: string,
  options?: {
    rate?: number;
    audioUrl?: string;
    slowAudioUrl?: string;
    mode?: StudioTtsMode;
    voice?: StudioVoicePersona;
  },
): Promise<'recording' | 'studio' | 'tts'> {
  const cleanText = normalizeSpeechText(text);
  if (!cleanText) return 'studio';
  const requestedRate = options?.rate ?? 1;
  const voice = options?.voice ?? getVoicePersona();
  const mode = resolveTtsMode(cleanText, options?.mode, requestedRate);
  const candidateUrl = requestedRate < 0.75 && options?.slowAudioUrl ? options.slowAudioUrl : options?.audioUrl;
  stopAllAudio();
  const playToken = currentPlayToken;
  if (typeof window === 'undefined') return 'studio';

  emitStatus({ isPlaying: true, activeText: cleanText, source: candidateUrl ? 'recording' : 'studio', error: null });
  if (candidateUrl?.trim()) {
    try {
      await playAudioElement(candidateUrl, requestedRate, playToken);
      if (playToken === currentPlayToken) emitStatus({ isPlaying: false, activeText: null, source: null });
      return 'recording';
    } catch {
      if (playToken !== currentPlayToken) return 'recording';
      // A stale or broken lesson recording should not prevent studio/browser speech fallback.
    }
  }

  try {
    const chunks = splitSpeechText(cleanText, MAX_TTS_CHUNK_LENGTH);
    const effectiveRate = resolveEffectivePlaybackRate(requestedRate, mode);
    for (const chunk of chunks) {
      if (playToken !== currentPlayToken) return 'studio';
      const studioUrl = await fetchStudioAudioBlobUrl(chunk, voice, mode);
      if (playToken !== currentPlayToken) return 'studio';
      await playAudioElement(studioUrl, effectiveRate, playToken);
    }
    if (playToken === currentPlayToken) emitStatus({ isPlaying: false, activeText: null, source: null });
    return 'studio';
  } catch (error) {
    if (playToken !== currentPlayToken) return 'studio';
    const errName = error && typeof error === 'object' ? (error as { name?: string }).name : '';
    if (errName === 'NotAllowedError') {
      emitStatus({ isPlaying: false, activeText: null, source: null, error: 'اضغط زر الصوت للسماح بتشغيله.' });
      return 'studio';
    }
    try {
      emitStatus({ isPlaying: true, activeText: cleanText, source: 'fallback', error: null });
      await speakBrowserChunks(cleanText, requestedRate, playToken);
      if (playToken === currentPlayToken) emitStatus({ isPlaying: false, activeText: null, source: null });
      return 'tts';
    } catch {
      if (playToken === currentPlayToken) {
        emitStatus({ isPlaying: false, activeText: null, source: null, error: 'تعذّر تحميل الصوت. تحقق من اتصال الإنترنت وحاول مجدداً.' });
      }
      return 'tts';
    }
  }
}

export function playFeedbackTone(kind: 'success' | 'error' | 'complete'): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const playNote = (freq: number, start: number, duration: number, gainPeak: number) => {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.type = kind === 'error' ? 'triangle' : 'sine';
      oscillator.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(0.001, now + start);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + start + duration);
      oscillator.connect(gain);
      gain.connect(ctx.destination);
      oscillator.start(now + start);
      oscillator.stop(now + start + duration + 0.02);
    };
    if (kind === 'success') {
      playNote(523.25, 0, 0.12, 0.08);
      playNote(659.25, 0.09, 0.18, 0.08);
    } else if (kind === 'complete') {
      playNote(523.25, 0, 0.12, 0.08);
      playNote(659.25, 0.1, 0.12, 0.08);
      playNote(783.99, 0.2, 0.24, 0.09);
    } else {
      playNote(240, 0, 0.14, 0.07);
      playNote(195, 0.11, 0.18, 0.07);
    }
  } catch {
    // Audio feedback is optional.
  }
}

export interface SpeechRecognitionHandle {
  supported: boolean;
  start: (onResult: (transcript: string) => void, onError: (message: string) => void, onEnd: () => void) => void;
  stop: () => void;
}

export function createSpeechRecognition(): SpeechRecognitionHandle {
  if (typeof window === 'undefined') return { supported: false, start: () => {}, stop: () => {} };
  const win = window as unknown as {
    SpeechRecognition?: new () => {
      lang: string;
      interimResults: boolean;
      maxAlternatives: number;
      onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
      onerror: ((event: { error: string }) => void) | null;
      onend: (() => void) | null;
      start: () => void;
      stop: () => void;
    };
    webkitSpeechRecognition?: new () => {
      lang: string;
      interimResults: boolean;
      maxAlternatives: number;
      onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
      onerror: ((event: { error: string }) => void) | null;
      onend: (() => void) | null;
      start: () => void;
      stop: () => void;
    };
  };
  const Recognition = win.SpeechRecognition || win.webkitSpeechRecognition;
  if (!Recognition) return { supported: false, start: () => {}, stop: () => {} };
  let activeRec: InstanceType<typeof Recognition> | null = null;
  return {
    supported: true,
    start(onResult, onError, onEnd) {
      try {
        activeRec = new Recognition();
        activeRec.lang = 'en-US';
        activeRec.interimResults = false;
        activeRec.maxAlternatives = 1;
        activeRec.onresult = (event) => onResult(event.results?.[0]?.[0]?.transcript ?? '');
        activeRec.onerror = (event) => onError(event.error || 'speech-error');
        activeRec.onend = onEnd;
        activeRec.start();
      } catch {
        onError('unavailable');
        onEnd();
      }
    },
    stop() {
      try {
        activeRec?.stop();
      } catch {
        // Ignore stop errors.
      }
    },
  };
}
