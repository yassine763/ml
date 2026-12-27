import React, { useMemo, useState } from 'react';
import { LanguageMode } from '../../types/course';
import { useTheme } from '../../context/ThemeContext';

interface VisualProps {
  lang: LanguageMode;
}

interface DataPoint {
  x: number;
  y: number;
  cls: 'Bénigne' | 'Maligne';
}

const SAMPLE_POINTS: DataPoint[] = [
  { x: 1.2, y: 1.5, cls: 'Bénigne' },
  { x: 1.9, y: 2.4, cls: 'Bénigne' },
  { x: 2.3, y: 1.8, cls: 'Bénigne' },
  { x: 2.8, y: 3.1, cls: 'Bénigne' },
  { x: 3.2, y: 2.6, cls: 'Bénigne' },
  { x: 3.4, y: 3.8, cls: 'Bénigne' },
  { x: 3.6, y: 3.1, cls: 'Bénigne' },
  { x: 4.3, y: 4.2, cls: 'Maligne' },
  { x: 4.7, y: 3.5, cls: 'Maligne' },
  { x: 5.0, y: 4.9, cls: 'Maligne' },
  { x: 5.6, y: 4.4, cls: 'Maligne' },
  { x: 6.1, y: 5.3, cls: 'Maligne' },
  { x: 6.7, y: 4.8, cls: 'Maligne' },
  { x: 7.1, y: 6.0, cls: 'Maligne' },
];

export const KnnSandboxVisual: React.FC<VisualProps> = ({ lang }) => {
  const { isDark } = useTheme();
  const [k, setK] = useState<number>(3);
  const [metric, setMetric] = useState<'euclidean' | 'manhattan'>('euclidean');
  const [weighted, setWeighted] = useState<boolean>(false);
  const [query, setQuery] = useState<{ x: number; y: number }>({ x: 3.9, y: 3.7 });

  const showFr = lang === 'fr' || lang === 'both';
  const showAr = lang === 'ar' || lang === 'both';

  const result = useMemo(() => {
    const withDist = SAMPLE_POINTS.map((pt, idx) => {
      const dx = pt.x - query.x;
      const dy = pt.y - query.y;
      const dist =
        metric === 'euclidean'
          ? Math.sqrt(dx * dx + dy * dy)
          : Math.abs(dx) + Math.abs(dy);
      return { ...pt, idx, dist, weight: 1 / Math.max(dist, 0.05) };
    }).sort((a, b) => a.dist - b.dist);

    const neighbors = withDist.slice(0, k);
    let scoreBenigne = 0;
    let scoreMaligne = 0;
    neighbors.forEach((n) => {
      const vote = weighted ? n.weight : 1;
      if (n.cls === 'Bénigne') scoreBenigne += vote;
      else scoreMaligne += vote;
    });

    const predicted = scoreMaligne > scoreBenigne ? 'Maligne' : 'Bénigne';
    return { neighbors, scoreBenigne, scoreMaligne, predicted };
  }, [k, metric, weighted, query]);

  const width = 460;
  const height = 310;
  const pad = 36;
  const toX = (x: number) => pad + (x / 8) * (width - 2 * pad);
  const toY = (y: number) => height - pad - (y / 7) * (height - 2 * pad);

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * width;
    const sy = ((e.clientY - rect.top) / rect.height) * height;
    const x = Math.min(7.7, Math.max(0.3, ((sx - pad) / (width - 2 * pad)) * 8));
    const y = Math.min(6.7, Math.max(0.3, ((height - pad - sy) / (height - 2 * pad)) * 7));
    setQuery({ x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) });
  };

  const gridColor = isDark ? '#1e3a52' : '#e2e8f0';
  const axisLabel = isDark ? '#94a3b8' : '#475569';
  const benigneColor = isDark ? '#60a5fa' : '#1e5f8a';
  const maligneColor = isDark ? '#34d399' : '#0d7a5f';
  const neighborRing = isDark ? '#f8fafc' : '#0f2a40';

  return (
    <div className="my-8 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0c1f2e] overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0a1a27]">
        {showFr && (
          <h4 className="text-sm font-semibold text-navy-900 dark:text-slate-100">
            Illustration interactive · Effet de k, de la distance et du vote pondéré (1 / d)
          </h4>
        )}
        {showAr && (
          <p dir="rtl" className="font-arabic-prose text-sm font-semibold text-navy-900 dark:text-slate-100">
            مختبر k-NN التفاعلي · اضغط على أي مكان في الرسم لتحريك النقطة الجديدة
          </p>
        )}
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            onClick={handleSvgClick}
            className="w-full h-auto bg-slate-50/60 dark:bg-[#07131d] rounded-xl border border-slate-200 dark:border-slate-800 cursor-crosshair"
          >
            {[1, 2, 3, 4, 5, 6, 7].map((gx) => (
              <line
                key={`gx-${gx}`}
                x1={toX(gx)}
                y1={pad}
                x2={toX(gx)}
                y2={height - pad}
                stroke={gridColor}
                strokeWidth={1}
              />
            ))}
            {[1, 2, 3, 4, 5, 6].map((gy) => (
              <line
                key={`gy-${gy}`}
                x1={pad}
                y1={toY(gy)}
                x2={width - pad}
                y2={toY(gy)}
                stroke={gridColor}
                strokeWidth={1}
              />
            ))}

            {result.neighbors.map((n) => (
              <line
                key={`line-${n.idx}`}
                x1={toX(query.x)}
                y1={toY(query.y)}
                x2={toX(n.x)}
                y2={toY(n.y)}
                stroke={n.cls === 'Bénigne' ? benigneColor : maligneColor}
                strokeWidth={1.6}
                strokeDasharray="4 3"
              />
            ))}

            {SAMPLE_POINTS.map((pt, idx) => {
              const isNeighbor = result.neighbors.some((n) => n.idx === idx);
              return (
                <circle
                  key={idx}
                  cx={toX(pt.x)}
                  cy={toY(pt.y)}
                  r={isNeighbor ? 7.5 : 5.5}
                  fill={pt.cls === 'Bénigne' ? benigneColor : maligneColor}
                  opacity={isNeighbor ? 1 : 0.45}
                  stroke={isNeighbor ? neighborRing : isDark ? '#07131d' : '#ffffff'}
                  strokeWidth={isNeighbor ? 2 : 1.5}
                />
              );
            })}

            <polygon
              points={`${toX(query.x)},${toY(query.y) - 9} ${toX(query.x) + 9},${toY(query.y)} ${toX(query.x)},${toY(query.y) + 9} ${toX(query.x) - 9},${toY(query.y)}`}
              fill="#f59e0b"
              stroke="#ffffff"
              strokeWidth={2}
            />

            <text x={width / 2} y={height - 10} fontSize={11} fill={axisLabel} textAnchor="middle">
              Feature 1 (ex: Taille tumeur)
            </text>
            <text
              x={14}
              y={height / 2}
              fontSize={11}
              fill={axisLabel}
              textAnchor="middle"
              transform={`rotate(-90 14 ${height / 2})`}
            >
              Feature 2 (ex: Texture)
            </text>
          </svg>

          <div className="flex flex-wrap items-center justify-between gap-3 mt-3 text-xs text-slate-600 dark:text-slate-400">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1e5f8a] dark:bg-sky-400" />
                Bénigne
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0d7a5f] dark:bg-emerald-400" />
                Maligne
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rotate-45 bg-[#f59e0b]" />
                {lang === 'ar' ? 'نقطة جديدة' : 'Nouvelle instance'}
              </span>
            </div>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
              ({query.x.toFixed(2)}, {query.y.toFixed(2)})
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div>
            <div className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
              {lang === 'ar' ? 'عدد الجيران (k)' : 'Nombre de voisins (k)'}
            </div>
            <div className="flex gap-1.5 p-1 bg-slate-100 dark:bg-[#07131d] rounded-lg">
              {[1, 3, 5, 7].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setK(val)}
                  className={`flex-1 py-1.5 rounded-md text-xs font-mono font-semibold cursor-pointer transition-colors ${
                    k === val
                      ? 'bg-white dark:bg-[#122a3e] text-navy-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
                  }`}
                >
                  k={val}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
              {lang === 'ar' ? 'دالة المسافة' : 'Fonction de distance'}
            </div>
            <div className="flex gap-1.5 p-1 bg-slate-100 dark:bg-[#07131d] rounded-lg">
              <button
                type="button"
                onClick={() => setMetric('euclidean')}
                className={`flex-1 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                  metric === 'euclidean'
                    ? 'bg-white dark:bg-[#122a3e] text-navy-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
                }`}
              >
                Euclidienne
              </button>
              <button
                type="button"
                onClick={() => setMetric('manhattan')}
                className={`flex-1 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                  metric === 'manhattan'
                    ? 'bg-white dark:bg-[#122a3e] text-navy-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
                }`}
              >
                Manhattan
              </button>
            </div>
          </div>

          <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 cursor-pointer bg-slate-50/60 dark:bg-[#07131d]">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              {lang === 'ar' ? 'تصويت موزون (1 / المسافة)' : 'Vote pondéré (1 / distance)'}
            </span>
            <input
              type="checkbox"
              checked={weighted}
              onChange={(e) => setWeighted(e.target.checked)}
              className="w-4 h-4 accent-[#0d7a5f] dark:accent-emerald-400 cursor-pointer"
            />
          </label>

          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#07131d] p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'ar' ? 'التوقّع النهائي' : 'Classe prédite'}
              </span>
              <span
                className={`text-sm font-bold ${
                  result.predicted === 'Maligne'
                    ? 'text-[#0d7a5f] dark:text-emerald-400'
                    : 'text-[#1e5f8a] dark:text-sky-400'
                }`}
              >
                {result.predicted}
              </span>
            </div>

            <div className="space-y-1.5 text-xs font-mono tabular-nums">
              <div className="flex justify-between">
                <span className="text-[#1e5f8a] dark:text-sky-400">Bénigne</span>
                <span>{weighted ? result.scoreBenigne.toFixed(2) : `${result.scoreBenigne} vote(s)`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#0d7a5f] dark:text-emerald-400">Maligne</span>
                <span>{weighted ? result.scoreMaligne.toFixed(2) : `${result.scoreMaligne} vote(s)`}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-500 dark:text-slate-400 space-y-1 tabular-nums">
              {result.neighbors.slice(0, 3).map((n, i) => (
                <div key={n.idx} className="flex justify-between">
                  <span>
                    #{i + 1} ({n.cls})
                  </span>
                  <span>
                    d={n.dist.toFixed(2)} {weighted ? `· w=${n.weight.toFixed(2)}` : ''}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ScalingCompareVisual: React.FC<VisualProps> = ({ lang }) => {
  const [mode, setMode] = useState<'raw' | 'scaled'>('raw');
  const showFr = lang === 'fr' || lang === 'both';
  const showAr = lang === 'ar' || lang === 'both';

  const rawGap = { age: 10, revenu: 6000 };
  const scaledGap = { age: 0.18, revenu: 0.07 };

  const active = mode === 'raw' ? rawGap : scaledGap;
  const maxVal = mode === 'raw' ? 6000 : 0.22;

  return (
    <div className="my-8 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0c1f2e] overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0a1a27] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          {showFr && (
            <h4 className="text-sm font-semibold text-navy-900 dark:text-slate-100">
              Comparaison chiffrée du cours : Client A (25 ans, 20 000) vs Client B (35 ans, 26 000)
            </h4>
          )}
          {showAr && (
            <p dir="rtl" className="font-arabic-prose text-sm font-semibold text-navy-900 dark:text-slate-100">
              مثال الدرس الرقمي: مقارنة العميل A والعميل B قبل وبعد التطبيع
            </p>
          )}
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-[#07131d] rounded-lg self-start">
          <button
            type="button"
            onClick={() => setMode('raw')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
              mode === 'raw'
                ? 'bg-white dark:bg-[#122a3e] text-navy-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {lang === 'ar' ? 'بدون تطبيع' : 'Sans scaling'}
          </button>
          <button
            type="button"
            onClick={() => setMode('scaled')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
              mode === 'scaled'
                ? 'bg-white dark:bg-[#122a3e] text-navy-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {lang === 'ar' ? 'بعد التطبيع (Min-Max)' : 'Avec scaling'}
          </button>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
                <th className="py-2 text-left font-semibold">Variable</th>
                <th className="py-2 text-right font-semibold">Client A</th>
                <th className="py-2 text-right font-semibold">Client B</th>
                <th className="py-2 text-right font-semibold">
                  {mode === 'raw' ? 'Écart brut' : 'Écart scaled'}
                </th>
              </tr>
            </thead>
            <tbody className="font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300">
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className="py-3 font-sans font-medium text-navy-900 dark:text-slate-100">Âge</td>
                <td className="py-3 text-right">{mode === 'raw' ? '25' : '0.20'}</td>
                <td className="py-3 text-right">{mode === 'raw' ? '35' : '0.38'}</td>
                <td className="py-3 text-right font-bold text-teal-700 dark:text-emerald-400">
                  {mode === 'raw' ? '10' : '0.18'}
                </td>
              </tr>
              <tr>
                <td className="py-3 font-sans font-medium text-navy-900 dark:text-slate-100">Revenu</td>
                <td className="py-3 text-right">{mode === 'raw' ? '20 000' : '0.16'}</td>
                <td className="py-3 text-right">{mode === 'raw' ? '26 000' : '0.23'}</td>
                <td
                  className={`py-3 text-right font-bold ${
                    mode === 'raw'
                      ? 'text-[#c27803] dark:text-amber-400'
                      : 'text-teal-700 dark:text-emerald-400'
                  }`}
                >
                  {mode === 'raw' ? '6 000' : '0.07'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1 tabular-nums">
              <span>{lang === 'ar' ? 'مساهمة العمر (Âge)' : 'Contribution Âge'}</span>
              <span className="font-mono">{active.age}</span>
            </div>
            <div className="h-7 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
              <div
                style={{ width: `${Math.max(2, (active.age / maxVal) * 100)}%` }}
                className="h-full bg-[#0d7a5f] dark:bg-emerald-400 transition-all duration-300 rounded-lg"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1 tabular-nums">
              <span>{lang === 'ar' ? 'مساهمة الدخل (Revenu)' : 'Contribution Revenu'}</span>
              <span className="font-mono">{active.revenu}</span>
            </div>
            <div className="h-7 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
              <div
                style={{ width: `${Math.max(2, (active.revenu / maxVal) * 100)}%` }}
                className={`h-full transition-all duration-300 rounded-lg ${
                  mode === 'raw' ? 'bg-[#d97706] dark:bg-amber-400' : 'bg-[#0d7a5f] dark:bg-emerald-400'
                }`}
              />
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {mode === 'raw'
              ? lang === 'ar'
                ? 'بدون تطبيع، الدخل (6000) يمحو تأثير العمر (10) تماماً داخل معادلة المسافة.'
                : 'Sans scaling, le revenu (6 000) écrase totalement l’âge (10) dans le calcul de la distance euclidienne.'
              : lang === 'ar'
              ? 'بعد التطبيع، يصبح المتغيران متقاربين (0.18 و 0.07) فيتعاونان بشكل عادل داخل المسافة.'
              : 'Après scaling, les deux écarts (0,18 et 0,07) sont enfin du même ordre de grandeur : la distance devient équilibrée.'}
          </p>
        </div>
      </div>
    </div>
  );
};
