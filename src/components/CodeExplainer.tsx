import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { CodeBlockData, LanguageMode } from '../types/course';

interface CodeExplainerProps {
  data: CodeBlockData;
  lang: LanguageMode;
}

const PYTHON_KEYWORDS = new Set([
  'from',
  'import',
  'as',
  'for',
  'in',
  'def',
  'return',
  'if',
  'else',
  'True',
  'False',
  'None',
]);

function highlightPythonLine(line: string): React.ReactNode {
  const commentIndex = line.indexOf('#');
  const codePart = commentIndex >= 0 ? line.slice(0, commentIndex) : line;
  const commentPart = commentIndex >= 0 ? line.slice(commentIndex) : '';

  const tokens = codePart.split(/(\s+|"[^"]*"|'[^']*'|\(|\)|\[|\]|,|=|:|\+|-|\*|\.|\/)/);

  return (
    <>
      {tokens.map((tok, i) => {
        if (!tok) return null;
        if (tok.startsWith('"') || tok.startsWith("'")) {
          return (
            <span key={i} className="text-emerald-300">
              {tok}
            </span>
          );
        }
        if (PYTHON_KEYWORDS.has(tok)) {
          return (
            <span key={i} className="text-sky-300 font-medium">
              {tok}
            </span>
          );
        }
        if (/^\d+(\.\d+)?(e-?\d+)?$/.test(tok)) {
          return (
            <span key={i} className="text-amber-300">
              {tok}
            </span>
          );
        }
        return (
          <span key={i} className="text-slate-100">
            {tok}
          </span>
        );
      })}
      {commentPart && <span className="text-slate-400 italic">{commentPart}</span>}
    </>
  );
}

export const CodeExplainer: React.FC<CodeExplainerProps> = ({ data, lang }) => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  const lines = data.code.split('\n');
  const activeAnn = data.annotations[activeIdx] ?? null;

  const isLineHighlighted = (lineNumber: number) => {
    if (!activeAnn) return false;
    return lineNumber >= activeAnn.lines[0] && lineNumber <= activeAnn.lines[1];
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(data.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const showFr = lang === 'fr' || lang === 'both';
  const showAr = lang === 'ar' || lang === 'both';

  return (
    <div className="my-8 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0c1f2e] overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0a1a27] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          {showFr && (
            <h4 className="text-base font-semibold text-navy-900 dark:text-slate-100">
              {data.title.fr}
            </h4>
          )}
          {showAr && (
            <h4
              dir="rtl"
              className="font-arabic-prose text-base font-semibold text-navy-900 dark:text-slate-100"
            >
              {data.title.ar}
            </h4>
          )}
          <div className="mt-1 space-y-0.5">
            {showFr && (
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {data.subtitle.fr}
              </p>
            )}
            {showAr && (
              <p dir="rtl" className="font-arabic-prose text-xs text-slate-600 dark:text-slate-400">
                {data.subtitle.ar}
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 self-start sm:self-center px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0c1f2e] text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-navy-900 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-teal-600 dark:text-emerald-400" />
              <span>{lang === 'ar' ? 'تم النسخ' : 'Copié'}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'نسخ الكود' : 'Copier le code'}</span>
            </>
          )}
        </button>
      </div>

      {/* Split Code + Walkthrough */}
      <div className="grid grid-cols-1 xl:grid-cols-12 items-stretch">
        {/* Code Column */}
        <div
          dir="ltr"
          className="xl:col-span-7 bg-navy-950 dark:bg-[#050e17] text-slate-100 flex flex-col min-w-0"
        >
          <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>{data.filename}</span>
            <span>Python</span>
          </div>

          <div className="py-3 overflow-x-auto flex-1">
            <pre className="text-[12.5px] leading-6 font-mono">
              {lines.map((line, index) => {
                const lineNum = index + 1;
                const highlighted = isLineHighlighted(lineNum);
                const matchingIdx = data.annotations.findIndex(
                  (a) => lineNum >= a.lines[0] && lineNum <= a.lines[1]
                );
                return (
                  <div
                    key={lineNum}
                    onClick={() => {
                      if (matchingIdx >= 0) setActiveIdx(matchingIdx);
                    }}
                    className={`flex px-4 transition-colors ${
                      matchingIdx >= 0 ? 'cursor-pointer' : ''
                    } ${
                      highlighted
                        ? 'bg-teal-600/25'
                        : 'hover:bg-white/5'
                    }`}
                  >
                    <span className="w-8 shrink-0 select-none text-right pr-4 text-slate-500 tabular-nums">
                      {lineNum}
                    </span>
                    <span className="whitespace-pre">{highlightPythonLine(line)}</span>
                  </div>
                );
              })}
            </pre>
          </div>

          {data.output && (
            <div className="px-4 py-3 border-t border-white/10 bg-black/25">
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400 mb-1">
                <Terminal className="w-3.5 h-3.5" />
                <span>Sortie console / ناتج التنفيذ</span>
              </div>
              <pre className="text-xs font-mono text-emerald-300 whitespace-pre-wrap">
                {data.output}
              </pre>
            </div>
          )}
        </div>

        {/* Interactive Annotations Column */}
        <div className="xl:col-span-5 bg-slate-50/60 dark:bg-[#0c1f2e] border-t xl:border-t-0 xl:border-l border-slate-200 dark:border-slate-800 flex flex-col">
          <div className="px-5 py-3 border-b border-slate-200/80 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400">
            {lang === 'ar'
              ? 'اضغط على أي جزء لفهمه سطراً بسطر'
              : lang === 'both'
              ? 'Explication interactive · اضغط على أي جزء لفهمه'
              : 'Cliquez sur un bloc pour surligner les lignes expliquées'}
          </div>

          <div className="divide-y divide-slate-200/70 dark:divide-slate-800 flex-1">
            {data.annotations.map((ann, idx) => {
              const isActive = idx === activeIdx;
              const rangeLabel =
                ann.lines[0] === ann.lines[1]
                  ? `L${ann.lines[0]}`
                  : `L${ann.lines[0]}–${ann.lines[1]}`;

              return (
                <button
                  key={`${data.id}-ann-${idx}`}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left px-5 py-4 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-teal-50/90 dark:bg-teal-900/35'
                      : 'hover:bg-white dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <span
                      dir="ltr"
                      className={`font-mono text-[11px] font-semibold tabular-nums ${
                        isActive
                          ? 'text-teal-700 dark:text-emerald-300'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {rangeLabel}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {idx + 1} / {data.annotations.length}
                    </span>
                  </div>

                  {showFr && (
                    <p
                      className={`text-sm font-semibold ${
                        isActive
                          ? 'text-navy-900 dark:text-white'
                          : 'text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {ann.label.fr}
                    </p>
                  )}
                  {showAr && (
                    <p
                      dir="rtl"
                      className={`font-arabic-prose text-sm font-semibold ${
                        isActive
                          ? 'text-navy-900 dark:text-white'
                          : 'text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {ann.label.ar}
                    </p>
                  )}

                  {showFr && (
                    <p className="mt-1.5 text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {ann.explanation.fr}
                    </p>
                  )}
                  {showAr && (
                    <p
                      dir="rtl"
                      className="mt-1.5 font-arabic-prose text-[13.5px] text-slate-700 dark:text-slate-300"
                    >
                      {ann.explanation.ar}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
