import React, { useMemo, useState } from 'react';
import { LanguageMode } from '../../types/course';
import { useTheme } from '../../context/ThemeContext';

interface VisualProps {
  lang: LanguageMode;
}

export const SvmSandboxVisual: React.FC<VisualProps> = ({ lang }) => {
  const { isDark } = useTheme();
  const [kernel, setKernel] = useState<'linear' | 'rbf'>('linear');
  const [cValue, setCValue] = useState<number>(1);
  const [gamma, setGamma] = useState<'low' | 'scale' | 'high'>('scale');

  const showFr = lang === 'fr' || lang === 'both';
  const showAr = lang === 'ar' || lang === 'both';

  const width = 460;
  const height = 290;

  const linearPoints = useMemo(
    () => [
      { x: 95, y: 215, cls: 0, sv: false },
      { x: 120, y: 175, cls: 0, sv: false },
      { x: 145, y: 225, cls: 0, sv: false },
      { x: 170, y: 145, cls: 0, sv: true },
      { x: 195, y: 195, cls: 0, sv: true },
      { x: 225, y: 118, cls: 0, sv: cValue < 10 },
      { x: 255, y: 185, cls: 1, sv: cValue < 10 },
      { x: 285, y: 125, cls: 1, sv: true },
      { x: 315, y: 155, cls: 1, sv: true },
      { x: 345, y: 85, cls: 1, sv: false },
      { x: 365, y: 130, cls: 1, sv: false },
      { x: 335, y: 190, cls: 1, sv: false },
    ],
    [cValue]
  );

  const rbfPoints = useMemo(
    () => [
      { x: 230, y: 145, cls: 1 },
      { x: 205, y: 125, cls: 1 },
      { x: 255, y: 132, cls: 1 },
      { x: 220, y: 170, cls: 1 },
      { x: 250, y: 168, cls: 1 },
      { x: 130, y: 95, cls: 0 },
      { x: 165, y: 65, cls: 0 },
      { x: 295, y: 70, cls: 0 },
      { x: 340, y: 115, cls: 0 },
      { x: 330, y: 195, cls: 0 },
      { x: 285, y: 230, cls: 0 },
      { x: 175, y: 228, cls: 0 },
      { x: 115, y: 165, cls: 0 },
    ],
    []
  );

  const marginPx = cValue <= 0.1 ? 58 : cValue === 1 ? 36 : 16;
  const boundaryStroke = isDark ? '#e2e8f0' : '#0f2a40';
  const marginStroke = isDark ? '#34d399' : '#0d7a5f';
  const cls0Color = isDark ? '#60a5fa' : '#1e5f8a';
  const cls1Color = isDark ? '#f87171' : '#b91c1c';
  const svRing = isDark ? '#fbbf24' : '#c27803';

  return (
    <div className="my-8 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0c1f2e] overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0a1a27] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          {showFr && (
            <h4 className="text-sm font-semibold text-navy-900 dark:text-slate-100">
              Illustration interactive · Hyperplan, Marge, C et Noyau RBF (Gamma)
            </h4>
          )}
          {showAr && (
            <p dir="rtl" className="font-arabic-prose text-sm font-semibold text-navy-900 dark:text-slate-100">
              مختبر SVM التفاعلي · شاهد كيف يتحكّم C و Gamma في شكل الهامش والحد
            </p>
          )}
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-[#07131d] rounded-lg self-start">
          <button
            type="button"
            onClick={() => setKernel('linear')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
              kernel === 'linear'
                ? 'bg-white dark:bg-[#122a3e] text-navy-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Linéaire (C)
          </button>
          <button
            type="button"
            onClick={() => setKernel('rbf')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
              kernel === 'rbf'
                ? 'bg-white dark:bg-[#122a3e] text-navy-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            RBF (Gamma γ)
          </button>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto bg-slate-50/70 dark:bg-[#07131d] rounded-xl border border-slate-200 dark:border-slate-800"
          >
            {kernel === 'linear' ? (
              <>
                <polygon
                  points={`${165 - marginPx},20 ${165 + marginPx},20 ${305 + marginPx},270 ${305 - marginPx},270`}
                  fill={marginStroke}
                  opacity={isDark ? 0.12 : 0.09}
                />
                <line
                  x1={165 - marginPx}
                  y1={20}
                  x2={305 - marginPx}
                  y2={270}
                  stroke={marginStroke}
                  strokeWidth={1.4}
                  strokeDasharray="5 4"
                />
                <line
                  x1={165 + marginPx}
                  y1={20}
                  x2={305 + marginPx}
                  y2={270}
                  stroke={marginStroke}
                  strokeWidth={1.4}
                  strokeDasharray="5 4"
                />
                <line
                  x1={165}
                  y1={20}
                  x2={305}
                  y2={270}
                  stroke={boundaryStroke}
                  strokeWidth={2.5}
                />

                {linearPoints.map((pt, i) => (
                  <g key={i}>
                    {pt.sv && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={11}
                        fill="none"
                        stroke={svRing}
                        strokeWidth={2}
                      />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={6}
                      fill={pt.cls === 0 ? cls0Color : cls1Color}
                      stroke={isDark ? '#07131d' : '#ffffff'}
                      strokeWidth={1.5}
                    />
                  </g>
                ))}

                <text x={24} y={32} fontSize={11} fill={boundaryStroke} fontFamily="IBM Plex Mono, monospace">
                  w·x + b = 0
                </text>
              </>
            ) : (
              <>
                {gamma === 'low' && (
                  <ellipse
                    cx={232}
                    cy={148}
                    rx={96}
                    ry={74}
                    fill={cls1Color}
                    fillOpacity={isDark ? 0.14 : 0.09}
                    stroke={boundaryStroke}
                    strokeWidth={2.2}
                  />
                )}
                {gamma === 'scale' && (
                  <ellipse
                    cx={232}
                    cy={148}
                    rx={64}
                    ry={52}
                    fill={cls1Color}
                    fillOpacity={isDark ? 0.15 : 0.1}
                    stroke={boundaryStroke}
                    strokeWidth={2.2}
                  />
                )}
                {gamma === 'high' && (
                  <>
                    <circle cx={230} cy={145} r={19} fill={cls1Color} fillOpacity={0.18} stroke={boundaryStroke} strokeWidth={2} />
                    <circle cx={205} cy={125} r={16} fill={cls1Color} fillOpacity={0.18} stroke={boundaryStroke} strokeWidth={2} />
                    <circle cx={255} cy={132} r={16} fill={cls1Color} fillOpacity={0.18} stroke={boundaryStroke} strokeWidth={2} />
                    <circle cx={220} cy={170} r={16} fill={cls1Color} fillOpacity={0.18} stroke={boundaryStroke} strokeWidth={2} />
                    <circle cx={250} cy={168} r={16} fill={cls1Color} fillOpacity={0.18} stroke={boundaryStroke} strokeWidth={2} />
                  </>
                )}

                {rbfPoints.map((pt, i) => (
                  <circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r={6}
                    fill={pt.cls === 0 ? cls0Color : cls1Color}
                    stroke={isDark ? '#07131d' : '#ffffff'}
                    strokeWidth={1.5}
                  />
                ))}
              </>
            )}
          </svg>

          <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1e5f8a] dark:bg-sky-400" />
              Classe A
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#b91c1c] dark:bg-red-400" />
              Classe B
            </span>
            {kernel === 'linear' && (
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full border-2 border-[#c27803] dark:border-amber-400" />
                Vecteurs de support
              </span>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          {kernel === 'linear' ? (
            <>
              <div>
                <div className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                  {lang === 'ar' ? 'اختر قيمة المعامل C' : 'Sélectionnez le paramètre C'}
                </div>
                <div className="flex gap-1.5 p-1 bg-slate-100 dark:bg-[#07131d] rounded-lg">
                  {[
                    { v: 0.1, label: 'C = 0.1' },
                    { v: 1, label: 'C = 1' },
                    { v: 100, label: 'C = 100' },
                  ].map((item) => (
                    <button
                      key={item.v}
                      type="button"
                      onClick={() => setCValue(item.v)}
                      className={`flex-1 py-2 rounded-md text-xs font-mono font-semibold cursor-pointer transition-colors ${
                        cValue === item.v
                          ? 'bg-white dark:bg-[#122a3e] text-navy-900 dark:text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#07131d] p-4 space-y-1.5">
                <div className="text-xs font-semibold text-teal-700 dark:text-emerald-300">
                  {cValue === 0.1
                    ? lang === 'ar'
                      ? 'هامش واسع ومرن (Soft Margin)'
                      : 'Marge large et souple (Soft Margin)'
                    : cValue === 1
                    ? lang === 'ar'
                      ? 'توازن قياسي (C = 1)'
                      : 'Compromis standard (C = 1)'
                    : lang === 'ar'
                    ? 'هامش ضيق وصارم (يشبه Hard Margin)'
                    : 'Marge étroite et rigide (proche Hard Margin)'}
                </div>
                {showFr && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {cValue === 0.1
                      ? 'Plus de tolérance aux observations dans la marge → modèle plus robuste face au bruit.'
                      : cValue === 1
                      ? 'Équilibre par défaut entre largeur de la marge et pénalité des erreurs.'
                      : 'Chaque erreur est fortement pénalisée → marge plus fine, risque d’overfitting sur données bruitées.'}
                  </p>
                )}
                {showAr && (
                  <p dir="rtl" className="font-arabic-prose text-xs text-slate-700 dark:text-slate-300">
                    {cValue === 0.1
                      ? 'يسمح ببعض النقاط داخل الهامش للحصول على ممر أمان أوسع وتفادي الـ Overfitting.'
                      : cValue === 1
                      ? 'الإعداد الافتراضي المتوازن بين عرض الممر وتقليل الأخطاء.'
                      : 'يعاقب كل خطأ بقسوة فيضيق الممر، مما قد يضعف قدرة التعميم عند وجود ضجيج.'}
                  </p>
                )}
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                  {lang === 'ar' ? 'اختر قيمة المعامل Gamma (γ)' : 'Sélectionnez Gamma (γ)'}
                </div>
                <div className="flex gap-1.5 p-1 bg-slate-100 dark:bg-[#07131d] rounded-lg">
                  {[
                    { v: 'low' as const, label: '0.01' },
                    { v: 'scale' as const, label: 'scale' },
                    { v: 'high' as const, label: '10.0' },
                  ].map((item) => (
                    <button
                      key={item.v}
                      type="button"
                      onClick={() => setGamma(item.v)}
                      className={`flex-1 py-2 rounded-md text-xs font-mono font-semibold cursor-pointer transition-colors ${
                        gamma === item.v
                          ? 'bg-white dark:bg-[#122a3e] text-navy-900 dark:text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#07131d] p-4 space-y-1.5">
                <div className="text-xs font-semibold text-teal-700 dark:text-emerald-300">
                  {gamma === 'low'
                    ? 'γ = 0.01 · Influence large'
                    : gamma === 'scale'
                    ? 'γ = "scale" · Équilibré'
                    : 'γ = 10.0 · Influence très locale'}
                </div>
                {showFr && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {gamma === 'low'
                      ? 'Chaque point influence une vaste région → frontière circulaire très lisse.'
                      : gamma === 'scale'
                      ? 'La frontière entoure fidèlement le groupe central sans sur-ajuster chaque point.'
                      : 'Chaque point ne crée qu’un petit îlot autour de lui → surapprentissage (overfitting) typique.'}
                  </p>
                )}
                {showAr && (
                  <p dir="rtl" className="font-arabic-prose text-xs text-slate-700 dark:text-slate-300">
                    {gamma === 'low'
                      ? 'كل نقطة تؤثر على منطقة واسعة ← حد فصل ناعم وأملس جداً.'
                      : gamma === 'scale'
                      ? 'قيمة محسوبة تلقائياً تمنح حدوداً طبيعية ومتوازنة حول المجموعة الوسطى.'
                      : 'كل نقطة تصنع فقاعة صغيرة حول نفسها ← حفظ حرفي للبيانات (Overfitting).'}
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
