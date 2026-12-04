import { Mic } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  getVoicePersona,
  setVoicePersona,
  subscribeVoicePersona,
  type StudioVoicePersona,
} from '../utils/speech';

interface StudioVoiceToggleProps {
  onVoiceChanged?: (voice: StudioVoicePersona) => void;
}

export function StudioVoiceToggle({ onVoiceChanged }: StudioVoiceToggleProps) {
  const [voice, setVoice] = useState<StudioVoicePersona>(() => getVoicePersona());

  useEffect(() => {
    return subscribeVoicePersona(setVoice);
  }, []);

  const handleSelect = (next: StudioVoicePersona) => {
    if (next === voice) return;
    setVoicePersona(next);
    onVoiceChanged?.(next);
  };

  return (
    <div
      className="inline-flex items-center gap-1 rounded-full bg-[#e6e8ec] dark:bg-[#232323] p-1"
      role="group"
      aria-label="اختيار صوت الاستوديو"
    >
      <span className="px-1.5 text-[#4f8cff]" aria-hidden="true">
        <Mic className="w-3.5 h-3.5" />
      </span>
      <button
        type="button"
        onClick={() => handleSelect('female')}
        aria-pressed={voice === 'female'}
        className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors whitespace-nowrap ${
          voice === 'female'
            ? 'bg-[#2b8be0] text-white'
            : 'text-[#666] dark:text-[#8a8a8f] hover:text-[#111] dark:hover:text-white'
        }`}
      >
        المذيعة
      </button>
      <button
        type="button"
        onClick={() => handleSelect('male')}
        aria-pressed={voice === 'male'}
        className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors whitespace-nowrap ${
          voice === 'male'
            ? 'bg-[#2b8be0] text-white'
            : 'text-[#666] dark:text-[#8a8a8f] hover:text-[#111] dark:hover:text-white'
        }`}
      >
        المذيع
      </button>
    </div>
  );
}
