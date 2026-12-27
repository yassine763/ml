import React from 'react';
import { FormulaBlock, LanguageMode } from '../types/course';

interface MathFormulaProps {
  formula: FormulaBlock;
  lang: LanguageMode;
}

export const MathFormula: React.FC<MathFormulaProps> = ({ formula, lang }) => {
  const showFr = lang === 'fr' || lang === 'both';
  const showAr = lang === 'ar' || lang === 'both';

  return (
    <div className="my-5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-[#0c1f2e] px-6 py-5">
      <div className="mb-3 space-y-0.5">
        {showFr && (
          <div className="text-xs font-semibold text-teal-700 dark:text-emerald-300">
            {formula.label.fr}
          </div>
        )}
        {showAr && (
          <div
            dir="rtl"
            className="font-arabic-prose text-xs font-semibold text-teal-700 dark:text-emerald-300"
          >
            {formula.label.ar}
          </div>
        )}
      </div>

      <div
        dir="ltr"
        className="font-mono text-base sm:text-lg font-medium text-navy-900 dark:text-slate-100 bg-white dark:bg-[#07131d] border border-slate-200/80 dark:border-slate-700 rounded-lg px-4 py-3 overflow-x-auto text-center tracking-tight"
      >
        {formula.expression}
      </div>

      {formula.variables && formula.variables.length > 0 && (
        <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
          {formula.variables.map((item) => (
            <div key={item.symbol} className="flex items-start gap-2.5 text-sm">
              <dt
                dir="ltr"
                className="font-mono text-xs font-semibold text-navy-900 dark:text-emerald-200 bg-white dark:bg-[#07131d] border border-slate-200 dark:border-slate-700 rounded px-2 py-0.5 shrink-0 mt-0.5"
              >
                {item.symbol}
              </dt>
              <dd className="text-slate-600 dark:text-slate-300 leading-relaxed min-w-0">
                {showFr && <span>{item.meaning.fr}</span>}
                {showAr && (
                  <span
                    dir="rtl"
                    className={`font-arabic-prose block text-slate-600 dark:text-slate-300 ${
                      showFr ? 'mt-0.5 text-[13px]' : ''
                    }`}
                  >
                    {item.meaning.ar}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
};
