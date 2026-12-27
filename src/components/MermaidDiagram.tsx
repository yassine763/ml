import React, { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';
import { BilingualText, LanguageMode } from '../types/course';
import { useTheme } from '../context/ThemeContext';

function configureMermaid(isDark: boolean) {
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    theme: 'base',
    themeVariables: isDark
      ? {
          fontFamily: '"DM Sans", "Cairo", sans-serif',
          fontSize: '13px',
          primaryColor: '#133046',
          primaryTextColor: '#e2e8f0',
          primaryBorderColor: '#14b88e',
          lineColor: '#94a3b8',
          secondaryColor: '#102638',
          tertiaryColor: '#2a2212',
          edgeLabelBackground: '#0c1f2e',
        }
      : {
          fontFamily: '"DM Sans", "Cairo", sans-serif',
          fontSize: '13px',
          primaryColor: '#eef8f5',
          primaryTextColor: '#0f2a40',
          primaryBorderColor: '#0d7a5f',
          lineColor: '#475569',
          secondaryColor: '#eef4f8',
          tertiaryColor: '#fef6e7',
          edgeLabelBackground: '#ffffff',
        },
    flowchart: {
      curve: 'basis',
      padding: 16,
      nodeSpacing: 36,
      rankSpacing: 44,
    },
  });
}

function adaptChartForTheme(chart: string, isDark: boolean): string {
  if (!isDark) return chart;
  return chart
    .replace(/fill:#eef4f8,stroke:#1e5f8a([^,\n]*),color:#0f2a40/g, 'fill:#132f45,stroke:#3b82f6$1,color:#e2e8f0')
    .replace(/fill:#eef8f5,stroke:#0d7a5f([^,\n]*),color:#0f2a40/g, 'fill:#0e332c,stroke:#14b88e$1,color:#e2e8f0')
    .replace(/fill:#fef6e7,stroke:#c27803([^,\n]*),color:#0f2a40/g, 'fill:#35270f,stroke:#f59e0b$1,color:#fef3c7')
    .replace(/fill:#0f2a40,stroke:#0f2a40,color:#ffffff/g, 'fill:#14b88e,stroke:#14b88e,color:#07131d');
}

interface MermaidDiagramProps {
  title: BilingualText;
  caption: BilingualText;
  chart: string;
  lang: LanguageMode;
}

export const MermaidDiagram: React.FC<MermaidDiagramProps> = ({
  title,
  caption,
  chart,
  lang,
}) => {
  const { isDark } = useTheme();
  const reactId = useId().replace(/:/g, '');
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    configureMermaid(isDark);
    const themedChart = adaptChartForTheme(chart, isDark);

    const renderDiagram = async () => {
      try {
        const uniqueId = `mmd-${reactId}-${isDark ? 'd' : 'l'}-${Date.now().toString(36)}`;
        const { svg: renderedSvg } = await mermaid.render(uniqueId, themedChart);
        if (active) {
          setSvg(renderedSvg);
          setError(null);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Erreur de rendu Mermaid');
        }
      }
    };

    renderDiagram();
    return () => {
      active = false;
    };
  }, [chart, reactId, isDark]);

  const showFr = lang === 'fr' || lang === 'both';
  const showAr = lang === 'ar' || lang === 'both';

  return (
    <figure className="my-8 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0c1f2e] overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0a1a27]">
        {showFr && (
          <figcaption className="text-sm font-semibold text-navy-900 dark:text-slate-100">
            Schéma Mermaid · {title.fr}
          </figcaption>
        )}
        {showAr && (
          <p
            dir="rtl"
            className="font-arabic-prose text-sm font-semibold text-navy-900 dark:text-slate-100 mt-0.5"
          >
            مخطط Mermaid · {title.ar}
          </p>
        )}
      </div>

      <div className="p-6 overflow-x-auto bg-white dark:bg-[#0c1f2e]">
        {error ? (
          <pre className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-[#091a28] p-4 rounded-xl overflow-x-auto">
            {chart}
          </pre>
        ) : svg ? (
          <div
            className="mermaid-host min-w-[320px]"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <div className="h-28 flex items-center justify-center text-sm text-slate-400">
            {lang === 'ar' ? 'جاري تحميل المخطط...' : 'Génération du diagramme...'}
          </div>
        )}
      </div>

      <div className="px-6 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/40 dark:bg-[#0a1a27]/60 space-y-1">
        {showFr && (
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {caption.fr}
          </p>
        )}
        {showAr && (
          <p dir="rtl" className="font-arabic-prose text-xs text-slate-600 dark:text-slate-400">
            {caption.ar}
          </p>
        )}
      </div>
    </figure>
  );
};
