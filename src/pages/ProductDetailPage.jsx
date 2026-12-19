import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Heart,
  Rotate3D,
  ShieldCheck,
  RefreshCw,
  ArrowLeftRight,
  Star,
  ChevronDown,
  ChevronUp,
  Ruler,
  Plus,
  Minus,
  Check,
  SlidersHorizontal,
  Glasses,
} from 'lucide-react';
import { getProductById, getRelatedProducts, formatINR, FRAME_SIZES } from '../data/products.js';
import { useStore } from '../context/StoreContext.jsx';
import { analyzeFrameFit } from '../utils/frameFit.js';
import ProductImage from '../components/ProductImage.jsx';
import ProductCard from '../components/ProductCard.jsx';

const FAQS = [
  {
    q: 'Are lenses included with the displayed frame price?',
    a: 'For eyeglasses, baseline single-vision or zero-power BLU Screen lenses are available at no added cost. Upgrades such as high-index thinning, coatings, and photochromic tints can be explored in LensLab.',
  },
  {
    q: 'How accurate is the FrameFit compatibility score?',
    a: 'FrameFit compares your preferred lens width, bridge width, and temple length against listed frame specs. It is an approximate sizing aid—not a guaranteed physical fit or professional optician assessment.',
  },
  {
    q: 'Can I return or exchange frames purchased here?',
    a: 'Frames include a 14-day exchange and easy return policy. All orders are saved locally in your browser without charging real payments.',
  },
];

const MOCK_REVIEWS = [
  { name: 'Priya S.', rating: 5, date: 'Nov 2026', text: 'Feather-light fit right out of the box. The bridge dimensions matched my previous frames closely.' },
  { name: 'Arjun K.', rating: 5, date: 'Oct 2026', text: 'Minimal finish and solid hinge tension. Looks way more expensive than its price point.' },
  { name: 'Neha M.', rating: 4, date: 'Sep 2026', text: 'Crisp frame shape and zero screen glare after adding the blue-light option in LensLab.' },
];

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = getProductById(id);
  const { isInWishlist, toggleWishlist, addToCart, openLensLab, frameFitPrefs } = useStore();

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [spun, setSpun] = useState(false);
  const [tryOnPreview, setTryOnPreview] = useState(false);
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedVariantIdx(0);
    setSelectedSize(product?.sizeLabel || 'M');
    setQuantity(1);
    setSpun(false);
    setTryOnPreview(false);
    setPincodeResult(null);
  }, [id, product?.sizeLabel]);

  if (!product) {
    return (
      <div className="pt-[120px] pb-24 text-center px-6">
        <h1 className="font-editorial text-3xl">Frame not found</h1>
        <p className="mt-2 text-[#666666]">This product ID does not exist in our catalog.</p>
        <Link to="/shop" className="mt-6 inline-block bg-black text-white px-6 py-3 text-[12px] font-semibold uppercase tracking-widest">
          Browse All Frames
        </Link>
      </div>
    );
  }

  const variants = product.variants && product.variants.length > 0 ? product.variants : [];
  const activeVariant = variants[selectedVariantIdx] || { id: 'default', name: product.colour, image: product.image };
  const gallery = Array.from(new Set([activeVariant.image || product.image, ...(product.gallery || [])]));
  const wished = isInWishlist(product.id);
  const related = getRelatedProducts(product, 4);
  const fit = analyzeFrameFit(frameFitPrefs, product);

  const checkPincode = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      setPincodeResult({ ok: false, msg: 'Enter a valid 6-digit Indian pincode.' });
      return;
    }
    setPincodeResult({ ok: true, msg: `Estimated dispatch to ${pincode.trim()}: 2–4 business days.` });
  };

  return (
    <div className="bg-white pt-[72px] min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-3.5 text-[11.5px] text-[#757575] flex items-center gap-1.5 flex-wrap">
          <Link to="/" className="hover:text-black">Home</Link>
          <span>/</span>
          <Link to={`/${product.category}`} className="capitalize hover:text-black">{product.category}</Link>
          <span>/</span>
          <span className="text-[#111111]">{product.name}</span>
        </div>
      </div>

      {/* Main 2-Column PDP */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Stacked Studio Gallery + Try on / 360° Controls */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative bg-[#F5F5F5] border border-[#E5E5E5] aspect-[4/3] sm:aspect-[1/0.82] overflow-hidden flex items-center justify-center p-6 sm:p-10">
              <ProductImage
                src={gallery[0]}
                alt={product.name}
                fallbackLabel={product.name}
                className={`h-full w-full transition-transform duration-500 ${
                  spun ? '-scale-x-100 scale-105' : ''
                }`}
              />

              {tryOnPreview && (
                <div className="absolute inset-0 bg-black/75 text-white flex flex-col items-center justify-center p-6 text-center animate-fade-in">
                  <Glasses className="w-14 h-14 text-white/90" strokeWidth={1.2} />
                  <p className="mt-4 font-editorial text-2xl">Virtual Try-On Preview</p>
                  <p className="mt-2 text-[13px] text-white/75 max-w-sm">
                    Use <strong>FrameFit</strong> for dimension-based compatibility scoring ({product.lensWidth}–{product.bridgeWidth}–{product.templeLength} mm).
                  </p>
                  <div className="mt-5 flex items-center gap-3">
                    <Link to="/framefit" className="bg-white text-black px-5 py-2.5 text-[11px] font-semibold uppercase tracking-widest">
                      Open FrameFit
                    </Link>
                    <button
                      type="button"
                      onClick={() => setTryOnPreview(false)}
                      className="border border-white/40 px-4 py-2.5 text-[11px] uppercase tracking-widest"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}

              {/* Floating Try on & 360° Buttons */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTryOnPreview((prev) => !prev)}
                  className="bg-white border border-[#DCDCDC] px-4 py-2 text-[12px] font-medium hover:border-black transition-colors shadow-sm inline-flex items-center gap-1.5"
                >
                  <Glasses className="w-3.5 h-3.5" /> Try on
                </button>
                <button
                  type="button"
                  onClick={() => setSpun((prev) => !prev)}
                  className={`border px-4 py-2 text-[12px] font-medium transition-colors shadow-sm inline-flex items-center gap-1.5 ${
                    spun ? 'bg-black text-white border-black' : 'bg-white text-black border-[#DCDCDC] hover:border-black'
                  }`}
                >
                  <Rotate3D className="w-3.5 h-3.5" /> 360° View
                </button>
              </div>
            </div>

            {gallery.length > 1 && (
              <div className="grid grid-cols-2 gap-4">
                {gallery.slice(1).map((imgUrl, idx) => (
                  <div key={imgUrl} className="bg-[#F5F5F5] border border-[#E5E5E5] aspect-[4/3] p-5 flex items-center justify-center">
                    <ProductImage src={imgUrl} alt={`${product.name} angle ${idx + 2}`} className="h-full w-full" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Sticky Purchase Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-[96px]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#666666]">
                  {product.brand}
                </p>
                <h1 className="mt-1 font-editorial text-3xl sm:text-4xl font-semibold text-[#111111]">
                  {product.name}
                </h1>
                <p className="mt-1.5 text-[11.5px] uppercase tracking-[0.1em] text-[#666666]">
                  {product.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
                className="h-11 w-11 shrink-0 border border-[#DCDCDC] flex items-center justify-center hover:border-black transition-colors"
              >
                <Heart className={`w-5 h-5 ${wished ? 'fill-black text-black' : 'text-[#111111]'}`} />
              </button>
            </div>

            {/* Pricing */}
            <div className="mt-5 pb-5 border-b border-[#E5E5E5]">
              <div className="flex items-baseline gap-3">
                <span className="text-[26px] font-semibold text-[#111111]">{formatINR(product.price)}</span>
                {product.originalPrice > product.price && (
                  <>
                    <span className="text-[16px] text-[#757575] line-through">
                      {formatINR(product.originalPrice)}
                    </span>
                    <span className="text-[12px] font-semibold text-emerald-700">
                      {product.discount}% OFF
                    </span>
                  </>
                )}
              </div>
              <p className="mt-1 text-[12.5px] text-[#666666]">
                {product.tag} · Inclusive of all taxes
              </p>
            </div>

            {/* Color Variants */}
            <div className="py-5 border-b border-[#E5E5E5]">
              <p className="text-[12.5px] text-[#666666]">
                Color: <span className="font-semibold text-[#111111]">{activeVariant.name}</span>
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                {variants.map((variant, idx) => {
                  const selected = idx === selectedVariantIdx;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      title={variant.name}
                      className={`h-8 w-8 rounded-full p-0.5 transition-all ${
                        selected ? 'ring-2 ring-black ring-offset-2' : 'ring-1 ring-[#DCDCDC] hover:ring-[#888]'
                      }`}
                    >
                      <span
                        className="block h-full w-full rounded-full"
                        style={{
                          background: variant.hex2
                            ? `linear-gradient(135deg, ${variant.hex} 50%, ${variant.hex2} 50%)`
                            : variant.hex,
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Frame Size Selector */}
            <div className="py-5 border-b border-[#E5E5E5]">
              <div className="flex items-center justify-between">
                <p className="text-[12.5px] text-[#666666]">
                  Frame Size: <span className="font-semibold text-[#111111]">{selectedSize}</span>{' '}
                  <span className="text-[11.5px]">({product.frameWidth} mm width)</span>
                </p>
                <Link
                  to="/framefit"
                  className="text-[11px] font-semibold uppercase tracking-[0.08em] underline underline-offset-4 hover:opacity-70"
                >
                  Size Guide
                </Link>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {FRAME_SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`h-10 min-w-[46px] px-3 text-[13px] border transition-colors ${
                      selectedSize === sz
                        ? 'border-black bg-black text-white font-semibold'
                        : 'border-[#DCDCDC] text-[#111111] hover:border-black'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* FrameFit Compatibility Strip */}
            <Link
              to="/framefit"
              className={`mt-5 flex items-center justify-between gap-3 border px-4 py-3 ${fit.tierColor} transition-opacity hover:opacity-90`}
            >
              <div className="flex items-center gap-3">
                <Ruler className="w-4 h-4 shrink-0" />
                <div>
                  <p className="text-[12.5px] font-semibold">
                    FrameFit Score: {fit.score}% · {fit.tier}
                  </p>
                  <p className="text-[11px] opacity-80">
                    Specs {product.lensWidth}-{product.bridgeWidth}-{product.templeLength} mm vs. your saved fit
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-wider shrink-0">Adjust &rsaquo;</span>
            </Link>

            {/* Quantity & CTAs */}
            <div className="mt-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#DCDCDC] h-12">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-full flex items-center justify-center hover:bg-[#F5F5F5]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-[14px] font-semibold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="w-10 h-full flex items-center justify-center hover:bg-[#F5F5F5]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openLensLab(product, activeVariant, selectedSize, quantity)
                  }
                  className="flex-1 h-12 bg-black text-white text-[12.5px] font-semibold uppercase tracking-[0.12em] hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
                >
                  <SlidersHorizontal className="w-4 h-4" /> Select Lenses
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  addToCart({
                    product,
                    variant: activeVariant,
                    sizeLabel: selectedSize,
                    quantity,
                    lensConfig: null,
                    lensPrice: 0,
                  })
                }
                className="w-full h-12 border border-black text-black text-[12.5px] font-semibold uppercase tracking-[0.12em] hover:bg-[#F5F5F5] transition-colors"
              >
                Add Frame to Cart — {formatINR(product.price * quantity)}
              </button>
            </div>

            {/* Benefit Icons */}
            <div className="mt-6 grid grid-cols-3 gap-2 py-5 border-y border-[#E5E5E5] text-center">
              {[
                { icon: ArrowLeftRight, label: '14 days exchange' },
                { icon: RefreshCw, label: 'Easy returns' },
                { icon: ShieldCheck, label: '365 days warranty' },
              ].map((b) => (
                <div key={b.label} className="flex flex-col items-center gap-1.5">
                  <b.icon className="w-4 h-4 text-[#111111]" strokeWidth={1.6} />
                  <span className="text-[11px] text-[#555555]">{b.label}</span>
                </div>
              ))}
            </div>

            {/* Delivery & Services */}
            <div className="py-6 border-b border-[#E5E5E5]">
              <h3 className="font-editorial text-xl text-[#111111]">Delivery &amp; Services</h3>
              <form onSubmit={checkPincode} className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Enter pincode"
                  className="flex-1 border border-[#DCDCDC] px-3.5 py-2.5 text-[13.5px] outline-none focus:border-black"
                />
                <button
                  type="submit"
                  className="border border-black px-5 py-2.5 text-[12px] font-semibold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                >
                  Check
                </button>
              </form>
              {pincodeResult && (
                <p className={`mt-2 text-[12px] flex items-center gap-1.5 ${pincodeResult.ok ? 'text-emerald-700' : 'text-red-600'}`}>
                  {pincodeResult.ok && <Check className="w-3.5 h-3.5" />}
                  {pincodeResult.msg}
                </p>
              )}
            </div>

            {/* Description & Frame Specifications */}
            <div className="py-6 border-b border-[#E5E5E5]">
              <h3 className="font-editorial text-xl text-[#111111]">Product Details</h3>
              <p className="mt-2.5 text-[13.5px] text-[#555555] leading-relaxed">{product.description}</p>

              <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-[13px]">
                {[
                  ['Model No.', product.modelNo],
                  ['Frame Shape', product.frameShape],
                  ['Frame Type', product.frameType],
                  ['Frame Material', product.material],
                  ['Lens Width', `${product.lensWidth} mm`],
                  ['Bridge Width', `${product.bridgeWidth} mm`],
                  ['Temple Length', `${product.templeLength} mm`],
                  ['Total Width', `${product.frameWidth} mm`],
                  ['Weight', product.weight],
                  ['Gender', product.gender],
                ].map(([label, value]) => (
                  <div key={label} className="border-b border-[#F0F0F0] pb-2">
                    <p className="text-[11px] uppercase tracking-wider text-[#757575]">{label}</p>
                    <p className="mt-0.5 font-medium text-[#111111]">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Ratings & Reviews */}
        <section className="mt-16 pt-12 border-t border-[#E5E5E5]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#666666]">
                Verified Feedback
              </p>
              <h2 className="mt-1 font-editorial text-3xl text-[#111111] flex items-center gap-3">
                Rating &amp; Reviews
                <span className="inline-flex items-center gap-1 font-sans text-[18px] font-semibold">
                  {product.rating} <Star className="w-4 h-4 fill-black text-black" />
                </span>
              </h2>
            </div>
            <p className="text-[13px] text-[#666666]">
              {product.reviewCount.toLocaleString('en-IN')} verified ratings
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {MOCK_REVIEWS.map((rev) => (
              <div key={rev.name} className="border border-[#E5E5E5] p-5 bg-white">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold">{rev.name}</span>
                  <span className="text-[11px] text-[#757575]">{rev.date}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-0.5">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-black text-black" />
                  ))}
                </div>
                <p className="mt-3 text-[13px] text-[#555555] leading-relaxed">{rev.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="mt-16 pt-12 border-t border-[#E5E5E5] max-w-3xl">
          <h2 className="font-editorial text-3xl text-[#111111] mb-6">FAQ&apos;s</h2>
          <div className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
            {FAQS.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? -1 : idx)}
                    className="w-full py-4 flex items-center justify-between text-left gap-4"
                  >
                    <span className="text-[14.5px] font-medium text-[#111111]">{item.q}</span>
                    {open ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
                  </button>
                  {open && <p className="pb-4 text-[13.5px] text-[#666666] leading-relaxed">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </section>

        {/* Related Products */}
        <section className="mt-16 pt-12 border-t border-[#E5E5E5]">
          <h2 className="font-editorial text-3xl text-[#111111] mb-8">Similar Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
