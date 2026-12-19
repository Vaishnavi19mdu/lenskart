import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Ruler, Info, ArrowRight, Scale, X, Check } from 'lucide-react';
import { products, FRAME_SHAPES, formatINR } from '../data/products.js';
import { useStore } from '../context/StoreContext.jsx';
import { analyzeFrameFit, formatDelta, FIT_PRESETS } from '../utils/frameFit.js';
import ProductImage from '../components/ProductImage.jsx';

function CompatibilityRing({ score }) {
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const strokeColor = score >= 92 ? '#059669' : score >= 82 ? '#111111' : '#737373';

  return (
    <div className="relative h-14 w-14 shrink-0 flex items-center justify-center">
      <svg className="h-14 w-14 -rotate-90" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r={radius} fill="none" stroke="#E5E5E5" strokeWidth="4" />
        <circle
          cx="30"
          cy="30"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="butt"
          className="transition-all duration-500"
        />
      </svg>
      <span className="absolute text-[13px] font-bold text-[#111111]">{score}%</span>
    </div>
  );
}

export default function FrameFitPage() {
  const { frameFitPrefs, setFrameFitPrefs, compareIds, toggleCompare, clearCompare, addToCart } = useStore();
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [shapeFilter, setShapeFilter] = useState('All');

  const updatePref = (key, value) => {
    setFrameFitPrefs((prev) => ({ ...prev, [key]: Number(value) }));
  };

  const rankedFrames = useMemo(() => {
    return products
      .filter((p) => {
        if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
        if (shapeFilter !== 'All' && p.frameShape !== shapeFilter) return false;
        return true;
      })
      .map((frame) => ({
        frame,
        fit: analyzeFrameFit(frameFitPrefs, frame),
      }))
      .sort((a, b) => b.fit.score - a.fit.score);
  }, [frameFitPrefs, categoryFilter, shapeFilter]);

  const compareItems = useMemo(
    () =>
      compareIds
        .map((id) => {
          const frame = products.find((p) => p.id === id);
          return frame ? { frame, fit: analyzeFrameFit(frameFitPrefs, frame) } : null;
        })
        .filter(Boolean),
    [compareIds, frameFitPrefs]
  );

  return (
    <div className="bg-white pt-[72px] min-h-screen">
      {/* Editorial Hero */}
      <section className="bg-black text-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <span className="inline-flex items-center gap-1.5 border border-white/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]">
            <Ruler className="w-3 h-3" /> Signature Innovation
          </span>
          <h1 className="mt-4 font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
            FrameFit — Find Frames That Fit You.
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] text-white/80 leading-relaxed">
            Compare your preferred eyewear dimensions against every frame in our catalog. Every score explains the exact millimeter difference across lens width, nose bridge, and temple length.
          </p>
          <div className="mt-5 flex items-start gap-2 bg-white/10 border border-white/20 px-4 py-3 text-[12px] text-white/85 max-w-2xl">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              <strong>Sizing Disclaimer:</strong> FrameFit is an approximate sizing aid based on catalog dimensions, not a guaranteed physical fit or professional optician assessment.
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Control Panel */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[96px] space-y-6">
            <div className="border border-black bg-[#FBF9F7] p-6">
              <h2 className="font-editorial text-2xl text-[#111111]">Your Measurements</h2>
              <p className="mt-1 text-[12.5px] text-[#666666]">
                Check the inside temple arm of a pair you already love (e.g., 51 □ 19 – 145).
              </p>

              {/* Quick Presets */}
              <div className="mt-4 flex flex-wrap gap-2">
                {FIT_PRESETS.map((preset) => {
                  const active =
                    frameFitPrefs.preferredLensWidth === preset.preferredLensWidth &&
                    frameFitPrefs.preferredBridgeWidth === preset.preferredBridgeWidth &&
                    frameFitPrefs.preferredTempleLength === preset.preferredTempleLength;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        setFrameFitPrefs({
                          preferredLensWidth: preset.preferredLensWidth,
                          preferredBridgeWidth: preset.preferredBridgeWidth,
                          preferredTempleLength: preset.preferredTempleLength,
                        })
                      }
                      className={`px-3 py-1.5 text-[11.5px] border transition-colors ${
                        active
                          ? 'border-black bg-black text-white font-medium'
                          : 'border-[#DCDCDC] bg-white hover:border-black'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              {/* Technical SVG Diagram */}
              <div className="mt-6 bg-white border border-[#E5E5E5] p-4">
                <svg viewBox="0 0 320 120" className="w-full h-auto" aria-label="Eyewear measurement diagram">
                  {/* Front glasses diagram */}
                  <rect x="28" y="34" width="96" height="58" rx="10" fill="none" stroke="#111111" strokeWidth="3" />
                  <rect x="176" y="34" width="96" height="58" rx="10" fill="none" stroke="#111111" strokeWidth="3" />
                  <path d="M124 54 Q150 40 176 54" fill="none" stroke="#111111" strokeWidth="3" />
                  <line x1="12" y1="44" x2="28" y2="48" stroke="#111111" strokeWidth="3" />
                  <line x1="272" y1="48" x2="288" y2="44" stroke="#111111" strokeWidth="3" />

                  {/* Lens width callout */}
                  <line x1="30" y1="22" x2="122" y2="22" stroke="#111111" strokeWidth="1.2" strokeDasharray="3 2" />
                  <text x="76" y="15" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#111111">
                    Lens {frameFitPrefs.preferredLensWidth} mm
                  </text>

                  {/* Bridge callout */}
                  <line x1="125" y1="106" x2="175" y2="106" stroke="#111111" strokeWidth="1.2" />
                  <text x="150" y="117" textAnchor="middle" fontSize="10" fontWeight="600" fill="#111111">
                    Bridge {frameFitPrefs.preferredBridgeWidth} mm
                  </text>

                  {/* Temple note */}
                  <text x="224" y="15" textAnchor="middle" fontSize="10" fill="#666666">
                    Temple {frameFitPrefs.preferredTempleLength} mm
                  </text>
                </svg>
              </div>

              {/* Sliders + Numeric Inputs */}
              <div className="mt-6 space-y-5">
                {[
                  {
                    key: 'preferredLensWidth',
                    label: 'Preferred Lens Width',
                    weight: 'Weight: 3×',
                    min: 44,
                    max: 60,
                  },
                  {
                    key: 'preferredBridgeWidth',
                    label: 'Preferred Bridge Width',
                    weight: 'Weight: 2×',
                    min: 14,
                    max: 24,
                  },
                  {
                    key: 'preferredTempleLength',
                    label: 'Preferred Temple Length',
                    weight: 'Weight: 1×',
                    min: 132,
                    max: 155,
                  },
                ].map((ctrl) => (
                  <div key={ctrl.key}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <label className="text-[13px] font-medium text-[#111111]">{ctrl.label}</label>
                        <span className="ml-2 text-[10px] text-[#757575]">{ctrl.weight}</span>
                      </div>
                      <div className="flex items-center gap-1 border border-[#DCDCDC] bg-white px-2 py-0.5">
                        <input
                          type="number"
                          min={ctrl.min}
                          max={ctrl.max}
                          value={frameFitPrefs[ctrl.key]}
                          onChange={(e) => {
                            const v = Math.max(ctrl.min, Math.min(ctrl.max, Number(e.target.value) || ctrl.min));
                            updatePref(ctrl.key, v);
                          }}
                          className="w-10 text-right text-[13px] font-semibold outline-none bg-transparent"
                        />
                        <span className="text-[11px] text-[#666666]">mm</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={ctrl.min}
                      max={ctrl.max}
                      value={frameFitPrefs[ctrl.key]}
                      onChange={(e) => updatePref(ctrl.key, e.target.value)}
                      className="framefit-slider"
                    />
                    <div className="flex justify-between text-[10px] text-[#757575] mt-1">
                      <span>{ctrl.min} mm</span>
                      <span>{ctrl.max} mm</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-[#DCDCDC] text-[11px] text-[#666666] leading-relaxed">
                <strong>Scoring formula:</strong>{' '}
                <code className="bg-white px-1 py-0.5 border border-[#E5E5E5]">
                  100 − |Δlens|×3 − |Δbridge|×2 − |Δtemple|×1
                </code>
              </div>
            </div>
          </aside>

          {/* Right: Ranked Results & Side-by-Side Comparison */}
          <div className="lg:col-span-8 space-y-6">
            {/* Filters bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E5E5]">
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#111111]">
                  Ranked Compatibility ({rankedFrames.length})
                </h2>
                <p className="text-[12.5px] text-[#666666]">
                  Top match: <strong>{rankedFrames[0]?.frame.name}</strong> at{' '}
                  <strong>{rankedFrames[0]?.fit.score}%</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {['all', 'eyeglasses', 'sunglasses'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-1.5 text-[12px] capitalize border ${
                      categoryFilter === cat
                        ? 'border-black bg-black text-white'
                        : 'border-[#DCDCDC] hover:border-black'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
                <select
                  value={shapeFilter}
                  onChange={(e) => setShapeFilter(e.target.value)}
                  className="border border-[#DCDCDC] px-3 py-1.5 text-[12px] bg-white outline-none focus:border-black"
                  aria-label="Filter by shape"
                >
                  <option value="All">All Shapes</option>
                  {FRAME_SHAPES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Side-by-Side Comparison Matrix */}
            {compareItems.length > 0 && (
              <div className="border border-black bg-[#FBF9F7] p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Scale className="w-4 h-4" />
                    <h3 className="text-[14px] font-semibold uppercase tracking-wider">
                      Comparing {compareItems.length} / 3 Frames
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={clearCompare}
                    className="text-[11.5px] underline underline-offset-4 hover:opacity-70"
                  >
                    Clear Compare
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-[12.5px] border-collapse">
                    <thead>
                      <tr className="border-b border-[#DCDCDC]">
                        <th className="py-2 pr-3 text-left text-[#666666] font-medium">Metric</th>
                        {compareItems.map(({ frame }) => (
                          <th key={frame.id} className="py-2 px-3 text-left min-w-[160px]">
                            <div className="flex items-start justify-between gap-2">
                              <Link to={`/product/${frame.id}`} className="font-semibold hover:underline">
                                {frame.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() => toggleCompare(frame.id)}
                                aria-label={`Remove ${frame.name} from compare`}
                              >
                                <X className="w-3.5 h-3.5 text-[#666666]" />
                              </button>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E5E5]">
                      <tr>
                        <td className="py-2.5 pr-3 text-[#666666]">Compatibility</td>
                        {compareItems.map(({ frame, fit }) => (
                          <td key={frame.id} className="py-2.5 px-3 font-bold text-[14px]">
                            {fit.score}% <span className="text-[11px] font-normal text-[#666666]">({fit.tier})</span>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-3 text-[#666666]">Lens Width</td>
                        {compareItems.map(({ frame, fit }) => (
                          <td key={frame.id} className="py-2.5 px-3">
                            {frame.lensWidth} mm <span className="text-[#666666]">({formatDelta(fit.lensDiff)})</span>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-3 text-[#666666]">Bridge Width</td>
                        {compareItems.map(({ frame, fit }) => (
                          <td key={frame.id} className="py-2.5 px-3">
                            {frame.bridgeWidth} mm <span className="text-[#666666]">({formatDelta(fit.bridgeDiff)})</span>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-3 text-[#666666]">Temple Length</td>
                        {compareItems.map(({ frame, fit }) => (
                          <td key={frame.id} className="py-2.5 px-3">
                            {frame.templeLength} mm <span className="text-[#666666]">({formatDelta(fit.templeDiff)})</span>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-3 text-[#666666]">Shape / Material</td>
                        {compareItems.map(({ frame }) => (
                          <td key={frame.id} className="py-2.5 px-3">
                            {frame.frameShape} · {frame.material}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-3 text-[#666666]">Price</td>
                        {compareItems.map(({ frame }) => (
                          <td key={frame.id} className="py-2.5 px-3 font-semibold">{formatINR(frame.price)}</td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Ranked Recommendations List */}
            <div className="space-y-4">
              {rankedFrames.map(({ frame, fit }, idx) => {
                const compared = compareIds.includes(frame.id);
                return (
                  <article
                    key={frame.id}
                    className="border border-[#E5E5E5] bg-white hover:border-black transition-colors p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-5"
                  >
                    <Link
                      to={`/product/${frame.id}`}
                      className="relative bg-[#F5F5F5] aspect-[4/3] sm:aspect-square p-3 flex items-center justify-center"
                    >
                      {idx < 3 && (
                        <span className="absolute top-2 left-2 bg-black text-white px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase">
                          #{idx + 1}
                        </span>
                      )}
                      <ProductImage src={frame.image} alt={frame.name} className="h-full w-full" />
                    </Link>

                    <div className="flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-[11px] uppercase tracking-[0.1em] text-[#666666]">
                              {frame.brand} · {frame.frameShape} · {frame.material}
                            </p>
                            <Link
                              to={`/product/${frame.id}`}
                              className="mt-0.5 block font-editorial text-2xl text-[#111111] hover:underline"
                            >
                              {frame.name}
                            </Link>
                            <span className={`mt-1.5 inline-block border px-2 py-0.5 text-[10.5px] font-semibold ${fit.tierColor}`}>
                              {fit.tier}
                            </span>
                          </div>
                          <CompatibilityRing score={fit.score} />
                        </div>

                        <p className="mt-3 text-[13px] text-[#555555]">{fit.explanation}</p>

                        {/* Measurement Delta Chips */}
                        <div className="mt-3 grid grid-cols-3 gap-2">
                          {[
                            { label: 'Lens', val: `${frame.lensWidth} mm`, delta: fit.lensDiff },
                            { label: 'Bridge', val: `${frame.bridgeWidth} mm`, delta: fit.bridgeDiff },
                            { label: 'Temple', val: `${frame.templeLength} mm`, delta: fit.templeDiff },
                          ].map((m) => (
                            <div key={m.label} className="bg-[#F5F5F5] border border-[#E5E5E5] px-2.5 py-2">
                              <p className="text-[10px] uppercase tracking-wider text-[#666666]">{m.label}</p>
                              <p className="text-[12.5px] font-semibold text-[#111111]">{m.val}</p>
                              <p
                                className={`text-[10.5px] font-medium ${
                                  m.delta === 0 ? 'text-emerald-700' : Math.abs(m.delta) <= 2 ? 'text-[#555555]' : 'text-amber-700'
                                }`}
                              >
                                {formatDelta(m.delta)}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#F0F0F0]">
                        <div className="flex items-baseline gap-2">
                          <span className="text-[16px] font-semibold">{formatINR(frame.price)}</span>
                          <span className="text-[12px] text-[#757575] line-through">{formatINR(frame.originalPrice)}</span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleCompare(frame.id)}
                            className={`px-3.5 py-2 text-[11.5px] font-semibold uppercase tracking-wider border inline-flex items-center gap-1.5 transition-colors ${
                              compared
                                ? 'border-black bg-black text-white'
                                : 'border-[#DCDCDC] hover:border-black'
                            }`}
                          >
                            {compared ? <Check className="w-3.5 h-3.5" /> : <Scale className="w-3.5 h-3.5" />}
                            {compared ? 'Comparing' : 'Compare'}
                          </button>

                          <button
                            type="button"
                            onClick={() => addToCart({ product: frame, quantity: 1 })}
                            className="border border-black px-3.5 py-2 text-[11.5px] font-semibold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                          >
                            Add Frame
                          </button>

                          <Link
                            to={`/product/${frame.id}`}
                            className="bg-black text-white px-4 py-2 text-[11.5px] font-semibold uppercase tracking-wider hover:bg-neutral-800 inline-flex items-center gap-1"
                          >
                            View <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
