import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';
import express, { type Request, type Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  AudioLruCache,
  ConcurrencyLimiter,
  VOICE_PROFILES,
  buildBroadcastSpeechSpec,
  buildCacheKey,
  isValidWavBuffer,
  validateTtsRequest,
} from './server/ttsHelper.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const DISK_CACHE_DIR = path.resolve(__dirname, '.cache', 'tts');

try {
  fs.mkdirSync(DISK_CACHE_DIR, { recursive: true });
} catch {
  // Non-fatal if cache directory cannot be created
}

// Single module-scope Gemini TTS client configured for v1beta per SDK requirements.
const ttsAi = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

const audioCache = new AudioLruCache<Buffer>(400);
const inFlightRequests = new Map<string, Promise<Buffer | null>>();
const ttsLimiter = new ConcurrencyLimiter(2);

let liteQuotaCooldownUntil = 0;
let flashQuotaCooldownUntil = 0;

function getDiskCachePath(cacheKey: string): string {
  const hash = crypto.createHash('sha256').update(cacheKey).digest('hex').slice(0, 32);
  return path.join(DISK_CACHE_DIR, `${hash}.wav`);
}

function readDiskCache(cacheKey: string): Buffer | undefined {
  try {
    const filePath = getDiskCachePath(cacheKey);
    if (!fs.existsSync(filePath)) return undefined;
    const data = fs.readFileSync(filePath);
    if (isValidWavBuffer(data)) return data;
    return undefined;
  } catch {
    return undefined;
  }
}

function writeDiskCache(cacheKey: string, wav: Buffer): void {
  try {
    const filePath = getDiskCachePath(cacheKey);
    fs.writeFileSync(filePath, wav);
  } catch {
    // Ignore disk cache write errors
  }
}

function isQuotaExceededError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const record = err as { status?: number; message?: string };
  if (record.status === 429) return true;
  const msg = String(record.message ?? '').toLowerCase();
  return msg.includes('429') || msg.includes('resource_exhausted') || msg.includes('quota');
}

function isRetryableError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  if (isQuotaExceededError(err)) return false;
  const record = err as { status?: number; message?: string };
  if (typeof record.status === 'number' && record.status >= 500) return true;
  const msg = String(record.message ?? '').toLowerCase();
  return (
    msg.includes('503') ||
    msg.includes('timeout') ||
    msg.includes('econnreset') ||
    msg.includes('empty_audio_response')
  );
}

async function callGeminiTtsModel(
  model: 'gemini-3.8-flash-lite-tts' | 'gemini-3.8-flash-tts',
  text: string,
  voice: 'female' | 'male',
  mode: 'word' | 'sentence' | 'slow' | 'scene',
): Promise<Buffer> {
  if (!ttsAi) {
    throw new Error('TTS_UNCONFIGURED');
  }

  const spec = buildBroadcastSpeechSpec({ text, voice, mode }, model);

  const invokeOnce = (): Promise<Buffer> =>
    ttsLimiter.run(async () => {
      const response = await ttsAi.models.generateContent({
        model: spec.model,
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: spec.text,
                speechMetadata: {
                  style: spec.style,
                },
              } as unknown as { text: string },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: spec.prebuiltVoiceName,
              },
            },
          },
        },
      });

      const parts = response.candidates?.[0]?.content?.parts ?? [];
      for (const part of parts) {
        const base64Audio = part?.inlineData?.data;
        if (base64Audio) {
          const wavBuffer = Buffer.from(base64Audio, 'base64');
          if (!isValidWavBuffer(wavBuffer)) {
            throw new Error('INVALID_WAV_AUDIO');
          }
          return wavBuffer;
        }
      }
      throw new Error('EMPTY_AUDIO_RESPONSE');
    });

  let lastErr: unknown;
  for (let attempt = 0; attempt <= 1; attempt++) {
    try {
      return await invokeOnce();
    } catch (err) {
      lastErr = err;
      if (attempt === 0 && isRetryableError(err)) {
        await new Promise((resolve) => setTimeout(resolve, 400));
        continue;
      }
      break;
    }
  }
  throw lastErr;
}

async function synthesizeStudioWavWithFallback(
  text: string,
  voice: 'female' | 'male',
  mode: 'word' | 'sentence' | 'slow' | 'scene',
): Promise<Buffer | null> {
  const now = Date.now();
  const candidates: Array<'gemini-3.8-flash-lite-tts' | 'gemini-3.8-flash-tts'> = [];
  if (now >= liteQuotaCooldownUntil) candidates.push('gemini-3.8-flash-lite-tts');
  if (now >= flashQuotaCooldownUntil) candidates.push('gemini-3.8-flash-tts');

  if (candidates.length === 0) {
    return null;
  }

  let lastErr: unknown;
  for (const model of candidates) {
    try {
      return await callGeminiTtsModel(model, text, voice, mode);
    } catch (err) {
      lastErr = err;
      if (isQuotaExceededError(err)) {
        const cooldownMs = 5 * 60_000;
        if (model === 'gemini-3.8-flash-lite-tts') {
          liteQuotaCooldownUntil = Date.now() + cooldownMs;
        } else {
          flashQuotaCooldownUntil = Date.now() + cooldownMs;
        }
        continue;
      }
      throw err;
    }
  }

  if (lastErr && isQuotaExceededError(lastErr)) {
    return null;
  }
  throw lastErr;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      studioTtsReady: Boolean(ttsAi),
      cachedClips: audioCache.size,
    });
  });

  app.get('/api/tts/voices', (_req: Request, res: Response) => {
    res.json({
      voices: [VOICE_PROFILES.female, VOICE_PROFILES.male],
    });
  });

  app.post('/api/tts', async (req: Request, res: Response) => {
    const parsed = validateTtsRequest(req.body);
    if (!parsed.ok) {
      res.status(400).json({ error: parsed.error });
      return;
    }

    if (!ttsAi) {
      res.json({ fallback: true, reason: 'unconfigured' });
      return;
    }

    const reqData = parsed.value;
    const cacheKey = buildCacheKey(reqData);

    const memCached = audioCache.get(cacheKey);
    if (memCached) {
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Content-Length', String(memCached.length));
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('X-Audio-Source', 'studio-cache');
      res.send(memCached);
      return;
    }

    const diskCached = readDiskCache(cacheKey);
    if (diskCached) {
      audioCache.set(cacheKey, diskCached);
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Content-Length', String(diskCached.length));
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('X-Audio-Source', 'studio-disk-cache');
      res.send(diskCached);
      return;
    }

    try {
      let pending = inFlightRequests.get(cacheKey);
      if (!pending) {
        pending = synthesizeStudioWavWithFallback(reqData.text, reqData.voice, reqData.mode).then(
          (wav) => {
            if (wav) {
              audioCache.set(cacheKey, wav);
              writeDiskCache(cacheKey, wav);
            }
            return wav;
          },
        );
        inFlightRequests.set(cacheKey, pending);
      }

      const wavBuffer = await pending.finally(() => {
        if (inFlightRequests.get(cacheKey) === pending) {
          inFlightRequests.delete(cacheKey);
        }
      });

      if (!wavBuffer) {
        res.setHeader('X-Audio-Source', 'quota-fallback');
        res.json({ fallback: true, reason: 'quota_exceeded' });
        return;
      }

      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Content-Length', String(wavBuffer.length));
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('X-Audio-Source', 'studio-tts');
      res.send(wavBuffer);
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'unknown_tts_error';
      console.warn(`Studio TTS synthesis failed (${reqData.voice}/${reqData.mode}): ${reason}`);
      res.status(502).json({ error: 'Unable to synthesize studio speech right now.' });
    }
  });

  app.use('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Catlangu studio server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
