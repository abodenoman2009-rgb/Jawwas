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
    descriptionAr: 'نبرة إنجليزية دافئة وواضحة تحاكي المذيعات المحترفات في الاستوديوهات الإعلامية.',
    sampleText: 'Welcome back to your English studio session. Listen closely and speak with confidence.',
  },
  {
    id: 'male',
    labelAr: 'صوت المذيع — استوديو احترافي',
    shortLabelAr: 'المذيع',
    descriptionAr: 'نبرة إنجليزية رخيمة وموزونة بجودة البث الإذاعي النقي.',
    sampleText: 'Good day, and welcome to your English practice studio. Let us master every phrase clearly.',
  },
];

export function normalizeSpeechText(text: string): string {
  return text
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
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
  if (mode === 'slow') {
    if (requestedRate <= 0.6) return 0.92;
    return 0.98;
  }
  // Standard callers previously used 0.85 to compensate for rushed robotic browser TTS.
  // Keep 0.85..1.0 at natural 1.0 studio cadence so pitch and timbre stay authentic.
  if (requestedRate >= 0.8 && requestedRate <= 1.02) {
    return 1.0;
  }
  return Math.max(0.75, Math.min(1.25, requestedRate));
}

export function buildClientAudioCacheKey(
  text: string,
  voice: StudioVoicePersona,
  mode: StudioTtsMode,
): string {
  return `${voice}:${mode}:${normalizeSpeechText(text).toLowerCase()}`;
}
