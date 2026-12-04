import { Award, CheckCircle2, Flame, Lock, RefreshCw, Trophy } from 'lucide-react';
import { ACHIEVEMENT_BADGES } from '../data/curriculum';
import type { LeaderboardLearner } from '../types';

interface LeaderboardViewProps {
  entries: LeaderboardLearner[];
  earnedBadges: string[];
  isSignedIn: boolean;
  isLoading: boolean;
  onRefresh: () => void;
}

export function LeaderboardView({
  entries,
  earnedBadges,
  isSignedIn,
  isLoading,
  onRefresh,
}: LeaderboardViewProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-bold text-[#111] dark:text-white">
              لوحة المتصدرين الأسبوعية
            </h1>
            <p className="text-sm text-[#666] dark:text-[#8a8a8f]">
              تُرتَّب المراكز حسب نقاط الخبرة المكتسبة هذا الأسبوع.
            </p>
          </div>

          {isSignedIn && (
            <button
              type="button"
              disabled={isLoading}
              onClick={onRefresh}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#e6e8ec] dark:bg-[#232323] text-[#111] dark:text-white text-xs font-bold rounded-full hover:opacity-90 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
              تحديث الترتيب
            </button>
          )}
        </div>

        <section className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[24px] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#c9ccd2] dark:border-[#3a3a3c] text-xs text-[#666] dark:text-[#8a8a8f]">
                <th className="py-3 px-4 text-start font-semibold">المركز</th>
                <th className="py-3 px-4 text-start font-semibold">المتعلّم</th>
                <th className="py-3 px-4 text-start font-semibold">المستوى</th>
                <th className="py-3 px-4 text-start font-semibold">السلسلة</th>
                <th className="py-3 px-4 text-end font-semibold">النقاط</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c9ccd2]/50 dark:divide-[#3a3a3c]/60">
              {entries.map((learner, index) => {
                const rank = index + 1;
                return (
                  <tr
                    key={learner.uid}
                    className={
                      learner.isCurrentUser ? 'bg-[#4f8cff]/15' : ''
                    }
                  >
                    <td className="py-3.5 px-4 font-mono-tabular font-bold text-[#111] dark:text-white">
                      {rank <= 3 ? (
                        <span className="inline-flex items-center gap-1.5 text-[#d97706] dark:text-[#ffc400]">
                          <Trophy className="w-4 h-4" aria-hidden="true" />
                          {rank}
                        </span>
                      ) : (
                        rank
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#111] dark:text-white">
                      {learner.displayName}
                      {learner.isCurrentUser && (
                        <span className="ms-2 text-xs font-bold text-[#4f8cff]">(أنت)</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-[#666] dark:text-[#8a8a8f]">{learner.level}</td>
                    <td className="py-3.5 px-4 tabular-nums text-[#111] dark:text-white">
                      <span className="inline-flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5 text-[#ffc400]" aria-hidden="true" />
                        {learner.streakDays} يوم
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-end font-mono-tabular font-bold text-[#4f8cff]">
                      <span dir="ltr">{learner.weeklyXp} XP</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      </div>

      {/* Achievements Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#111] dark:text-white">الشارات والإنجازات</h2>
          <span className="text-xs font-bold text-[#4f8cff] tabular-nums">
            {earnedBadges.length} / {ACHIEVEMENT_BADGES.length} مفتوحة
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {ACHIEVEMENT_BADGES.map((badge) => {
            const unlocked = earnedBadges.includes(badge.id);
            return (
              <article
                key={badge.id}
                className={`bg-[#e6e8ec] dark:bg-[#232323] rounded-2xl p-4 space-y-2 border ${
                  unlocked
                    ? 'border-[#34c759]/60'
                    : 'border-transparent'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Award
                      className={`w-5 h-5 ${unlocked ? 'text-[#ffc400]' : 'text-[#8a8a8f]'}`}
                      aria-hidden="true"
                    />
                    <h3 className="text-sm font-bold text-[#111] dark:text-white">
                      {badge.titleAr}
                    </h3>
                  </div>
                  {unlocked ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#34c759]">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      مفتوح
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-[#666] dark:text-[#8a8a8f]">
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                      مقفل
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#666] dark:text-[#8a8a8f] leading-relaxed">
                  {badge.descriptionAr}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
