import { useState, useEffect, useMemo } from 'react';
import { X, Check, ArrowRight, ArrowLeft, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';
import {
  POWER_TYPES,
  LENS_TIERS,
  LENS_COATINGS,
  LENS_ADDONS,
  calculateLensPrice,
} from '../data/lenses.js';
import { formatINR } from '../data/products.js';

export default function LensLabDrawer() {
  const { lensLabState, closeLensLab, addToCart } = useStore();
  const { open, product, variant, sizeLabel, quantity = 1 } = lensLabState;

  const [step, setStep] = useState(1);
  const [powerTypeId, setPowerTypeId] = useState('single-vision');
  const [tierId, setTierId] = useState('standard-150');
  const [coatingIds, setCoatingIds] = useState(['blue-block']);
  const [addonIds, setAddonIds] = useState([]);
  const [rx, setRx] = useState({ rightSph: '-1.00', leftSph: '-1.00', pd: '62' });

  useEffect(() => {
    if (open) {
      setStep(1);
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
    return undefined;
  }, [open]);

  const breakdown = useMemo(
    () => calculateLensPrice({ powerTypeId, tierId, coatingIds, addonIds }),
    [powerTypeId, tierId, coatingIds, addonIds]
  );

  if (!open || !product) return null;

  const toggleId = (list, setList, id) => {
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

  const framePrice = product.price;
  const grandTotal = framePrice + breakdown.totalLensPrice;

  const handleConfirm = () => {
    addToCart({
      product,
      variant,
      sizeLabel,
      quantity,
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
            rx: breakdown.powerType.needsRx ? rx : null,
          },
    });
    closeLensLab();
  };

  return (
    <div className="fixed inset-0 z-[95] flex justify-end">
      <div className="fixed inset-0 bg-black/50 animate-fade-in" onClick={closeLensLab} aria-hidden="true" />
      <aside
        className="relative z-10 w-full max-w-[520px] bg-white h-full flex flex-col shadow-2xl animate-drawer-right"
        role="dialog"
        aria-modal="true"
        aria-label="LensLab Drawer"
      >
        {/* Top Bar */}
        <div className="px-6 h-[68px] border-b border-[#E5E5E5] flex items-center justify-between">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#666666]">
              LensLab Customizer
            </p>
            <h2 className="font-editorial text-xl text-[#111111] truncate max-w-[340px]">
              {product.name}
            </h2>
          </div>
          <button type="button" onClick={closeLensLab} aria-label="Close LensLab" className="p-2 -mr-2 hover:bg-[#F5F5F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3-Step Indicator echoing live Lenskart */}
        <div className="grid grid-cols-3 border-b border-[#E5E5E5] text-[12px]">
          {[
            { num: 1, label: 'Power Type' },
            { num: 2, label: 'Lenses & Coats' },
            { num: 3, label: 'Summary' },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num)}
              className={`py-3 px-2 border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
                step === s.num
                  ? 'border-emerald-600 font-semibold text-black'
                  : step > s.num
                  ? 'border-emerald-200 text-emerald-700'
                  : 'border-transparent text-[#757575]'
              }`}
            >
              <span className="h-5 w-5 rounded-full border border-current flex items-center justify-center text-[10px]">
                {step > s.num ? <Check className="w-3 h-3" /> : s.num}
              </span>
              <span className="hidden sm:inline">{s.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          <div className="flex items-start gap-2 bg-[#EEF4FF] border border-blue-100 p-3 text-[11.5px] text-[#1E3A5F]">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Illustrative pricing. Confirm optical lens compatibility with an eye-care specialist.</span>
          </div>

          {step === 1 && (
            <div className="space-y-3">
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#666666]">
                1. Choose Power Type
              </p>
              {POWER_TYPES.map((pt) => {
                const selected = powerTypeId === pt.id;
                return (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => {
                      setPowerTypeId(pt.id);
                      if (pt.skipCustomization) setStep(3);
                      else setStep(2);
                    }}
                    className={`w-full text-left p-4 border transition-all ${
                      selected
                        ? 'border-black bg-[#F5F5F5] shadow-sm'
                        : 'border-[#E5E5E5] bg-white hover:border-black'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[15px] font-semibold text-[#111111]">{pt.title}</p>
                        <p className="mt-1 text-[12.5px] text-[#666666]">{pt.description}</p>
                      </div>
                      <span className="shrink-0 bg-[#EEF4FF] text-[#1E3A5F] px-2 py-0.5 text-[10px] font-semibold">
                        {pt.badge}
                      </span>
                    </div>
                    {pt.baseFee > 0 && (
                      <p className="mt-2 text-[12px] font-semibold">+{formatINR(pt.baseFee)}</p>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {step === 2 && !breakdown.powerType.skipCustomization && (
            <div className="space-y-6">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#666666] mb-3">
                  2. Select Lens Thickness
                </p>
                <div className="space-y-2.5">
                  {LENS_TIERS.map((tier) => {
                    const selected = tierId === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setTierId(tier.id)}
                        className={`w-full text-left p-4 border transition-colors ${
                          selected ? 'border-black bg-[#F5F5F5]' : 'border-[#E5E5E5] hover:border-black'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[14px] font-semibold">{tier.name}</span>
                          <span className="text-[13px] font-semibold">
                            {tier.price === 0 ? 'Included' : `+${formatINR(tier.price)}`}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[12px] text-[#666666]">
                          {tier.tagline} · {tier.recommendedFor}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#666666] mb-3">
                  Coatings
                </p>
                <div className="space-y-2">
                  {LENS_COATINGS.map((coat) => {
                    const active = coatingIds.includes(coat.id);
                    return (
                      <button
                        key={coat.id}
                        type="button"
                        onClick={() => toggleId(coatingIds, setCoatingIds, coat.id)}
                        className={`w-full text-left p-3.5 border flex items-start justify-between gap-3 transition-colors ${
                          active ? 'border-black bg-[#F5F5F5]' : 'border-[#E5E5E5] hover:border-black'
                        }`}
                      >
                        <div>
                          <p className="text-[13.5px] font-medium">{coat.name}</p>
                          <p className="text-[12px] text-[#666666]">{coat.description}</p>
                        </div>
                        <span className="shrink-0 text-[12.5px] font-semibold">+{formatINR(coat.price)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#666666] mb-3">
                  Optional Add-ons
                </p>
                <div className="space-y-2">
                  {LENS_ADDONS.map((addon) => {
                    const active = addonIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleId(addonIds, setAddonIds, addon.id)}
                        className={`w-full text-left p-3.5 border flex items-start justify-between gap-3 transition-colors ${
                          active ? 'border-black bg-[#F5F5F5]' : 'border-[#E5E5E5] hover:border-black'
                        }`}
                      >
                        <div>
                          <p className="text-[13.5px] font-medium">{addon.name}</p>
                          <p className="text-[12px] text-[#666666]">{addon.description}</p>
                        </div>
                        <span className="shrink-0 text-[12.5px] font-semibold">+{formatINR(addon.price)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 2 && breakdown.powerType.skipCustomization && (
            <div className="border border-[#E5E5E5] bg-[#F5F5F5] p-5 text-[13.5px] text-[#555555]">
              You selected <strong>Frame Only</strong>. No lens upgrades apply. Continue to add this frame directly to your cart.
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              {breakdown.powerType.needsRx && (
                <div className="border border-[#E5E5E5] p-4">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#666666] mb-3">
                    Optional Prescription Details
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: 'OD (Right SPH)', key: 'rightSph' },
                      { label: 'OS (Left SPH)', key: 'leftSph' },
                      { label: 'PD (mm)', key: 'pd' },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className="block text-[10.5px] text-[#666666] mb-1">{field.label}</label>
                        <input
                          type="text"
                          value={rx[field.key]}
                          onChange={(e) => setRx((prev) => ({ ...prev, [field.key]: e.target.value }))}
                          className="w-full border border-[#DCDCDC] px-2.5 py-2 text-[13px] outline-none focus:border-black"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="border border-black p-5 bg-[#FBF9F7]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
                  Live Price Breakdown
                </p>
                <div className="mt-3 space-y-2 text-[13.5px]">
                  <div className="flex justify-between">
                    <span>Frame — {product.name}</span>
                    <span className="font-medium">{formatINR(framePrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Power Type ({breakdown.powerType.title})</span>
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
                    <div key={c.id} className="flex justify-between text-[#444444]">
                      <span>+ {c.name}</span>
                      <span>{formatINR(c.price)}</span>
                    </div>
                  ))}
                  {breakdown.addons.map((a) => (
                    <div key={a.id} className="flex justify-between text-[#444444]">
                      <span>+ {a.name}</span>
                      <span>{formatINR(a.price)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-black/20 flex justify-between items-baseline">
                  <span className="font-semibold text-[14px]">Estimated Total</span>
                  <span className="font-semibold text-[22px]">{formatINR(grandTotal)}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        <div className="border-t border-[#E5E5E5] bg-white p-5">
          <div className="flex items-center justify-between mb-3 text-[13px]">
            <span className="text-[#666666]">Estimated Total</span>
            <span className="font-semibold text-[18px]">{formatINR(grandTotal)}</span>
          </div>
          <div className="flex gap-2.5">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="border border-[#DCDCDC] px-4 py-3 text-[12px] font-semibold uppercase tracking-wider hover:border-black inline-flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>
            )}
            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="flex-1 bg-black text-white py-3 text-[12px] font-semibold uppercase tracking-[0.1em] hover:bg-neutral-800 inline-flex items-center justify-center gap-1.5"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirm}
                className="flex-1 bg-black text-white py-3 text-[12px] font-semibold uppercase tracking-[0.1em] hover:bg-neutral-800"
              >
                Add to Cart — {formatINR(grandTotal)}
              </button>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
