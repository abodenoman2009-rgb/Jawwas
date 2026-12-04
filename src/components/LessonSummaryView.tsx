import { Award, CheckCircle2, Flame, Sparkles } from 'lucide-react';
import { ACHIEVEMENT_BADGES } from '../data/curriculum';

interface LessonSummaryViewProps {
  lessonTitleAr: string;
  xpEarned: number;
  correctCount: number;
  totalCount: number;
  streakDays: number;
  newlyEarnedBadgeIds: string[];
  onContinue: () => void;
}

export function LessonSummaryView({
  lessonTitleAr,
  xpEarned,
  correctCount,
  totalCount,
  streakDays,
  newlyEarnedBadgeIds,
  onContinue,
}: LessonSummaryViewProps) {
  const accuracy =
    totalCount > 0 ? Math.min(100, Math.round((correctCount / totalCount) * 100)) : 100;
  const unlockedBadges = ACHIEVEMENT_BADGES.filter((b) =>
    newlyEarnedBadgeIds.includes(b.id),
  );

  return (
    <div className="max-w-[500px] mx-auto my-6 bg-[#e6e8ec] dark:bg-[#232323] rounded-[28px] p-8 text-center space-y-6">
      <div className="text-[76px] leading-none" aria-hidden="true">
        🎉
      </div>

      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#34c759]">
          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          <span>اكتمل التمرين بنجاح</span>
        </div>
        <h2 className="text-2xl font-extrabold text-[#111] dark:text-white">{lessonTitleAr}</h2>
        <div className="text-3xl text-[#ffc400] tracking-wider" aria-hidden="true">
          ★★★
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#c9ccd2] dark:border-[#3a3a3c]">
        <div className="space-y-1">
          <p className="text-xs text-[#666] dark:text-[#8a8a8f]">النقاط</p>
          <p className="text-lg font-extrabold text-[#4f8cff] tabular-nums inline-flex items-center justify-center gap-1">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span dir="ltr">+{xpEarned} XP</span>
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-[#666] dark:text-[#8a8a8f]">الدقة</p>
          <p className="text-lg font-extrabold text-[#111] dark:text-white tabular-nums">
            {accuracy}%
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-[#666] dark:text-[#8a8a8f]">السلسلة</p>
          <p className="text-lg font-extrabold text-[#ffc400] tabular-nums inline-flex items-center justify-center gap-1">
            <Flame className="w-4 h-4" aria-hidden="true" />
            {streakDays} يوم
          </p>
        </div>
      </div>

      {unlockedBadges.length > 0 && (
        <div className="bg-[#34c759]/15 rounded-2xl p-4 text-start space-y-1.5">
          <p className="text-xs font-bold text-[#34c759] inline-flex items-center gap-1.5">
            <Award className="w-4 h-4" aria-hidden="true" />
            شارات جديدة مفتوحة:
          </p>
          {unlockedBadges.map((b) => (
            <p key={b.id} className="text-sm font-bold text-[#111] dark:text-white">
              {b.titleAr}
            </p>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={onContinue}
        className="w-full py-4 bg-[#4f8cff] text-white text-lg font-extrabold rounded-[40px] hover:opacity-95 transition-opacity"
      >
        Continue
      </button>
    </div>
  );
}
