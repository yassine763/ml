import React, { useMemo, useState } from 'react';
import { LanguageMode } from '../../types/course';

interface VisualProps {
  lang: LanguageMode;
}

const HOG_PRESETS = {
  vertical: [
    [20, 20, 200, 210, 210],
    [20, 22, 198, 212, 215],
    [22, 20, 200, 210, 212],
    [20, 24, 202, 210, 210],
    [22, 20, 200, 212, 214],
  ],
  horizontal: [
    [20, 22, 24, 20, 22],
    [22, 20, 22, 24, 20],
    [200, 202, 198, 204, 200],
    [210, 212, 210, 214, 212],
    [212, 215, 210, 212, 214],
  ],
  diagonal: [
    [20, 20, 25, 190, 210],
    [20, 25, 190, 210, 215],
    [25, 190, 210, 215, 220],
    [190, 210, 215, 220, 220],
    [210, 215, 220, 220, 225],
  ],
};

const BIN_CENTERS = [0, 20, 40, 60, 80, 100, 120, 140, 160];

export const HogLabVisual: React.FC<VisualProps> = ({ lang }) => {
  const [preset, setPreset] = useState<'vertical' | 'horizontal' | 'diagonal'>('vertical');
  const grid = HOG_PRESETS[preset];

  const showFr = lang === 'fr' || lang === 'both';
  const showAr = lang === 'ar' || lang === 'both';

  const analysis = useMemo(() => {
    const bins = Array(9).fill(0) as number[];
    const cellVectors: { r: number; c: number; gx: number; gy: number; mag: number; angle: number }[] = [];

    for (let r = 1; r <= 3; r++) {
      for (let c = 1; c <= 3; c++) {
        const gx = grid[r][c + 1] - grid[r][c - 1];
        const gy = grid[r + 1][c] - grid[r - 1][c];
        const mag = Math.sqrt(gx * gx + gy * gy);
        let angle = (Math.atan2(gy, gx) * 180) / Math.PI;
        if (angle < 0) angle += 180; // unsigned orientation [0, 180)
        if (angle >= 180) angle -= 180;

        cellVectors.push({ r, c, gx, gy, mag, angle });

        // Linear interpolation between two nearest bins (20° spacing)
        if (mag > 0) {
          const exactBin = angle / 20;
          const lower = Math.floor(exactBin) % 9;
          const upper = (lower + 1) % 9;
          const frac = exactBin - Math.floor(exactBin);
          bins[lower] += mag * (1 - frac);
          bins[upper] += mag * frac;
        }
      }
    }

    const center = cellVectors.find((v) => v.r === 2 && v.c === 2)!;
    const maxBin = Math.max(...bins, 1);
    return { bins, center, maxBin };
  }, [grid]);

  return (
    <div className="my-8 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0c1f2e] overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0a1a27] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          {showFr && (
            <h4 className="text-sm font-semibold text-navy-900 dark:text-slate-100">
              Laboratoire HOG · Calcul réel de Gx, Gy, Magnitude et Histogramme 9 bins
            </h4>
          )}
          {showAr && (
            <p dir="rtl" className="font-arabic-prose text-sm font-semibold text-navy-900 dark:text-slate-100">
              مختبر HOG التفاعلي · شاهد كيف يتحوّل تغيّر الإضاءة إلى مدرج من 9 زوايا
            </p>
          )}
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-[#07131d] rounded-lg self-start">
          {[
            { id: 'vertical' as const, label: lang === 'ar' ? 'حافة عمودية' : 'Contour vertical' },
            { id: 'horizontal' as const, label: lang === 'ar' ? 'حافة أفقية' : 'Contour horizontal' },
            { id: 'diagonal' as const, label: lang === 'ar' ? 'حافة مائلة' : 'Contour diagonal' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPreset(item.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                preset === item.id
                  ? 'bg-white dark:bg-[#122a3e] text-navy-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* 5x5 grayscale pixel matrix */}
        <div className="lg:col-span-4 flex flex-col items-center">
          <div className="grid grid-cols-5 gap-1 p-2 rounded-xl bg-slate-100 dark:bg-[#07131d] border border-slate-200 dark:border-slate-700">
            {grid.map((row, r) =>
              row.map((val, c) => {
                const isCenter = r === 2 && c === 2;
                const dark = val < 120;
                return (
                  <div
                    key={`${r}-${c}`}
                    style={{ backgroundColor: `rgb(${val}, ${val}, ${val})` }}
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded flex items-center justify-center font-mono text-[10px] font-semibold tabular-nums ${
                      dark ? 'text-white' : 'text-slate-900'
                    } ${isCenter ? 'ring-2 ring-[#0d7a5f] dark:ring-emerald-400' : ''}`}
                  >
                    {val}
                  </div>
                );
              })
            )}
          </div>
          <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-3 text-center tabular-nums">
            Pixel central : Gx={analysis.center.gx} · Gy={analysis.center.gy} · M=
            {analysis.center.mag.toFixed(0)} · θ={analysis.center.angle.toFixed(0)}°
          </p>
        </div>

        {/* 9-bin Histogram */}
        <div className="lg:col-span-8">
          <div className="text-xs font-medium text-slate-600 dark:text-slate-300 mb-3">
            {lang === 'ar'
              ? 'المدرج التكراري غير الموقّع (0° إلى 160° بخطوة 20° مع توزيع خطي)'
              : 'Histogramme d’orientations non signées (9 bins, interpolation linéaire)'}
          </div>
          <div className="h-44 flex items-end gap-2 px-3 pt-4 pb-2 rounded-xl bg-slate-50 dark:bg-[#07131d] border border-slate-200 dark:border-slate-800">
            {analysis.bins.map((val, i) => {
              const pct = (val / analysis.maxBin) * 100;
              return (
                <div key={BIN_CENTERS[i]} className="flex-1 flex flex-col items-center h-full justify-end">
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mb-1 tabular-nums">
                    {val > 1 ? Math.round(val) : ''}
                  </span>
                  <div
                    style={{ height: `${Math.max(2, pct)}%` }}
                    className="w-full rounded-t-md bg-[#0d7a5f] dark:bg-emerald-400 transition-all duration-300"
                  />
                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 mt-2 tabular-nums">
                    {BIN_CENTERS[i]}°
                  </span>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
            {preset === 'vertical'
              ? lang === 'ar'
                ? 'الحافة عمودية لكن التدرّج أفقي (0°) — لأن التدرّج يكون دائماً عمودياً على اتجاه الحافة!'
                : 'Le contour est vertical mais le gradient pointe à 0° (horizontal) : le gradient est toujours perpendiculaire au contour.'
              : preset === 'horizontal'
              ? lang === 'ar'
                ? 'الحافة أفقية لكن التدرّج عمودي (قريب من 90°)، فتتركز الأصوات عند خانة 80° و 100°.'
                : 'Le contour est horizontal, donc le gradient est vertical (90°) : le vote se répartit par interpolation linéaire entre 80° et 100°.'
              : lang === 'ar'
              ? 'الحافة مائلة، فينشط التدرّج عند الزوايا القريبة من 120°–140° حسب اتجاه التغيّر.'
              : 'Le contour est diagonal : les votes se concentrent autour de l’angle perpendiculaire correspondant.'}
          </p>
        </div>
      </div>
    </div>
  );
};

// Clockwise order matching Dr. Sidhom's slide 19:
// weights: top-left=1, top=2, top-right=4, right=8, bottom-right=16, bottom=32, bottom-left=64, left=128
const LBP_ORDER = [
  { r: 0, c: 0, w: 1 },
  { r: 0, c: 1, w: 2 },
  { r: 0, c: 2, w: 4 },
  { r: 1, c: 2, w: 8 },
  { r: 2, c: 2, w: 16 },
  { r: 2, c: 1, w: 32 },
  { r: 2, c: 0, w: 64 },
  { r: 1, c: 0, w: 128 },
];

export const LbpLabVisual: React.FC<VisualProps> = ({ lang }) => {
  const [matrix, setMatrix] = useState<number[][]>([
    [55, 60, 40],
    [65, 50, 30],
    [80, 70, 45],
  ]);

  const showFr = lang === 'fr' || lang === 'both';
  const showAr = lang === 'ar' || lang === 'both';

  const center = matrix[1][1];

  const calc = useMemo(() => {
    let total = 0;
    const bitsByPos: Record<string, number> = {};
    const bitsOrdered: number[] = [];

    LBP_ORDER.forEach(({ r, c, w }) => {
      const bit = matrix[r][c] >= center ? 1 : 0;
      bitsByPos[`${r}-${c}`] = bit;
      bitsOrdered.push(bit);
      if (bit === 1) total += w;
    });

    const binaryStr = [...bitsOrdered].reverse().join('');
    return { total, bitsByPos, binaryStr };
  }, [matrix, center]);

  const toggleNeighbor = (r: number, c: number) => {
    if (r === 1 && c === 1) return;
    setMatrix((prev) =>
      prev.map((row, ri) =>
        row.map((val, ci) => {
          if (ri === r && ci === c) {
            return val >= center ? Math.max(10, center - 15) : Math.min(240, center + 20);
          }
          return val;
        })
      )
    );
  };

  const resetSlideExample = () => {
    setMatrix([
      [55, 60, 40],
      [65, 50, 30],
      [80, 70, 45],
    ]);
  };

  return (
    <div className="my-8 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0c1f2e] overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0a1a27] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          {showFr && (
            <h4 className="text-sm font-semibold text-navy-900 dark:text-slate-100">
              Laboratoire LBP 3×3 · Exemple exact du cours (cliquez sur un voisin pour basculer 0 ↔ 1)
            </h4>
          )}
          {showAr && (
            <p dir="rtl" className="font-arabic-prose text-sm font-semibold text-navy-900 dark:text-slate-100">
              مختبر LBP التفاعلي · اضغط على أي بكسل مجاور لتجربة تغيّر البت والشفرة النهائية
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={resetSlideExample}
          className="text-xs px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0c1f2e] hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium cursor-pointer self-start"
        >
          {lang === 'ar' ? 'إرجاع مثال الدرس (227)' : 'Exemple du cours (227)'}
        </button>
      </div>

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Matrix 1: Raw intensities */}
          <div className="flex flex-col items-center">
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2">
              1. {lang === 'ar' ? 'قيم البكسلات (اضغط للتغيير)' : 'Image locale (cliquable)'}
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {matrix.map((row, r) =>
                row.map((val, c) => {
                  const isCenter = r === 1 && c === 1;
                  const brighter = val >= center;
                  return (
                    <button
                      key={`raw-${r}-${c}`}
                      type="button"
                      onClick={() => toggleNeighbor(r, c)}
                      disabled={isCenter}
                      className={`w-14 h-14 rounded-lg font-mono text-sm font-semibold border transition-colors tabular-nums ${
                        isCenter
                          ? 'bg-navy-900 dark:bg-slate-950 text-white border-navy-900 dark:border-slate-600 cursor-default'
                          : brighter
                          ? 'bg-teal-50 dark:bg-teal-900/40 text-teal-800 dark:text-emerald-200 border-teal-200 dark:border-teal-700 hover:bg-teal-100 dark:hover:bg-teal-900/60 cursor-pointer'
                          : 'bg-red-50 dark:bg-red-900/35 text-red-800 dark:text-red-200 border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-900/50 cursor-pointer'
                      }`}
                    >
                      {val}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Matrix 2: Binary threshold */}
          <div className="flex flex-col items-center">
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2">
              2. {lang === 'ar' ? 'النمط الثنائي (g_p ≥ 50 → 1)' : 'Seuillage (g_p ≥ 50 → 1)'}
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const isCenter = r === 1 && c === 1;
                  const bit = calc.bitsByPos[`${r}-${c}`];
                  return (
                    <div
                      key={`bit-${r}-${c}`}
                      className={`w-14 h-14 rounded-lg font-mono text-base font-bold border flex items-center justify-center ${
                        isCenter
                          ? 'bg-navy-900 dark:bg-slate-950 text-white border-navy-900 dark:border-slate-600'
                          : bit === 1
                          ? 'bg-[#0d7a5f] dark:bg-emerald-500 text-white dark:text-[#07131d] border-[#0d7a5f] dark:border-emerald-500'
                          : 'bg-slate-100 dark:bg-[#07131d] text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {isCenter ? 'gc' : bit}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Matrix 3: Weights 2^p */}
          <div className="flex flex-col items-center">
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2">
              3. {lang === 'ar' ? 'الأوزان (قوى العدد 2)' : 'Poids (puissances de 2)'}
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const isCenter = r === 1 && c === 1;
                  const entry = LBP_ORDER.find((o) => o.r === r && o.c === c);
                  const active = entry && calc.bitsByPos[`${r}-${c}`] === 1;
                  return (
                    <div
                      key={`w-${r}-${c}`}
                      className={`w-14 h-14 rounded-lg font-mono text-xs font-semibold border flex items-center justify-center tabular-nums ${
                        isCenter
                          ? 'bg-navy-900 dark:bg-slate-950 text-white border-navy-900 dark:border-slate-600'
                          : active
                          ? 'bg-teal-50 dark:bg-teal-900/40 text-teal-800 dark:text-emerald-200 border-teal-300 dark:border-teal-600'
                          : 'bg-slate-50 dark:bg-[#07131d] text-slate-400 dark:text-slate-500 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      {isCenter ? '—' : entry?.w}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Result summary */}
        <div
          dir="ltr"
          className="rounded-xl bg-navy-950 dark:bg-[#050e17] border border-transparent dark:border-slate-700/80 text-white px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 font-mono tabular-nums"
        >
          <div className="text-xs text-slate-300">
            Code binaire (poids 128→1) :{' '}
            <span className="text-emerald-300 font-semibold text-sm">{calc.binaryStr}₂</span>
          </div>
          <div className="text-sm font-bold text-white">
            LBP = <span className="text-amber-300 text-lg">{calc.total}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
