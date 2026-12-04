import { CheckCircle2, Play } from 'lucide-react';
import type { CustomExerciseItem, Lesson, Unit } from '../types';

interface PracticeHubViewProps {
  units: Unit[];
  completedLessonIds: string[];
  customExercises: CustomExerciseItem[];
  onStartLesson: (lesson: Lesson) => void;
  onStartCustomPractice: (unitId: string, items: CustomExerciseItem[]) => void;
}

export function PracticeHubView({
  units,
  completedLessonIds,
  customExercises,
  onStartLesson,
  onStartCustomPractice,
}: PracticeHubViewProps) {
  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h1 className="text-xl sm:text-2xl font-bold text-[#111] dark:text-white">
          التمارين التفاعلية الشاملة
        </h1>
        <p className="text-sm text-[#666] dark:text-[#8a8a8f]">
          تدرّب على الاختيار من متعدد، الاستماع، الترتيب، الترجمة، النطق، والمطابقة.
        </p>
      </div>

      <div className="space-y-4">
        {units.map((unit) => {
          const unitCustom = customExercises.filter((c) => c.unitId === unit.id);
          return (
            <section
              key={unit.id}
              className="bg-[#e6e8ec] dark:bg-[#232323] rounded-[24px] p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#666] dark:text-[#8a8a8f]">
                    المستوى {unit.level} · الوحدة {String(unit.orderNo).padStart(2, '0')}
                  </div>
                  <h2 className="text-lg font-bold text-[#111] dark:text-white">
                    {unit.titleAr}{' '}
                    <span className="font-en text-sm font-medium text-[#666] dark:text-[#8a8a8f]">
                      {unit.title}
                    </span>
                  </h2>
                </div>

                {unitCustom.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onStartCustomPractice(unit.id, unitCustom)}
                    className="px-3.5 py-2 rounded-full bg-[#4f8cff] text-white text-xs font-bold"
                  >
                    تمارينك المخصّصة ({unitCustom.length})
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {unit.lessons.map((lesson) => {
                  const done = completedLessonIds.includes(lesson.id);
                  return (
                    <div
                      key={lesson.id}
                      className="bg-white/85 dark:bg-[#121212] rounded-2xl p-4 flex items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm sm:text-base font-bold text-[#111] dark:text-white">
                            {lesson.titleAr}
                          </h3>
                          {done && (
                            <CheckCircle2
                              className="w-4 h-4 text-[#34c759] shrink-0"
                              aria-label="مكتمل"
                            />
                          )}
                        </div>
                        <p className="text-xs text-[#666] dark:text-[#8a8a8f] tabular-nums">
                          {lesson.exercises.length} تمارين ·{' '}
                          <span dir="ltr" className="inline-block">
                            +{lesson.xpReward} XP
                          </span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onStartLesson(lesson)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2b8be0] text-white text-xs font-bold hover:opacity-90 shrink-0"
                      >
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        {done ? 'إعادة' : 'ابدأ'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
