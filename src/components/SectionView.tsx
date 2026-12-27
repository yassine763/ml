import React from 'react';
import { Check, Circle } from 'lucide-react';
import { CourseSection, LanguageMode } from '../types/course';
import { MathFormula } from './MathFormula';
import { MermaidDiagram } from './MermaidDiagram';
import { InteractiveVisuals } from './InteractiveVisuals';
import { CodeExplainer } from './CodeExplainer';

interface SectionViewProps {
  section: CourseSection;
  lang: LanguageMode;
  completed: boolean;
  onToggleComplete: (id: string) => void;
}

export const SectionView: React.FC<SectionViewProps> = ({
  section,
  lang,
  completed,
  onToggleComplete,
}) => {
  const showFr = lang === 'fr' || lang === 'both';
  const showAr = lang === 'ar' || lang === 'both';

  return (
    <article
      id={section.id}
      data-section-id={section.id}
      className="scroll-mt-32 py-10 border-b border-slate-200/80 dark:border-slate-800 last:border-b-0"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="text-xs font-mono font-semibold text-teal-700 dark:text-emerald-400 tabular-nums">
            Section {section.number}
          </div>
          {showFr && (
            <h3 className="text-xl sm:text-2xl font-bold text-navy-900 dark:text-slate-100 tracking-tight leading-snug">
              {section.title.fr}
            </h3>
          )}
          {showAr && (
            <h3
              dir="rtl"
              className="font-arabic-prose text-xl sm:text-2xl font-bold text-navy-900 dark:text-slate-100 leading-snug"
            >
              {section.title.ar}
            </h3>
          )}
        </div>

        <button
          type="button"
          onClick={() => onToggleComplete(section.id)}
          className={`inline-flex items-center gap-2 self-start px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            completed
              ? 'bg-teal-600 dark:bg-emerald-500 text-white dark:text-[#07131d] border-teal-600 dark:border-emerald-500 hover:bg-teal-700 dark:hover:bg-emerald-400'
              : 'bg-white dark:bg-[#0c1f2e] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-teal-600 dark:hover:border-emerald-400 hover:text-teal-700 dark:hover:text-emerald-300'
          }`}
        >
          {completed ? (
            <>
              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>{lang === 'ar' ? 'تم الفهم' : 'Compris'}</span>
            </>
          ) : (
            <>
              <Circle className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'تحديد كمكتمل' : 'Marquer compris'}</span>
            </>
          )}
        </button>
      </div>

      {/* Lead sentence */}
      <div className="mb-6 rounded-xl bg-teal-50/60 dark:bg-teal-900/25 border border-teal-100 dark:border-teal-800/50 px-5 py-4 space-y-2">
        {showFr && (
          <p className="text-[15px] font-medium text-navy-900 dark:text-emerald-50 leading-relaxed">
            {section.lead.fr}
          </p>
        )}
        {showAr && (
          <p
            dir="rtl"
            className="font-arabic-prose text-[15.5px] font-medium text-navy-900 dark:text-emerald-50"
          >
            {section.lead.ar}
          </p>
        )}
      </div>

      {/* Explanatory paragraphs */}
      <div className="space-y-4">
        {section.paragraphs.map((para, i) => (
          <div
            key={i}
            className={
              lang === 'both'
                ? 'grid grid-cols-1 md:grid-cols-2 gap-5 pb-3 border-b border-slate-100 dark:border-slate-800/80 last:border-b-0'
                : ''
            }
          >
            {showFr && (
              <p className="text-[15px] text-slate-700 dark:text-slate-300 leading-[1.75] max-w-[72ch]">
                {para.fr}
              </p>
            )}
            {showAr && (
              <p
                dir="rtl"
                className="font-arabic-prose text-[15.5px] text-slate-800 dark:text-slate-200"
              >
                {para.ar}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Bullet Points */}
      {section.bulletPoints && section.bulletPoints.length > 0 && (
        <ul className="mt-6 space-y-3">
          {section.bulletPoints.map((bp, idx) => (
            <li
              key={idx}
              className="rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-[#0c1f2e] px-5 py-3.5"
            >
              <div
                className={
                  lang === 'both' ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : ''
                }
              >
                {showFr && (
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {bp.fr}
                  </p>
                )}
                {showAr && (
                  <p
                    dir="rtl"
                    className="font-arabic-prose text-sm text-slate-800 dark:text-slate-200"
                  >
                    {bp.ar}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Mathematical Formulas */}
      {section.formula && <MathFormula formula={section.formula} lang={lang} />}
      {section.secondaryFormula && (
        <MathFormula formula={section.secondaryFormula} lang={lang} />
      )}

      {/* Concrete Example */}
      {section.example && (
        <div className="my-7 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0c1f2e] overflow-hidden">
          <div className="px-6 py-3.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-[#0a1a27] space-y-0.5">
            {showFr && (
              <h4 className="text-sm font-semibold text-navy-900 dark:text-slate-100">
                Exemple concret · {section.example.title.fr}
              </h4>
            )}
            {showAr && (
              <h4
                dir="rtl"
                className="font-arabic-prose text-sm font-semibold text-navy-900 dark:text-slate-100"
              >
                مثال تطبيقي · {section.example.title.ar}
              </h4>
            )}
          </div>
          <div className="p-6 space-y-3">
            {showFr && (
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {section.example.body.fr}
              </p>
            )}
            {showAr && (
              <p dir="rtl" className="font-arabic-prose text-sm text-slate-800 dark:text-slate-200">
                {section.example.body.ar}
              </p>
            )}

            {section.example.steps && (
              <div className="space-y-2.5 pt-2">
                {section.example.steps.map((step, i) => (
                  <div
                    key={i}
                    className="rounded-lg bg-slate-50 dark:bg-[#07131d] border border-slate-100 dark:border-slate-800 px-4 py-3 space-y-1"
                  >
                    {showFr && (
                      <p className="text-[13.5px] text-slate-700 dark:text-slate-300 leading-relaxed">
                        {step.fr}
                      </p>
                    )}
                    {showAr && (
                      <p
                        dir="rtl"
                        className="font-arabic-prose text-[14px] text-slate-800 dark:text-slate-200"
                      >
                        {step.ar}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {section.example.result && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1">
                {showFr && (
                  <p className="text-xs font-semibold text-teal-700 dark:text-emerald-300">
                    {section.example.result.fr}
                  </p>
                )}
                {showAr && (
                  <p
                    dir="rtl"
                    className="font-arabic-prose text-xs font-semibold text-teal-700 dark:text-emerald-300"
                  >
                    {section.example.result.ar}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Comparison Table */}
      {section.table && (
        <div className="my-7 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0c1f2e] overflow-hidden">
          <div className="px-6 py-3.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0a1a27]">
            {showFr && (
              <h4 className="text-sm font-semibold text-navy-900 dark:text-slate-100">
                {section.table.title.fr}
              </h4>
            )}
            {showAr && (
              <h4
                dir="rtl"
                className="font-arabic-prose text-sm font-semibold text-navy-900 dark:text-slate-100"
              >
                {section.table.title.ar}
              </h4>
            )}
          </div>
          <div className="overflow-x-auto">
            <table
              dir={lang === 'ar' ? 'rtl' : 'ltr'}
              className="w-full text-sm border-collapse min-w-[520px]"
            >
              <thead>
                <tr className="bg-navy-900 dark:bg-[#07131d] text-white text-xs">
                  {section.table.headers.map((h, i) => (
                    <th
                      key={i}
                      className={`px-4 py-3 font-semibold ${
                        lang === 'ar' ? 'text-right font-arabic-prose' : 'text-left'
                      }`}
                    >
                      {showFr && <div>{h.fr}</div>}
                      {showAr && (
                        <div
                          className={
                            showFr
                              ? 'font-arabic-prose text-[11px] opacity-85 mt-0.5'
                              : 'font-arabic-prose'
                          }
                        >
                          {h.ar}
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
                {section.table.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className={
                      rIdx % 2 === 1
                        ? 'bg-slate-50/50 dark:bg-[#091a28]/70'
                        : 'bg-white dark:bg-[#0c1f2e]'
                    }
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 text-[13px] align-top ${
                          cIdx === 0
                            ? 'font-semibold text-navy-900 dark:text-slate-100'
                            : 'text-slate-700 dark:text-slate-300'
                        } ${lang === 'ar' ? 'text-right font-arabic-prose' : 'text-left'}`}
                      >
                        {showFr && <div>{cell.fr}</div>}
                        {showAr && (
                          <div
                            dir="rtl"
                            className={`font-arabic-prose ${
                              showFr ? 'text-[12.5px] text-slate-600 dark:text-slate-400 mt-0.5' : ''
                            }`}
                          >
                            {cell.ar}
                          </div>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {section.table.caption && (
            <div className="px-6 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/40 dark:bg-[#0a1a27]/60 text-xs text-slate-500 dark:text-slate-400">
              {showFr && <p>{section.table.caption.fr}</p>}
              {showAr && (
                <p dir="rtl" className="font-arabic-prose mt-0.5">
                  {section.table.caption.ar}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Mermaid Diagram */}
      {section.diagram && (
        <MermaidDiagram
          title={section.diagram.title}
          caption={section.diagram.caption}
          chart={section.diagram.chart}
          lang={lang}
        />
      )}

      {/* Interactive Scientific Visual */}
      {section.visualId && (
        <InteractiveVisuals visualId={section.visualId} lang={lang} />
      )}

      {/* Python Code Walkthrough */}
      {section.code && <CodeExplainer data={section.code} lang={lang} />}

      {/* Key Takeaway */}
      {section.takeaway && (
        <div className="mt-6 rounded-xl bg-navy-900 dark:bg-[#0f2a40] border border-transparent dark:border-slate-700/80 text-white px-6 py-4 space-y-1">
          {showFr && (
            <div className="text-xs font-semibold text-emerald-300">
              {section.takeaway.title.fr}
            </div>
          )}
          {showAr && (
            <div dir="rtl" className="font-arabic-prose text-xs font-semibold text-emerald-300">
              {section.takeaway.title.ar}
            </div>
          )}
          {showFr && (
            <p className="text-sm leading-relaxed text-slate-100">
              {section.takeaway.text.fr}
            </p>
          )}
          {showAr && (
            <p dir="rtl" className="font-arabic-prose text-sm text-slate-100">
              {section.takeaway.text.ar}
            </p>
          )}
        </div>
      )}
    </article>
  );
};
