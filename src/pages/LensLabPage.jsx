import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Check, Info, ShoppingCart, ArrowRight } from 'lucide-react';
import { products, formatINR } from '../data/products.js';
import {
  POWER_TYPES,
  LENS_TIERS,
  LENS_COATINGS,
  LENS_ADDONS,
  calculateLensPrice,
} from '../data/lenses.js';
import { useStore } from '../context/StoreContext.jsx';
import ProductImage from '../components/ProductImage.jsx';

export default function LensLabPage() {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type') || 'single-vision';

  const eyeglasses = useMemo(() => products.filter((p) => p.category === 'eyeglasses'), []);
  const [selectedProductId, setSelectedProductId] = useState(eyeglasses[0]?.id || products[0].id);
  const [powerTypeId, setPowerTypeId] = useState(
    POWER_TYPES.some((p) => p.id === initialType) ? initialType : 'single-vision'
  );
  const [tierId, setTierId] = useState('thin-160');
  const [coatingIds, setCoatingIds] = useState(['anti-glare', 'blue-block']);
  const [addonIds, setAddonIds] = useState([]);

  const { addToCart } = useStore();
  const frame = products.find((p) => p.id === selectedProductId) || products[0];

  const breakdown = useMemo(
    () => calculateLensPrice({ powerTypeId, tierId, coatingIds, addonIds }),
    [powerTypeId, tierId, coatingIds, addonIds]
  );

  const toggleId = (list, setList, id) => {
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

  const grandTotal = frame.price + breakdown.totalLensPrice;

  return (
    <div className="bg-white pt-[72px] min-h-screen">
      {/* Header Banner */}
      <section className="bg-black text-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
            Interactive Optical Configurator
          </p>
          <h1 className="mt-2 font-editorial text-4xl sm:text-5xl">LensLab</h1>
          <p className="mt-3 max-w-2xl text-[14.5px] text-white/80 leading-relaxed">
            Pair any frame with your preferred lens type, refractive index thickness, surface coatings, and day-to-night add-ons. Watch the itemized price breakdown update live.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 border border-white/25 px-3.5 py-2 text-[11.5px] text-white/80">
            <Info className="w-3.5 h-3.5 shrink-0" />
            <span>Illustrative pricing. Always confirm lens compatibility with an optometrist.</span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Configuration Steps */}
          <div className="lg:col-span-8 space-y-10">
            {/* Step 0: Select Frame */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-editorial text-2xl">1. Select Base Frame</h2>
                <Link to="/eyeglasses" className="text-[12px] underline underline-offset-4">
                  Browse all
                </Link>
              </div>
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                {eyeglasses.slice(0, 8).map((p) => {
                  const selected = p.id === selectedProductId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedProductId(p.id)}
                      className={`shrink-0 w-[160px] text-left border transition-colors ${
                        selected ? 'border-black bg-[#F5F5F5]' : 'border-[#E5E5E5] bg-white hover:border-black'
                      }`}
                    >
                      <div className="aspect-[1/0.8] bg-[#F5F5F5] p-3">
                        <ProductImage src={p.image} alt={p.name} className="h-full w-full" />
                      </div>
                      <div className="p-2.5">
                        <p className="text-[12px] font-medium truncate">{p.name}</p>
                        <p className="text-[12px] font-semibold mt-0.5">{formatINR(p.price)}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 1: Power Type */}
            <section>
              <h2 className="font-editorial text-2xl mb-4">2. Choose Lens Type</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {POWER_TYPES.map((pt) => {
                  const active = powerTypeId === pt.id;
                  return (
                    <button
                      key={pt.id}
                      type="button"
                      onClick={() => setPowerTypeId(pt.id)}
                      className={`p-4 border text-left transition-colors ${
                        active ? 'border-black bg-black text-white' : 'border-[#E5E5E5] hover:border-black'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[15px] font-semibold">{pt.title}</span>
                        <span className={`text-[10px] px-2 py-0.5 uppercase tracking-wider ${active ? 'bg-white/20 text-white' : 'bg-[#EEF4FF] text-[#1E3A5F]'}`}>
                          {pt.badge}
                        </span>
                      </div>
                      <p className={`mt-1.5 text-[12.5px] ${active ? 'text-white/80' : 'text-[#666666]'}`}>
                        {pt.description}
                      </p>
                      <p className="mt-2.5 text-[12px] font-semibold">
                        {pt.baseFee > 0 ? `+${formatINR(pt.baseFee)}` : 'Base Included'}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            {!breakdown.powerType.skipCustomization && (
              <>
                {/* Step 2: Lens Tier / Index */}
                <section>
                  <h2 className="font-editorial text-2xl mb-4">3. Lens Material &amp; Thickness</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {LENS_TIERS.map((tier) => {
                      const active = tierId === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setTierId(tier.id)}
                          className={`p-5 border text-left flex flex-col justify-between transition-colors ${
                            active ? 'border-black bg-[#F5F5F5] ring-1 ring-black' : 'border-[#E5E5E5] hover:border-black'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] uppercase tracking-widest text-[#666666]">
                                {tier.thickness}
                              </span>
                              {active && <Check className="w-4 h-4 text-black" />}
                            </div>
                            <p className="mt-1.5 text-[15px] font-semibold">{tier.name}</p>
                            <p className="mt-1 text-[12px] text-[#666666]">{tier.recommendedFor}</p>
                            <ul className="mt-3 space-y-1 text-[11.5px] text-[#444444]">
                              {tier.features.map((f) => (
                                <li key={f}>• {f}</li>
                              ))}
                            </ul>
                          </div>
                          <p className="mt-4 pt-3 border-t border-[#E5E5E5] text-[14px] font-semibold">
                            {tier.price === 0 ? 'Included' : `+${formatINR(tier.price)}`}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Step 3: Coatings */}
                <section>
                  <h2 className="font-editorial text-2xl mb-4">4. Explore Coatings</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {LENS_COATINGS.map((c) => {
                      const active = coatingIds.includes(c.id);
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => toggleId(coatingIds, setCoatingIds, c.id)}
                          className={`p-4 border text-left transition-colors ${
                            active ? 'border-black bg-[#F5F5F5] ring-1 ring-black' : 'border-[#E5E5E5] hover:border-black'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[13.5px] font-semibold">{c.name}</span>
                            {active && <Check className="w-4 h-4 shrink-0" />}
                          </div>
                          <p className="mt-1.5 text-[12px] text-[#666666]">{c.description}</p>
                          <p className="mt-3 text-[13px] font-semibold">+{formatINR(c.price)}</p>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Step 4: Add-ons */}
                <section>
                  <h2 className="font-editorial text-2xl mb-4">5. Optional Add-Ons</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {LENS_ADDONS.map((a) => {
                      const active = addonIds.includes(a.id);
                      return (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => toggleId(addonIds, setAddonIds, a.id)}
                          className={`p-4 border text-left transition-colors ${
                            active ? 'border-black bg-[#F5F5F5] ring-1 ring-black' : 'border-[#E5E5E5] hover:border-black'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[13.5px] font-semibold">{a.name}</span>
                            {active && <Check className="w-4 h-4 shrink-0" />}
                          </div>
                          <p className="mt-1.5 text-[12px] text-[#666666]">{a.description}</p>
                          <p className="mt-3 text-[13px] font-semibold">+{formatINR(a.price)}</p>
                        </button>
                      );
                    })}
                  </div>
                </section>
              </>
            )}
          </div>

          {/* Right: Sticky Live Breakdown */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[96px]">
            <div className="border border-black bg-[#FBF9F7]">
              <div className="bg-[#F5F5F5] p-6 border-b border-[#E5E5E5]">
                <ProductImage src={frame.image} alt={frame.name} className="h-44 w-full" />
              </div>
              <div className="p-6">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#666666]">
                  Live Price Breakdown
                </p>
                <h3 className="mt-1 font-editorial text-2xl text-[#111111]">{frame.name}</h3>
                <p className="text-[12px] text-[#666666]">
                  {frame.frameShape} · {frame.material} · {frame.lensWidth}-{frame.bridgeWidth}-{frame.templeLength} mm
                </p>

                <div className="mt-5 pt-4 border-t border-[#DCDCDC] space-y-2.5 text-[13.5px]">
                  <div className="flex justify-between">
                    <span>Frame Price</span>
                    <span className="font-medium">{formatINR(frame.price)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{breakdown.powerType.title}</span>
                    <span className="font-medium">
                      {breakdown.powerFee > 0 ? `+${formatINR(breakdown.powerFee)}` : 'Included'}
                    </span>
                  </div>
                  {breakdown.tier && (
                    <div className="flex justify-between">
                      <span>{breakdown.tier.name}</span>
                      <span className="font-medium">
                        {breakdown.tierFee > 0 ? `+${formatINR(breakdown.tierFee)}` : 'Included'}
                      </span>
                    </div>
                  )}
                  {breakdown.coatings.map((c) => (
                    <div key={c.id} className="flex justify-between text-[#555555]">
                      <span>+ {c.name}</span>
                      <span>{formatINR(c.price)}</span>
                    </div>
                  ))}
                  {breakdown.addons.map((a) => (
                    <div key={a.id} className="flex justify-between text-[#555555]">
                      <span>+ {a.name}</span>
                      <span>{formatINR(a.price)}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-black flex items-baseline justify-between">
                  <span className="text-[13px] font-semibold uppercase tracking-wider">Estimated Total</span>
                  <span className="text-[26px] font-semibold">{formatINR(grandTotal)}</span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      product: frame,
                      variant: frame.variants?.[0],
                      sizeLabel: frame.sizeLabel,
                      quantity: 1,
                      lensPrice: breakdown.totalLensPrice,
                      lensConfig: breakdown.powerType.skipCustomization
                        ? null
                        : {
                            powerTypeId,
                            powerTypeTitle: breakdown.powerType.title,
                            tierId,
                            tierName: breakdown.tier?.name || '',
                            coatings: breakdown.coatings.map((c) => c.name),
                            addons: breakdown.addons.map((a) => a.name),
                          },
                    })
                  }
                  className="mt-5 w-full bg-black text-white py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" /> Add Configured Pair
                </button>

                <Link
                  to={`/product/${frame.id}`}
                  className="mt-3 flex items-center justify-center gap-1.5 text-[12px] text-[#555555] hover:text-black underline underline-offset-4"
                >
                  Inspect frame specifications <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
