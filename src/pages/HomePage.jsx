import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Ruler,
  SlidersHorizontal,
  Eye,
  Home,
  Wrench,
  ShoppingBag,
} from 'lucide-react';
import HeroBanner from '../components/HeroBanner.jsx';
import ProductCard from '../components/ProductCard.jsx';
import ProductImage from '../components/ProductImage.jsx';
import { products, FRAME_SHAPES } from '../data/products.js';
import {
  EDITORIAL_IMAGES,
  WE_SEE_YOU_TABS,
  MATERIAL_STORIES,
  HOUSE_OF_BRANDS,
} from '../data/editorial.js';

export default function HomePage() {
  const [weSeeYouTab, setWeSeeYouTab] = useState(WE_SEE_YOU_TABS[0].id);
  const [shapeCategory, setShapeCategory] = useState('eyeglasses');
  const [activeMaterial, setActiveMaterial] = useState(MATERIAL_STORIES[0].id);
  const shapeScrollRef = useRef(null);

  const currentTab = WE_SEE_YOU_TABS.find((t) => t.id === weSeeYouTab) || WE_SEE_YOU_TABS[0];
  const currentMaterial = MATERIAL_STORIES.find((m) => m.id === activeMaterial) || MATERIAL_STORIES[0];

  const trendingProducts = products.filter((p) => p.trending).slice(0, 8);

  const shapeCards = FRAME_SHAPES.map((shape) => {
    const sample =
      products.find((p) => p.category === shapeCategory && p.frameShape === shape) ||
      products.find((p) => p.frameShape === shape);
    return { shape, image: sample?.image || '', count: products.filter((p) => p.frameShape === shape).length };
  });

  const scrollShapes = (dir) => {
    shapeScrollRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <div className="bg-white">
      <HeroBanner />

      {/* 1. Categories: We See You */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5E5E5]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#666666]">
              Explore Categories
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-5xl text-[#111111]">We See You</h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {WE_SEE_YOU_TABS.map((tab) => {
              const active = tab.id === weSeeYouTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setWeSeeYouTab(tab.id)}
                  className={`pb-2 text-[14px] transition-colors border-b-2 ${
                    active
                      ? 'border-black font-semibold text-black'
                      : 'border-transparent text-[#666666] hover:text-black'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 relative overflow-hidden bg-[#F5F5F5] min-h-[340px] sm:min-h-[440px]">
            <ProductImage
              src={currentTab.heroImage}
              alt={currentTab.label}
              mode="cover"
              fallbackLabel={currentTab.label}
              className="h-full w-full"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="pt-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#666666]">
                {currentTab.eyebrow}
              </p>
              <p className="mt-3 text-[16px] sm:text-[18px] text-[#111111] leading-relaxed max-w-xl">
                {currentTab.description}
              </p>
              <Link
                to={currentTab.ctaLink}
                className="mt-5 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] underline underline-offset-4 hover:opacity-70"
              >
                Explore all {currentTab.label} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {currentTab.subCards.map((sub) => (
                <Link
                  key={sub.label}
                  to={sub.link}
                  className="group block border border-[#E5E5E5] hover:border-black transition-colors"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-[#F5F5F5]">
                    <ProductImage
                      src={sub.image}
                      alt={sub.label}
                      mode="cover"
                      fallbackLabel={sub.label}
                      className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="p-2.5 sm:p-3 text-[12px] sm:text-[13px] font-medium text-[#111111] truncate">
                    {sub.label}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. What's Trending? — Asymmetric 3-tile editorial grid */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-editorial text-3xl sm:text-5xl text-[#111111]">What&apos;s Trending?</h2>
          <Link
            to="/shop"
            className="hidden sm:inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] underline underline-offset-4"
          >
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            to="/sunglasses"
            className="group relative md:col-span-2 aspect-[16/7] min-h-[260px] overflow-hidden bg-[#181818]"
          >
            <img
              src={EDITORIAL_IMAGES.heroMain}
              alt="Statement Sunglasses"
              className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            <div className="absolute bottom-6 left-6 sm:bottom-9 sm:left-9 text-white">
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/80">Polarized Edit</p>
              <p className="mt-1 font-editorial text-2xl sm:text-4xl">Explore Statement Sunglasses</p>
            </div>
          </Link>

          <Link
            to="/eyeglasses?shape=Square"
            className="group relative aspect-[4/3] overflow-hidden bg-[#181818]"
          >
            <img
              src={EDITORIAL_IMAGES.trendingMasaba}
              alt="Statement Eyeglasses"
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/80">John Jacobs × Masaba</p>
              <p className="mt-1 font-editorial text-2xl sm:text-3xl">Statement Eyeglasses</p>
            </div>
          </Link>

          <Link
            to="/eyeglasses?brand=Lenskart+Studio"
            className="group relative aspect-[4/3] overflow-hidden bg-[#181818]"
          >
            <img
              src={EDITORIAL_IMAGES.trendingSN}
              alt="Sculpted Metals"
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/80">Editorial Series</p>
              <p className="mt-1 font-editorial text-2xl sm:text-3xl">Sculpted Studio Frames</p>
            </div>
          </Link>
        </div>
      </section>

      {/* 3. Trending Products Grid */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#666666]">
              Curated Picks
            </p>
            <h2 className="mt-1.5 font-editorial text-3xl sm:text-4xl text-[#111111]">
              Bestsellers &amp; Trending
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] underline underline-offset-4 hover:opacity-70"
          >
            Shop all ({products.length}) <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Find Your Shape Carousel */}
      <section className="border-t border-[#E5E5E5] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#666666]">
                Shapes Trending Now
              </p>
              <h2 className="mt-1.5 font-editorial text-3xl sm:text-5xl text-[#111111]">
                Find your shape
              </h2>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-5 border-b border-[#E5E5E5]">
                {['eyeglasses', 'sunglasses'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setShapeCategory(cat)}
                    className={`pb-2 text-[13px] capitalize border-b-2 -mb-px transition-colors ${
                      shapeCategory === cat
                        ? 'border-black font-semibold text-black'
                        : 'border-transparent text-[#666666] hover:text-black'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollShapes(-1)}
                  aria-label="Scroll shapes left"
                  className="h-9 w-9 border border-[#DCDCDC] flex items-center justify-center hover:border-black"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollShapes(1)}
                  aria-label="Scroll shapes right"
                  className="h-9 w-9 border border-[#DCDCDC] flex items-center justify-center hover:border-black"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={shapeScrollRef}
            className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
          >
            {shapeCards.map((item) => (
              <Link
                key={item.shape}
                to={`/${shapeCategory}?shape=${encodeURIComponent(item.shape)}`}
                className="group snap-start shrink-0 w-[210px] sm:w-[240px] border border-[#E5E5E5] hover:border-black transition-colors bg-white"
              >
                <div className="aspect-[1/0.85] bg-[#F5F5F5] p-5 overflow-hidden">
                  <ProductImage
                    src={item.image}
                    alt={item.shape}
                    fallbackLabel={item.shape}
                    className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="px-4 py-3 flex items-center justify-between">
                  <div>
                    <p className="text-[14px] font-medium text-[#111111]">{item.shape}</p>
                    <p className="text-[11px] text-[#666666]">{item.count} frames</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#666666] group-hover:text-black group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Signature Innovation Spotlight: FrameFit & LensLab */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="border border-black bg-[#F5F5F5] p-8 sm:p-12 flex flex-col justify-between min-h-[320px]">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-black text-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]">
                <Ruler className="w-3 h-3" /> Signature Innovation
              </span>
              <h3 className="mt-5 font-editorial text-3xl sm:text-4xl text-[#111111]">
                FrameFit — Find Frames That Fit You.
              </h3>
              <p className="mt-3 text-[14.5px] text-[#555555] leading-relaxed max-w-md">
                Enter your preferred lens width, bridge width, and temple length. We score every frame in the catalog, explain every millimeter difference, and let you compare top matches side-by-side.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/framefit"
                className="inline-flex items-center gap-2 bg-black text-white px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] hover:bg-neutral-800 transition-colors"
              >
                Launch FrameFit <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="text-[11px] text-[#666666]">Approximate sizing aid</span>
            </div>
          </div>

          <div className="border border-[#E5E5E5] bg-white p-8 sm:p-12 flex flex-col justify-between min-h-[320px]">
            <div>
              <span className="inline-flex items-center gap-1.5 border border-black px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]">
                <SlidersHorizontal className="w-3 h-3" /> Custom Optics
              </span>
              <h3 className="mt-5 font-editorial text-3xl sm:text-4xl text-[#111111]">
                LensLab — Configure Your Lenses.
              </h3>
              <p className="mt-3 text-[14.5px] text-[#555555] leading-relaxed max-w-md">
                Compare single-vision, zero-power BLU Screen, progressive tiers, thin high-index materials, coatings, and photochromic add-ons with a live itemized price breakdown.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/lenslab"
                className="inline-flex items-center gap-2 border border-black text-black px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] hover:bg-black hover:text-white transition-colors"
              >
                Open LensLab <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="text-[11px] text-[#666666]">Live price breakdown</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Material Stories — Full-bleed #000000 dark editorial section */}
      <section id="materials" className="bg-black text-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
            Explore Based on Materials
          </p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-5xl">Material stories</h2>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 divide-y divide-white/15 border-y border-white/15">
              {MATERIAL_STORIES.map((m) => {
                const active = m.id === activeMaterial;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onMouseEnter={() => setActiveMaterial(m.id)}
                    onClick={() => setActiveMaterial(m.id)}
                    className={`w-full py-5 flex items-center justify-between text-left transition-all ${
                      active ? 'pl-3 text-white' : 'text-white/50 hover:text-white/85'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-editorial text-2xl sm:text-3xl">{m.name}</span>
                      <span className="text-[12px] uppercase tracking-[0.12em]">{m.tagline}</span>
                    </div>
                    <ArrowRight className={`w-5 h-5 transition-transform ${active ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'}`} />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden bg-neutral-900">
                <img
                  src={currentMaterial.image}
                  alt={currentMaterial.name}
                  className="h-full w-full object-cover transition-opacity duration-300"
                />
              </div>
              <p className="mt-5 text-[14.5px] text-white/75 leading-relaxed max-w-lg">
                {currentMaterial.description}
              </p>
              <Link
                to={currentMaterial.link}
                className="mt-5 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] underline underline-offset-4 hover:opacity-75"
              >
                {currentMaterial.cta} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. House of Brands */}
      <section id="brands" className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#666666]">
            The Directory
          </p>
          <h2 className="mt-1.5 font-editorial text-3xl sm:text-5xl text-[#111111]">
            House of Brands
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-[#E5E5E5]">
          {HOUSE_OF_BRANDS.map((brand) => (
            <Link
              key={brand.id}
              to={brand.link}
              className="group border-r border-b border-[#E5E5E5] p-6 sm:p-10 flex flex-col justify-between min-h-[160px] hover:bg-black hover:text-white transition-colors duration-300"
            >
              <span className="text-[10.5px] uppercase tracking-[0.14em] text-[#666666] group-hover:text-white/60">
                {brand.subtitle}
              </span>
              <div className="flex items-end justify-between gap-2">
                <span className="font-editorial text-xl sm:text-2xl tracking-tight">
                  {brand.name}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Come See Us — Stores & Services */}
      <section className="border-t border-[#E5E5E5] bg-[#FBF9F7] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 aspect-[16/10] overflow-hidden bg-[#E5E5E5]">
              <img
                src={EDITORIAL_IMAGES.storefront}
                alt="Optical Storefront"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 lg:pl-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#666666]">
                Our Stores &amp; Services
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-5xl text-[#111111]">
                Come See Us.
              </h2>
              <p className="mt-4 text-[15px] text-[#555555] leading-relaxed max-w-lg">
                Experience in-store styling, free eye-test appointments, frame adjustments, and click-and-collect pickups across flagship optical lounges.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { icon: Eye, title: 'Free Eye Test', link: '/stores' },
                  { icon: Home, title: 'Try at Home', link: '/stores' },
                  { icon: Wrench, title: 'Free Repair & Clean', link: '/stores' },
                  { icon: ShoppingBag, title: 'Buy Online, Pick Up', link: '/stores' },
                ].map((s) => (
                  <Link
                    key={s.title}
                    to={s.link}
                    className="flex items-center gap-3 border border-[#E5E5E5] bg-white px-4 py-3.5 hover:border-black transition-colors"
                  >
                    <s.icon className="w-4 h-4 shrink-0" />
                    <span className="text-[13px] font-medium">{s.title}</span>
                  </Link>
                ))}
              </div>

              <Link
                to="/stores"
                className="mt-8 inline-flex items-center gap-2 bg-black text-white px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] hover:bg-neutral-800 transition-colors"
              >
                Explore Stores <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
