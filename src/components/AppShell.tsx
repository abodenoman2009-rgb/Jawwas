import { Moon, Sun } from 'lucide-react';
import type { ReactNode } from 'react';
import type { AppTab } from '../types';

interface AppShellProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onOpenSavedWords: () => void;
  displayName: string;
  savedCount: number;
  streakDays: number;
  dueReviewCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
  hideChrome?: boolean;
  children: ReactNode;
}

const BOTTOM_TABS: { id: AppTab; icon: string; label: string }[] = [
  { id: 'learn', icon: '✏️', label: 'التعلّم' },
  { id: 'review', icon: '🔄', label: 'المراجعة' },
  { id: 'practice', icon: '🎙️', label: 'التمرين' },
  { id: 'leaderboard', icon: '🏆', label: 'المتصدرون' },
  { id: 'profile', icon: '👤', label: 'الحساب' },
];

export function AppShell({
  activeTab,
  onSelectTab,
  onOpenSavedWords,
  displayName,
  savedCount,
  streakDays,
  dueReviewCount,
  isDark,
  onToggleTheme,
  hideChrome = false,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#f4f5f7] dark:bg-[#121212] text-[#111] dark:text-white transition-colors">
      {/* Top Utility Bar matching Learn_English_81e4e634.html */}
      {!hideChrome && (
        <header className="w-full border-b border-transparent">
          <div className="max-w-5xl mx-auto px-3 sm:px-6 pt-3 pb-1 flex items-center justify-between gap-1.5 sm:gap-2">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
              <button
                type="button"
                onClick={() => onSelectTab('profile')}
                className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[30px] px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-bold flex items-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
              >
                <span aria-hidden="true">👤</span>
                <span className="truncate max-w-[84px] sm:max-w-[160px]">{displayName}</span>
                <span aria-hidden="true">›</span>
              </button>

              <button
                type="button"
                onClick={onOpenSavedWords}
                className="min-w-0 flex-1 max-w-[260px] overflow-hidden bg-[#e6e8ec] dark:bg-[#232323] rounded-[30px] px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-bold flex items-center justify-between gap-1.5 sm:gap-2 whitespace-nowrap hover:opacity-90 transition-opacity"
              >
                <span className="inline-flex items-center gap-1 sm:gap-1.5 min-w-0 truncate">
                  <span aria-hidden="true" className="shrink-0">🔖</span>
                  <span className="truncate">المحفوظة</span>
                </span>
                <span className="tabular-nums text-[#4f8cff] shrink-0">{savedCount}</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div
                aria-label={`سلسلة ${streakDays} يوم`}
                className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[30px] px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-bold text-[#d97706] dark:text-[#ffc400] flex items-center gap-1 whitespace-nowrap tabular-nums shrink-0"
              >
                <span aria-hidden="true">🔥</span>
                <span>{streakDays}</span>
              </div>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'تبديل إلى الوضع الفاتح' : 'تبديل إلى الوضع الداكن'}
                className="w-9 h-9 sm:w-10 sm:h-10 bg-[#e6e8ec] dark:bg-[#232323] rounded-full grid place-items-center text-[#111] dark:text-white hover:opacity-90 transition-opacity shrink-0"
              >
                {isDark ? (
                  <Sun className="w-4 h-4 text-[#ffc400]" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4 text-[#1d4e7a]" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-3.5 sm:px-6 pt-3 pb-24">
        {children}
      </main>

      {/* Bottom 5-Tab Navigation Bar (.nav) */}
      {!hideChrome && (
        <nav
          aria-label="التنقل الرئيسي"
          className="fixed bottom-0 inset-x-0 z-30 bg-[#f4f5f7]/95 dark:bg-[#121212]/95 backdrop-blur border-t border-[#c9ccd2] dark:border-[#3a3a3c]"
        >
          <div className="max-w-[540px] mx-auto flex items-center py-1.5 px-2">
            {BOTTOM_TABS.map((item) => {
              const isActive = activeTab === item.id;
              const badge =
                item.id === 'review' && dueReviewCount > 0 ? ` (${dueReviewCount})` : '';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex-1 py-1 flex flex-col items-center gap-0.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#2b8be0] dark:text-[#4f8cff]'
                      : 'text-[#666] dark:text-[#8a8a8f] hover:text-[#111] dark:hover:text-white'
                  }`}
                >
                  <i className="not-italic text-xl leading-tight" aria-hidden="true">
                    {item.icon}
                  </i>
                  <span>
                    {item.label}
                    {badge}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
