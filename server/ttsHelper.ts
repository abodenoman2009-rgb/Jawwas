export type VoicePersona = 'female' | 'male';
export type TtsMode = 'word' | 'sentence' | 'slow' | 'scene';

export interface VoiceProfileInfo {
  id: VoicePersona;
  prebuiltVoiceName: 'Kore' | 'Charon';
  labelAr: string;
  shortLabelAr: string;
  descriptionAr: string;
  sampleText: string;
}

export const VOICE_PROFILES: Record<VoicePersona, VoiceProfileInfo> = {
  female: {
    id: 'female',
    prebuiltVoiceName: 'Kore',
    labelAr: 'صوت المذيعة — استوديو احترافي',
    shortLabelAr: 'صوت المذيعة',
    descriptionAr: 'نبرة إنجليزية دافئة وواضحة بمخارج حروف نقية تحاكي مذيعات الاستوديوهات الإعلامية.',
    sampleText: 'Welcome back to your English studio session. Listen closely and speak with confidence.',
  },
  male: {
    id: 'male',
    prebuiltVoiceName: 'Charon',
    labelAr: 'صوت المذيع — استوديو احترافي',
    shortLabelAr: 'صوت المذيع',
    descriptionAr: 'نبرة إنجليزية رخيمة وهادئة بإيقاع إذاعي طبيعي خالٍ من التقطيع.',
    sampleText: 'Good day, and welcome to your English practice studio. Let us master every phrase clearly.',
  },
};

export interface ValidatedTtsRequest {
  text: string;
  voice: VoicePersona;
  mode: TtsMode;
}

export type TtsValidationResult =
  | { ok: true; value: ValidatedTtsRequest }
  | { ok: false; error: string };

const MAX_TEXT_LENGTH = 600;

export function sanitizeSpeechText(raw: string): string {
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function validateTtsRequest(body: unknown): TtsValidationResult {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'Request body must be a JSON object.' };
  }

  const record = body as Record<string, unknown>;
  if (typeof record.text !== 'string') {
    return { ok: false, error: 'Field "text" must be a non-empty string.' };
  }

  const cleanText = sanitizeSpeechText(record.text);
  if (!cleanText || cleanText.length > MAX_TEXT_LENGTH) {
    return {
      ok: false,
      error: `Field "text" must be between 1 and ${MAX_TEXT_LENGTH} characters.`,
    };
  }

  let voice: VoicePersona = 'female';
  if (record.voice !== undefined) {
    if (record.voice !== 'female' && record.voice !== 'male') {
      return { ok: false, error: 'Field "voice" must be "female" or "male".' };
    }
    voice = record.voice;
  }

  let mode: TtsMode;
  if (record.mode !== undefined) {
    if (
      record.mode !== 'word' &&
      record.mode !== 'sentence' &&
      record.mode !== 'slow' &&
      record.mode !== 'scene'
    ) {
      return {
        ok: false,
        error: 'Field "mode" must be one of "word", "sentence", "slow", or "scene".',
      };
    }
    mode = record.mode;
  } else {
    const wordCount = cleanText.split(' ').filter(Boolean).length;
    mode = wordCount <= 2 ? 'word' : 'sentence';
  }

  return {
    ok: true,
    value: {
      text: cleanText,
      voice,
      mode,
    },
  };
}

export function buildBroadcastSpeechSpec(
  req: ValidatedTtsRequest,
  model: 'gemini-3.8-flash-lite-tts' | 'gemini-3.8-flash-tts' = 'gemini-3.8-flash-lite-tts',
): {
  model: 'gemini-3.8-flash-lite-tts' | 'gemini-3.8-flash-tts';
  prebuiltVoiceName: 'Kore' | 'Charon';
  style: string;
  text: string;
} {
  const profile = VOICE_PROFILES[req.voice];
  const styleByMode: Record<TtsMode, string> = {
    word: 'Warm, authentic human English broadcast anchor in an acoustic studio. Pronounce with crystal-clear articulation, natural breath resonance, and zero synthetic cadence.',
    sentence:
      'Professional English television and radio studio broadcaster. Warm, relaxed human voice with natural phrasing, smooth cadence, and crisp studio clarity.',
    slow: 'Warm human English studio broadcaster speaking gently at a calm, measured, learner-friendly pace with full articulation and natural human intonation.',
    scene:
      'Engaging, natural English studio narrator delivering real-world dialogue with warmth, clarity, and broadcast-grade microphone presence.',
  };

  return {
    model,
    prebuiltVoiceName: profile.prebuiltVoiceName,
    style: styleByMode[req.mode],
    text: req.text,
  };
}

export function buildCacheKey(req: ValidatedTtsRequest): string {
  return `${req.voice}:${req.mode}:${req.text.toLowerCase()}`;
}

export function isValidWavBuffer(bytes: Uint8Array): boolean {
  if (bytes.length < 44) return false;
  // ASCII 'RIFF' (0..3) and 'WAVE' (8..11)
  return (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x41 &&
    bytes[10] === 0x56 &&
    bytes[11] === 0x45
  );
}

export class AudioLruCache<T> {
  private readonly maxEntries: number;
  private readonly store = new Map<string, T>();

  constructor(maxEntries = 350) {
    this.maxEntries = Math.max(10, maxEntries);
  }

  get(key: string): T | undefined {
    const existing = this.store.get(key);
    if (existing === undefined) return undefined;
    // Refresh LRU recency
    this.store.delete(key);
    this.store.set(key, existing);
    return existing;
  }

  set(key: string, value: T): void {
    if (this.store.has(key)) {
      this.store.delete(key);
    } else if (this.store.size >= this.maxEntries) {
      const oldestKey = this.store.keys().next().value;
      if (oldestKey !== undefined) {
        this.store.delete(oldestKey);
      }
    }
    this.store.set(key, value);
  }

  get size(): number {
    return this.store.size;
  }

  clear(): void {
    this.store.clear();
  }
}

export class ConcurrencyLimiter {
  private readonly maxConcurrent: number;
  private activeCount = 0;
  private readonly queue: Array<() => void> = [];

  constructor(maxConcurrent = 2) {
    this.maxConcurrent = Math.max(1, maxConcurrent);
  }

  async run<T>(task: () => Promise<T>): Promise<T> {
    if (this.activeCount >= this.maxConcurrent) {
      await new Promise<void>((resolve) => {
        this.queue.push(resolve);
      });
    }
    this.activeCount += 1;
    try {
      return await task();
    } finally {
      this.activeCount -= 1;
      const next = this.queue.shift();
      if (next) next();
    }
  }
}

