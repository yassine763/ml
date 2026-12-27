import React from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { CourseChapter, LanguageMode } from '../types/course';
import { TOTAL_SECTION_COUNT } from '../data/courseContent';

interface CourseSidebarProps {
  chapters: CourseChapter[];
  activeSectionId: string;
  completedIds: string[];
  lang: LanguageMode;
  onSelectSection: (sectionId: string) => void;
  onToggleComplete: (sectionId: string) => void;
  onResetProgress: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const CourseSidebar: React.FC<CourseSidebarProps> = ({
  chapters,
  activeSectionId,
  completedIds,
  lang,
  onSelectSection,
  onToggleComplete,
  onResetProgress,
  mobileOpen,
  onCloseMobile,
}) => {
  const completedCount = completedIds.length;
  const overallPct = Math.round((completedCount / TOTAL_SECTION_COUNT) * 100);
  const completedSet = new Set(completedIds);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white dark:bg-[#0a1a27] border-r border-slate-200 dark:border-slate-800">
      {/* Progress Summary */}
      <div className="p-5 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            {lang === 'ar' ? 'تقدّم قراءة الدرس' : 'Progression du cours'}
          </span>
          <span className="text-sm font-mono font-bold text-teal-700 dark:text-emerald-400 tabular-nums">
            {overallPct}%
          </span>
        </div>

        <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            style={{ width: `${overallPct}%` }}
            className="h-full bg-teal-600 dark:bg-emerald-400 rounded-full transition-all duration-300"
          />
        </div>

        <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
          <span>
            {completedCount} / {TOTAL_SECTION_COUNT}{' '}
            {lang === 'ar' ? 'فقرة مكتملة' : 'sections comprises'}
          </span>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-navy-900 dark:hover:text-white cursor-pointer transition-colors"
              title={lang === 'ar' ? 'إعادة التقدّم إلى 0%' : 'Réinitialiser la progression'}
            >
              <RotateCcw className="w-3 h-3" />
              <span>{lang === 'ar' ? 'تصفير' : 'Réinit.'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Chapter Navigation List */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {chapters.map((chapter) => {
          const chDone = chapter.sections.filter((s) => completedSet.has(s.id)).length;
          const chTotal = chapter.sections.length;
          const chPct = Math.round((chDone / chTotal) * 100);

          return (
            <div key={chapter.id}>
              <div className="px-2 mb-2 flex items-center justify-between gap-2">
                <a
                  href={`#${chapter.id}`}
                  onClick={() => onCloseMobile()}
                  className="text-xs font-bold text-navy-900 dark:text-slate-100 hover:text-teal-700 dark:hover:text-emerald-400 transition-colors truncate"
                >
                  {chapter.number}. {lang === 'ar' ? chapter.shortTitle.ar : chapter.shortTitle.fr}
                </a>
                <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 tabular-nums shrink-0">
                  {chPct}%
                </span>
              </div>

              <div className="space-y-0.5">
                {chapter.sections.map((section) => {
                  const isActive = section.id === activeSectionId;
                  const isDone = completedSet.has(section.id);

                  return (
                    <div
                      key={section.id}
                      className={`group flex items-start gap-2 rounded-lg px-2 py-2 transition-colors ${
                        isActive
                          ? 'bg-teal-50/90 dark:bg-teal-900/35'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleComplete(section.id)}
                        aria-label={
                          isDone
                            ? `Retirer ${section.number} des sections comprises`
                            : `Marquer ${section.number} comme comprise`
                        }
                        className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                          isDone
                            ? 'bg-teal-600 dark:bg-emerald-500 border-teal-600 dark:border-emerald-500 text-white'
                            : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-[#07131d] hover:border-teal-600 dark:hover:border-emerald-400'
                        }`}
                      >
                        {isDone && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectSection(section.id);
                          onCloseMobile();
                        }}
                        className={`flex-1 text-left text-xs leading-snug cursor-pointer min-w-0 ${
                          isActive
                            ? 'font-semibold text-teal-700 dark:text-emerald-300'
                            : isDone
                            ? 'text-slate-500 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
                            : 'text-slate-700 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white'
                        }`}
                      >
                        <span className="font-mono text-[11px] opacity-70 mr-1.5 tabular-nums">
                          {section.number}
                        </span>
                        <span className={lang === 'ar' ? 'font-arabic-prose' : ''}>
                          {lang === 'ar' ? section.title.ar : section.title.fr}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 sticky top-16 h-[calc(100vh-4rem)]">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-navy-950/50 backdrop-blur-[1px]"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-80 max-w-[88vw] h-full shadow-2xl flex flex-col bg-white dark:bg-[#0a1a27]">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <span className="text-sm font-bold text-navy-900 dark:text-slate-100">
                {lang === 'ar' ? 'فهرس الدرس والتقدّم' : 'Sommaire du cours'}
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Fermer le menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0">{sidebarContent}</div>
          </div>
        </div>
      )}
    </>
  );
};
