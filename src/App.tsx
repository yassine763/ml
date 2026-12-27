import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Languages, Menu, Moon, Sun } from 'lucide-react';
import { ALL_SECTIONS, COURSE_CHAPTERS, TOTAL_SECTION_COUNT } from './data/courseContent';
import { LanguageMode } from './types/course';
import { CourseSidebar } from './components/CourseSidebar';
import { SectionView } from './components/SectionView';
import { useTheme } from './context/ThemeContext';

const STORAGE_COMPLETED_KEY = 'ml_course_completed_sections_v1';
const STORAGE_LANG_KEY = 'ml_course_lang_mode_v1';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const [lang, setLang] = useState<LanguageMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'fr' || saved === 'ar' || saved === 'both') return saved;
    } catch {
      // ignore storage errors
    }
    return 'both';
  });

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_COMPLETED_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [activeSectionId, setActiveSectionId] = useState<string>(
    COURSE_CHAPTERS[0].sections[0].id
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Persist language & completion progress
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore
    }
  }, [completedIds]);

  // Track active section while scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.getAttribute('data-section-id');
          if (id) setActiveSectionId(id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.01 }
    );

    ALL_SECTIONS.forEach(({ sectionId }) => {
      const el = document.getElementById(sectionId);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const overallPct = useMemo(
    () => Math.round((completedIds.length / TOTAL_SECTION_COUNT) * 100),
    [completedIds]
  );

  const toggleComplete = (sectionId: string) => {
    setCompletedIds((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const resetProgress = () => setCompletedIds([]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSectionId(sectionId);
    }
  };

  const toggleQuickLanguage = () => {
    setLang((prev) => (prev === 'fr' ? 'ar' : prev === 'ar' ? 'both' : 'fr'));
  };

  const completedSet = new Set(completedIds);
  const showFr = lang === 'fr' || lang === 'both';
  const showAr = lang === 'ar' || lang === 'both';

  return (
    <div className="min-h-screen bg-canvas dark:bg-[#07131d] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Top Bar — clean 3-zone contract */}
      <header className="sticky top-0 z-40 h-16 bg-white/95 dark:bg-[#0a1a27]/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="h-full max-w-[1440px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line Brand wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Ouvrir le sommaire"
            >
              <Menu className="w-5 h-5" />
            </button>
            <a
              href="#top"
              className="text-lg font-bold tracking-tight text-navy-900 dark:text-white whitespace-nowrap shrink-0"
            >
              ML Field Guide
            </a>
          </div>

          {/* Zone 2: 4 concise chapter links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            {COURSE_CHAPTERS.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className="hover:text-navy-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                {ch.number}. {lang === 'ar' ? ch.shortTitle.ar : ch.shortTitle.fr}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language switch + Dark mode toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Activer le mode clair' : 'Activer le mode sombre'}
              title={isDark ? 'Mode clair / الوضع النهاري' : 'Mode sombre / الوضع الليلي'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0c1f2e] text-slate-700 dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={toggleQuickLanguage}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg bg-navy-900 dark:bg-emerald-500 text-white dark:text-[#07131d] text-xs font-semibold hover:bg-navy-800 dark:hover:bg-emerald-400 transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>
                {lang === 'fr'
                  ? 'تفسير بالعربية'
                  : lang === 'ar'
                  ? 'FR + AR'
                  : 'Français'}
              </span>
            </button>
          </div>
        </div>

        {/* Hairline live course progress bar along header bottom edge */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent">
          <div
            style={{ width: `${overallPct}%` }}
            className="h-full bg-teal-600 dark:bg-emerald-400 transition-all duration-300"
          />
        </div>
      </header>

      {/* Main Layout */}
      <div id="top" className="max-w-[1440px] mx-auto flex">
        <CourseSidebar
          chapters={COURSE_CHAPTERS}
          activeSectionId={activeSectionId}
          completedIds={completedIds}
          lang={lang}
          onSelectSection={scrollToSection}
          onToggleComplete={toggleComplete}
          onResetProgress={resetProgress}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="flex-1 min-w-0">
          {/* Course Hero */}
          <section className="px-5 sm:px-10 lg:px-12 pt-10 pb-8 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a1a27]">
            <div className="max-w-4xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-4">
                <span>ISIMA Mahdia · Université de Monastir</span>
                <span aria-hidden="true">·</span>
                <span>Dr. Ing. Ones Sidhom</span>
                <span aria-hidden="true">·</span>
                <span>2026–2027</span>
              </div>

              {showFr && (
                <h1 className="text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold text-navy-900 dark:text-white tracking-tight leading-[1.12]">
                  Machine Learning &amp; Reconnaissance de Forme
                </h1>
              )}
              {showAr && (
                <h1
                  dir="rtl"
                  className={`font-arabic-prose font-bold text-navy-900 dark:text-slate-100 leading-tight ${
                    showFr
                      ? 'text-[clamp(1.5rem,2.4vw,2rem)] mt-3'
                      : 'text-[clamp(1.9rem,3.2vw,2.7rem)]'
                  }`}
                >
                  دليل الدرس الشامل: تعلّم الآلة والتعرّف على الأشكال
                </h1>
              )}

              <div className="mt-5 space-y-2 max-w-3xl">
                {showFr && (
                  <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    Support de cours complet et progressif couvrant l’introduction au Machine Learning, k-NN, SVM et les descripteurs visuels HOG &amp; LBP — avec exemples concrets, diagrammes Mermaid, visualisations interactives et explications détaillées du code Python.
                  </p>
                )}
                {showAr && (
                  <p dir="rtl" className="font-arabic-prose text-base text-slate-700 dark:text-slate-300">
                    شرح مفصّل وتدريجي للدرس الكامل (مدخل للـ ML، خوارزمية k-NN، خوارزمية SVM، وواصفا الصور HOG و LBP) مع أمثلة تطبيقية، مخططات Mermaid، تجارب تفاعلية، وشرح كامل لكود Python سطراً بسطر — بدون أسئلة وبدون اختبارات.
                  </p>
                )}
              </div>

              {/* Workspace Toolbar: Language Switcher + Progress % */}
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-[#07131d] border border-transparent dark:border-slate-800 rounded-xl self-start">
                  {(
                    [
                      { id: 'fr', label: 'En français' },
                      { id: 'ar', label: 'تفسير بالعربية' },
                      { id: 'both', label: 'FR + العربية' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLang(opt.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        opt.id !== 'fr' ? 'font-arabic-prose' : ''
                      } ${
                        lang === opt.id
                          ? 'bg-white dark:bg-[#122a3e] text-navy-900 dark:text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {/* Live % progress readout */}
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {lang === 'ar' ? 'نسبة التقدّم في الدرس' : 'Progression du cours'}
                    </div>
                    <div className="text-lg font-mono font-bold text-teal-700 dark:text-emerald-400 leading-none mt-0.5 tabular-nums">
                      {overallPct}%
                      <span className="text-xs font-normal text-slate-400 ml-1.5">
                        ({completedIds.length}/{TOTAL_SECTION_COUNT})
                      </span>
                    </div>
                  </div>
                  <div className="w-28 h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${overallPct}%` }}
                      className="h-full bg-teal-600 dark:bg-emerald-400 rounded-full transition-all duration-300"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Course Chapters Overview Strip */}
          <section className="px-5 sm:px-10 lg:px-12 py-8 border-b border-slate-200 dark:border-slate-800 bg-canvas dark:bg-[#07131d]">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 max-w-6xl">
              {COURSE_CHAPTERS.map((ch) => {
                const chDone = ch.sections.filter((s) => completedSet.has(s.id)).length;
                const chPct = Math.round((chDone / ch.sections.length) * 100);

                return (
                  <a
                    key={ch.id}
                    href={`#${ch.id}`}
                    className="group rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0c1f2e] p-4 hover:border-teal-600/60 dark:hover:border-emerald-400/60 transition-colors flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2 tabular-nums">
                        <span>Chapitre {ch.number}</span>
                        <span
                          className={
                            chPct === 100
                              ? 'text-teal-700 dark:text-emerald-400 font-semibold'
                              : ''
                          }
                        >
                          {chPct}%
                        </span>
                      </div>
                      <h2 className="text-sm font-bold text-navy-900 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-emerald-300 transition-colors">
                        {lang === 'ar' ? ch.shortTitle.ar : ch.shortTitle.fr}
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                        {ch.sections.length}{' '}
                        {lang === 'ar' ? 'محاور مفصّلة' : 'sections détaillées'}
                      </p>
                    </div>
                    <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        style={{ width: `${chPct}%` }}
                        className="h-full bg-teal-600 dark:bg-emerald-400 rounded-full transition-all duration-300"
                      />
                    </div>
                  </a>
                );
              })}
            </div>
          </section>

          {/* All 4 Chapters */}
          <div className="px-5 sm:px-10 lg:px-12 pb-20 max-w-5xl">
            {COURSE_CHAPTERS.map((chapter) => {
              const chDone = chapter.sections.filter((s) => completedSet.has(s.id)).length;
              const chPct = Math.round((chDone / chapter.sections.length) * 100);

              return (
                <section
                  key={chapter.id}
                  id={chapter.id}
                  className="scroll-mt-20 pt-14 pb-6 border-b-2 border-slate-200 dark:border-slate-800 last:border-b-0"
                >
                  {/* Chapter Intro Header */}
                  <div className="rounded-2xl bg-navy-900 dark:bg-[#0f2a40] border border-transparent dark:border-slate-700/80 text-white p-7 sm:p-9 mb-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300 mb-4">
                      <span>
                        Chapitre {chapter.number} · {chapter.sourceLabel}
                      </span>
                      <span className="font-mono font-semibold text-emerald-300 tabular-nums">
                        {chPct}% ({chDone}/{chapter.sections.length})
                      </span>
                    </div>

                    {showFr && (
                      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug">
                        {chapter.title.fr}
                      </h2>
                    )}
                    {showAr && (
                      <h2
                        dir="rtl"
                        className={`font-arabic-prose text-xl sm:text-2xl font-bold leading-snug ${
                          showFr ? 'mt-2 text-emerald-100' : 'text-white'
                        }`}
                      >
                        {chapter.title.ar}
                      </h2>
                    )}

                    <div className="mt-4 space-y-2 max-w-3xl">
                      {showFr && (
                        <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                          {chapter.overview.fr}
                        </p>
                      )}
                      {showAr && (
                        <p dir="rtl" className="font-arabic-prose text-sm sm:text-[15px] text-slate-200">
                          {chapter.overview.ar}
                        </p>
                      )}
                    </div>

                    {/* Workflow strip */}
                    <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-200">
                      {chapter.workflowLabels.map((step, idx) => (
                        <span key={idx} className="inline-flex items-center gap-2">
                          <span>{lang === 'ar' ? step.ar : step.fr}</span>
                          {idx < chapter.workflowLabels.length - 1 && (
                            <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Chapter Sections */}
                  <div>
                    {chapter.sections.map((section) => (
                      <SectionView
                        key={section.id}
                        section={section}
                        lang={lang}
                        completed={completedSet.has(section.id)}
                        onToggleComplete={toggleComplete}
                      />
                    ))}
                  </div>
                </section>
              );
            })}

            {/* Clean Footer */}
            <footer className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
              <div>
                Support pédagogique basé sur le cours de Dr. Ing. Ones Sidhom (ISIMA Mahdia · 2026–2027).
              </div>
              <div className="font-mono tabular-nums">
                Progression enregistrée localement : {overallPct}%
              </div>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
