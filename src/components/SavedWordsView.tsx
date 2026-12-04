import { Trash2, Volume2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { CEFRLevel, SavedWordEntry } from '../types';
import { playEnglishAudio } from '../utils/speech';
import { StudioVoiceToggle } from './StudioVoiceToggle';

interface SavedWordsViewProps {
  savedWords: SavedWordEntry[];
  onRemoveWord: (word: string) => void;
  onBack: () => void;
}

const LEVELS: Array<'all' | CEFRLevel> = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export function SavedWordsView({ savedWords, onRemoveWord, onBack }: SavedWordsViewProps) {
  const [levelFilter, setLevelFilter] = useState<'all' | CEFRLevel>('all');

  const filtered = useMemo(() => {
    if (levelFilter === 'all') return savedWords;
    return savedWords.filter((w) => w.level === levelFilter);
  }, [savedWords, levelFilter]);

  return (
    <div className="max-w-[560px] mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="العودة"
            className="w-10 h-10 rounded-full grid place-items-center text-2xl bg-[#e6e8ec] dark:bg-[#232323] text-[#111] dark:text-white hover:opacity-90"
          >
            ‹
          </button>
          <h1 className="text-xl font-bold text-[#111] dark:text-white">
            الكلمات المحفوظة ({savedWords.length})
          </h1>
        </div>
        <StudioVoiceToggle />
      </div>

      {savedWords.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                levelFilter === lvl
                  ? 'bg-[#2b8be0] text-white'
                  : 'bg-[#e6e8ec] dark:bg-[#232323] text-[#666] dark:text-[#8a8a8f]'
              }`}
            >
              {lvl === 'all' ? 'الكل' : lvl}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="bg-[#e6e8ec] dark:bg-[#232323] rounded-2xl p-8 text-center text-sm text-[#666] dark:text-[#8a8a8f]">
          {savedWords.length === 0
            ? 'لا توجد كلمات محفوظة بعد. اضغط على أيقونة 🏷️ داخل أي بطاقة لحفظ الكلمة هنا.'
            : 'لا توجد كلمات محفوظة في هذا المستوى حالياً.'}
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((entry) => (
            <div
              key={entry.word}
              className="bg-[#e6e8ec] dark:bg-[#232323] rounded-2xl px-4 py-3.5 flex items-center justify-between gap-4 font-bold"
            >
              <div className="flex items-center gap-3 min-w-0">
                {entry.emoji && <span aria-hidden="true">{entry.emoji}</span>}
                <span className="font-en text-base text-[#111] dark:text-white truncate">
                  {entry.word}
                </span>
                {entry.level && (
                  <span className="px-2 py-0.5 rounded-full bg-white/80 dark:bg-[#121212] text-[10px] text-[#4f8cff] shrink-0">
                    {entry.level}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[#4f8cff] text-sm sm:text-base">{entry.translationAr}</span>
                <button
                  type="button"
                  onClick={() => playEnglishAudio(entry.word, { rate: 0.85 })}
                  aria-label={`استمع لكلمة ${entry.word}`}
                  className="p-2 text-[#4f8cff] hover:opacity-80"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveWord(entry.word)}
                  aria-label={`حذف ${entry.word}`}
                  className="p-2 text-[#666] dark:text-[#8a8a8f] hover:text-[#ff453a]"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
