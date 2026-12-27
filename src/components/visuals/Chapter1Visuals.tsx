import React, { useState } from 'react';
import { LanguageMode } from '../../types/course';
import { useTheme } from '../../context/ThemeContext';

interface VisualProps {
  lang: LanguageMode;
}

export const ThresholdRuleVisual: React.FC<VisualProps> = ({ lang }) => {
  const [threshold, setThreshold] = useState(0.5);
  const [score, setScore] = useState(0.78);
  const isPositive = score >= threshold;
  const showFr = lang === 'fr' || lang === 'both';
  const showAr = lang === 'ar' || lang === 'both';

  return (
    <div className="my-8 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0c1f2e] overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0a1a27]">
        {showFr && (
          <h4 className="text-sm font-semibold text-navy-900 dark:text-slate-100">
            Illustration interactive · Règle de seuil en classification binaire
          </h4>
        )}
        {showAr && (
          <p dir="rtl" className="font-arabic-prose text-sm font-semibold text-navy-900 dark:text-slate-100">
            مختبر تفاعلي · قاعدة العتبة (Seuil) في التصنيف الثنائي
          </p>
        )}
      </div>

      <div className="p-6 space-y-6">
        {/* Visual bar */}
        <div>
          <div className="flex justify-between text-xs font-mono text-slate-500 dark:text-slate-400 mb-2 tabular-nums">
            <span>0.00 (Classe 0)</span>
            <span>Seuil = {threshold.toFixed(2)}</span>
            <span>1.00 (Classe 1)</span>
          </div>

          <div className="relative h-12 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 flex">
            <div
              style={{ width: `${threshold * 100}%` }}
              className="bg-slate-200/80 dark:bg-slate-800 h-full transition-all duration-150 flex items-center justify-center text-[11px] font-semibold text-slate-700 dark:text-slate-300 overflow-hidden whitespace-nowrap"
            >
              {threshold >= 0.25 && (lang === 'ar' ? 'سلبي (0)' : 'Négative (0)')}
            </div>
            <div
              style={{ width: `${(1 - threshold) * 100}%` }}
              className="bg-teal-600/20 dark:bg-emerald-500/20 h-full transition-all duration-150 flex items-center justify-center text-[11px] font-semibold text-teal-700 dark:text-emerald-300 overflow-hidden whitespace-nowrap"
            >
              {1 - threshold >= 0.25 && (lang === 'ar' ? 'إيجابي (1)' : 'Positive (1)')}
            </div>

            {/* Threshold marker */}
            <div
              style={{ left: `${threshold * 100}%` }}
              className="absolute top-0 bottom-0 w-0.5 bg-navy-900 dark:bg-white"
            />

            {/* Score pointer */}
            <div
              style={{ left: `${score * 100}%` }}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-white dark:border-slate-900 shadow-md transition-all duration-150"
            >
              <div
                className={`w-full h-full rounded-full ${
                  isPositive ? 'bg-teal-600 dark:bg-emerald-400' : 'bg-navy-900 dark:bg-slate-200'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Sliders + Readout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
              <span>{lang === 'ar' ? 'درجة النموذج (Score)' : 'Score du modèle'}</span>
              <span className="font-mono font-semibold text-navy-900 dark:text-white">{score.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={score}
              onChange={(e) => setScore(parseFloat(e.target.value))}
              className="course-slider w-full"
            />
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setScore(0.23)}
                className="text-xs px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#07131d] hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer tabular-nums"
              >
                0.23 (Ex. 1)
              </button>
              <button
                type="button"
                onClick={() => setScore(0.78)}
                className="text-xs px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#07131d] hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer tabular-nums"
              >
                0.78 (Ex. 2)
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
              <span>{lang === 'ar' ? 'العتبة (Seuil)' : 'Seuil de décision'}</span>
              <span className="font-mono font-semibold text-navy-900 dark:text-white">
                {threshold.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min={0.1}
              max={0.9}
              step={0.05}
              value={threshold}
              onChange={(e) => setThreshold(parseFloat(e.target.value))}
              className="course-slider w-full"
            />
          </div>

          <div
            className={`rounded-xl px-4 py-3 border ${
              isPositive
                ? 'bg-teal-50 dark:bg-teal-900/30 border-teal-200 dark:border-teal-700/60 text-teal-900 dark:text-emerald-200'
                : 'bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-navy-900 dark:text-slate-100'
            }`}
          >
            <div className="text-[11px] font-medium opacity-75">
              {lang === 'ar' ? 'القرار النهائي' : 'Décision prédite'}
            </div>
            <div className="text-sm font-bold mt-0.5 tabular-nums">
              {isPositive
                ? lang === 'ar'
                  ? 'Classe 1 · إيجابي (Spam)'
                  : 'Classe 1 · Positive (Spam)'
                : lang === 'ar'
                ? 'Classe 0 · سلبي (Not Spam)'
                : 'Classe 0 · Négative (Not Spam)'}
            </div>
            <div className="text-[11px] font-mono mt-0.5 tabular-nums">
              {score.toFixed(2)} {isPositive ? '≥' : '<'} {threshold.toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const DatasetSplitVisual: React.FC<VisualProps> = ({ lang }) => {
  const [preset, setPreset] = useState<'70-15-15' | '80-10-10' | '60-20-20'>('70-15-15');
  const [train, val, test] =
    preset === '70-15-15'
      ? [70, 15, 15]
      : preset === '80-10-10'
      ? [80, 10, 10]
      : [60, 20, 20];

  const showFr = lang === 'fr' || lang === 'both';
  const showAr = lang === 'ar' || lang === 'both';

  return (
    <div className="my-8 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0c1f2e] overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0a1a27] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          {showFr && (
            <h4 className="text-sm font-semibold text-navy-900 dark:text-slate-100">
              Répartition Train / Validation / Test
            </h4>
          )}
          {showAr && (
            <p dir="rtl" className="font-arabic-prose text-sm font-semibold text-navy-900 dark:text-slate-100">
              تقسيم البيانات: Train / Validation / Test
            </p>
          )}
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-[#07131d] rounded-lg self-start">
          {(['70-15-15', '80-10-10', '60-20-20'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPreset(p)}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                preset === p
                  ? 'bg-white dark:bg-[#122a3e] text-navy-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
              }`}
            >
              {p.replace(/-/g, ' / ')}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-5">
        <div className="h-14 rounded-xl overflow-hidden flex text-white font-semibold text-sm">
          <div
            style={{ width: `${train}%` }}
            className="bg-[#1e5f8a] flex flex-col items-center justify-center transition-all duration-200 tabular-nums"
          >
            <span>{train}%</span>
            <span className="text-[11px] font-normal opacity-90">Train</span>
          </div>
          <div
            style={{ width: `${val}%` }}
            className="bg-[#0d7a5f] flex flex-col items-center justify-center transition-all duration-200 tabular-nums"
          >
            <span>{val}%</span>
            <span className="text-[11px] font-normal opacity-90">Val</span>
          </div>
          <div
            style={{ width: `${test}%` }}
            className="bg-[#c27803] flex flex-col items-center justify-center transition-all duration-200 tabular-nums"
          >
            <span>{test}%</span>
            <span className="text-[11px] font-normal opacity-90">Test</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 p-4 bg-slate-50/50 dark:bg-[#07131d]">
            <div className="text-xs font-semibold text-[#1e5f8a] dark:text-sky-400 mb-1">
              Training set ({train}%)
            </div>
            {showFr && (
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Le modèle voit ces données et ajuste ses paramètres. Métaphore : <strong>étudier le cours</strong>.
              </p>
            )}
            {showAr && (
              <p dir="rtl" className="font-arabic-prose text-xs text-slate-700 dark:text-slate-300 mt-1">
                النموذج يرى هذه البيانات ويتعلّم منها. التشبيه: <strong>مذاكرة الدرس</strong>.
              </p>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 p-4 bg-slate-50/50 dark:bg-[#07131d]">
            <div className="text-xs font-semibold text-[#0d7a5f] dark:text-emerald-400 mb-1">
              Validation set ({val}%)
            </div>
            {showFr && (
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Permet de comparer les modèles et choisir k, C, gamma. Métaphore : <strong>examens blancs</strong>.
              </p>
            )}
            {showAr && (
              <p dir="rtl" className="font-arabic-prose text-xs text-slate-700 dark:text-slate-300 mt-1">
                نختار بها أفضل إعدادات (k أو C أو gamma). التشبيه: <strong>امتحانات تجريبية</strong>.
              </p>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 p-4 bg-slate-50/50 dark:bg-[#07131d]">
            <div className="text-xs font-semibold text-[#c27803] dark:text-amber-400 mb-1">
              Test set ({test}%)
            </div>
            {showFr && (
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Utilisé une seule fois à la fin pour estimer la performance future. Métaphore : <strong>examen final</strong>.
              </p>
            )}
            {showAr && (
              <p dir="rtl" className="font-arabic-prose text-xs text-slate-700 dark:text-slate-300 mt-1">
                تُستعمل مرة واحدة في الأخير لقياس الأداء الحقيقي. التشبيه: <strong>الامتحان النهائي</strong>.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const ComplexityCurveVisual: React.FC<VisualProps> = ({ lang }) => {
  const { isDark } = useTheme();
  const [complexity, setComplexity] = useState(50);
  const showFr = lang === 'fr' || lang === 'both';
  const showAr = lang === 'ar' || lang === 'both';

  const calcTrainError = (c: number) => 44 * Math.exp(-0.022 * c) + 2;
  const calcValError = (c: number) => {
    const t = (c - 50) / 50;
    return 18 + 26 * t * t + (c > 50 ? 4 * t : 2 * Math.abs(t));
  };

  const trainErr = calcTrainError(complexity);
  const valErr = calcValError(complexity);

  const regime =
    complexity < 32
      ? {
          labelFr: 'Underfitting (Sous-apprentissage)',
          labelAr: 'نقص الملاءمة (Underfitting)',
          descFr: 'Modèle trop simple : erreurs Train et Validation toutes deux élevées.',
          descAr: 'نموذج بسيط جداً: الأخطاء مرتفعة في الـ Train وفي الـ Validation معاً.',
          tone: 'amber',
        }
      : complexity > 68
      ? {
          labelFr: 'Overfitting (Sur-apprentissage)',
          labelAr: 'فرط الملاءمة (Overfitting)',
          descFr: 'Modèle trop complexe : erreur Train très faible mais il mémorise le bruit → l’erreur Validation remonte.',
          descAr: 'نموذج معقّد جداً: خطأ التدريب منخفض جداً لكنه يحفظ الضجيج ← خطأ الـ Validation يرتفع.',
          tone: 'red',
        }
      : {
          labelFr: 'Bon compromis (Généralisation optimale)',
          labelAr: 'توازن مثالي (تعميم جيد)',
          descFr: 'La structure réelle des données est captée sans mémoriser le bruit.',
          descAr: 'النموذج فهم القاعدة الحقيقية للبيانات ويعمّم بكفاءة عالية.',
          tone: 'teal',
        };

  const width = 560;
  const height = 220;
  const padL = 48;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const toX = (c: number) => padL + (c / 100) * plotW;
  const toY = (err: number) => padT + (1 - Math.min(55, Math.max(0, err)) / 55) * plotH;

  const trainPath = Array.from({ length: 51 }, (_, i) => {
    const c = i * 2;
    return `${i === 0 ? 'M' : 'L'} ${toX(c).toFixed(1)} ${toY(calcTrainError(c)).toFixed(1)}`;
  }).join(' ');

  const valPath = Array.from({ length: 51 }, (_, i) => {
    const c = i * 2;
    return `${i === 0 ? 'M' : 'L'} ${toX(c).toFixed(1)} ${toY(calcValError(c)).toFixed(1)}`;
  }).join(' ');

  const gridColor = isDark ? '#1e3a52' : '#e2e8f0';
  const labelColor = isDark ? '#94a3b8' : '#64748b';
  const markerStroke = isDark ? '#e2e8f0' : '#0f2a40';
  const trainColor = isDark ? '#60a5fa' : '#1e5f8a';
  const valColor = isDark ? '#f87171' : '#b91c1c';

  return (
    <div className="my-8 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0c1f2e] overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0a1a27]">
        {showFr && (
          <h4 className="text-sm font-semibold text-navy-900 dark:text-slate-100">
            Illustration interactive · Complexité du modèle (Underfitting vs Overfitting)
          </h4>
        )}
        {showAr && (
          <p dir="rtl" className="font-arabic-prose text-sm font-semibold text-navy-900 dark:text-slate-100">
            مختبر تفاعلي · تأثير تعقيد النموذج (Underfitting مقابل Overfitting)
          </p>
        )}
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto bg-slate-50/60 dark:bg-[#07131d] rounded-xl border border-slate-200/80 dark:border-slate-800"
          >
            {[10, 20, 30, 40, 50].map((v) => (
              <g key={v}>
                <line
                  x1={padL}
                  y1={toY(v)}
                  x2={width - padR}
                  y2={toY(v)}
                  stroke={gridColor}
                  strokeWidth={1}
                />
                <text
                  x={padL - 8}
                  y={toY(v) + 4}
                  textAnchor="end"
                  fontSize={10}
                  fill={labelColor}
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {v}%
                </text>
              </g>
            ))}

            <rect
              x={toX(32)}
              y={padT}
              width={toX(68) - toX(32)}
              height={plotH}
              fill={isDark ? '#14b88e' : '#0d7a5f'}
              opacity={isDark ? 0.1 : 0.07}
            />

            <path d={trainPath} fill="none" stroke={trainColor} strokeWidth={2.5} />
            <path d={valPath} fill="none" stroke={valColor} strokeWidth={2.5} />

            <line
              x1={toX(complexity)}
              y1={padT}
              x2={toX(complexity)}
              y2={height - padB}
              stroke={markerStroke}
              strokeWidth={1.5}
              strokeDasharray="4 4"
            />
            <circle
              cx={toX(complexity)}
              cy={toY(trainErr)}
              r={5}
              fill={trainColor}
              stroke={isDark ? '#07131d' : '#fff'}
              strokeWidth={2}
            />
            <circle
              cx={toX(complexity)}
              cy={toY(valErr)}
              r={5}
              fill={valColor}
              stroke={isDark ? '#07131d' : '#fff'}
              strokeWidth={2}
            />

            <text x={toX(10)} y={height - 10} fontSize={10} fill={labelColor} textAnchor="start">
              Simple (Underfit)
            </text>
            <text
              x={toX(50)}
              y={height - 10}
              fontSize={10}
              fill={isDark ? '#34d399' : '#0d7a5f'}
              textAnchor="middle"
              fontWeight="600"
            >
              Compromis
            </text>
            <text x={toX(92)} y={height - 10} fontSize={10} fill={labelColor} textAnchor="end">
              Complexe (Overfit)
            </text>
          </svg>

          <div className="flex items-center justify-center gap-6 mt-3 text-xs text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-0.5 bg-[#1e5f8a] dark:bg-sky-400 inline-block" />
              Erreur Train
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-0.5 bg-[#b91c1c] dark:bg-red-400 inline-block" />
              Erreur Validation / Test
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-2 tabular-nums">
              <span>
                {lang === 'ar' ? 'درجة تعقيد النموذج' : 'Complexité du modèle'}
              </span>
              <span className="font-mono font-semibold text-navy-900 dark:text-white">{complexity}%</span>
            </div>
            <input
              type="range"
              min={4}
              max={96}
              value={complexity}
              onChange={(e) => setComplexity(parseInt(e.target.value, 10))}
              className="course-slider w-full"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-3 bg-slate-50/70 dark:bg-[#07131d]">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Erreur Train</div>
              <div className="text-lg font-mono font-semibold text-[#1e5f8a] dark:text-sky-400 tabular-nums">
                {trainErr.toFixed(1)}%
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-3 bg-slate-50/70 dark:bg-[#07131d]">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Erreur Val/Test</div>
              <div className="text-lg font-mono font-semibold text-[#b91c1c] dark:text-red-400 tabular-nums">
                {valErr.toFixed(1)}%
              </div>
            </div>
          </div>

          <div
            className={`rounded-xl border p-4 ${
              regime.tone === 'teal'
                ? 'bg-teal-50 dark:bg-teal-900/30 border-teal-200 dark:border-teal-700/60 text-teal-900 dark:text-emerald-200'
                : regime.tone === 'amber'
                ? 'bg-amber-50 dark:bg-amber-900/25 border-amber-200 dark:border-amber-700/60 text-amber-900 dark:text-amber-200'
                : 'bg-red-50 dark:bg-red-900/25 border-red-200 dark:border-red-800/60 text-red-900 dark:text-red-200'
            }`}
          >
            {showFr && <div className="text-sm font-semibold">{regime.labelFr}</div>}
            {showAr && (
              <div dir="rtl" className="font-arabic-prose text-sm font-semibold">
                {regime.labelAr}
              </div>
            )}
            {showFr && <p className="text-xs mt-1 leading-relaxed">{regime.descFr}</p>}
            {showAr && (
              <p dir="rtl" className="font-arabic-prose text-xs mt-1">
                {regime.descAr}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
