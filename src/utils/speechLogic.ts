export type StudioVoicePersona = 'female' | 'male';
export type StudioTtsMode = 'word' | 'sentence' | 'slow' | 'scene';

export interface StudioVoiceOption {
  id: StudioVoicePersona;
  labelAr: string;
  shortLabelAr: string;
  descriptionAr: string;
  sampleText: string;
}

export const STUDIO_VOICE_OPTIONS: StudioVoiceOption[] = [
  {
    id: 'female',
    labelAr: 'صوت المذيعة — استوديو احترافي',
    shortLabelAr: 'المذيعة',
    descriptionAr: 'نبرة إنجليزية دافئة وواضحة تحاكي نطقاً طبيعياً.',
    sampleText: 'Welcome back to your English studio session. Listen closely and speak with confidence.',
  },
  {
    id: 'male',
    labelAr: 'صوت المذيع — استوديو احترافي',
    shortLabelAr: 'المذيع',
    descriptionAr: 'نبرة إنجليزية واضحة بإيقاع طبيعي.',
    sampleText: 'Good day, and welcome to your English practice studio. Let us master every phrase clearly.',
  },
];

export function normalizeSpeechText(text: string): string {
  return text.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
}

/** Split at sentence/word boundaries so TTS providers and mobile browsers never truncate long text. */
export function splitSpeechText(text: string, maxLength = 480): string[] {
  const clean = normalizeSpeechText(text);
  if (!clean) return [];
  const limit = Math.max(1, maxLength);
  const sentences = clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [clean];
  const chunks: string[] = [];
  let current = '';

  for (const sentence of sentences) {
    for (const word of sentence.trim().split(/\s+/).filter(Boolean)) {
      if (current && `${current} ${word}`.length > limit) {
        chunks.push(current);
        current = word;
      } else {
        current = current ? `${current} ${word}` : word;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

export function resolveTtsMode(
  text: string,
  explicitMode?: StudioTtsMode,
  requestedRate: number = 1,
): StudioTtsMode {
  if (explicitMode) return explicitMode;
  if (requestedRate < 0.75) return 'slow';
  const wordCount = normalizeSpeechText(text).split(' ').filter(Boolean).length;
  return wordCount <= 2 ? 'word' : 'sentence';
}

export function resolveEffectivePlaybackRate(
  requestedRate: number = 1,
  mode: StudioTtsMode = 'sentence',
): number {
  if (mode === 'slow') return requestedRate <= 0.6 ? 0.92 : 0.98;
  if (requestedRate >= 0.8 && requestedRate <= 1.02) return 1;
  return Math.max(0.75, Math.min(1.25, requestedRate));
}

export function buildClientAudioCacheKey(
  text: string,
  voice: StudioVoicePersona,
  mode: StudioTtsMode,
): string {
  return `${voice}:${mode}:${normalizeSpeechText(text).toLowerCase()}`;
}
