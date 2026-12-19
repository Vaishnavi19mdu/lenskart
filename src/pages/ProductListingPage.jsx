import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ChevronDown, X, Ruler, Search } from 'lucide-react';
import { products } from '../data/products.js';
import ProductGrid from '../components/ProductGrid.jsx';
import ProductFilters, { PRICE_RANGES } from '../components/ProductFilters.jsx';

const SORT_OPTIONS = [
  { id: 'recommended', label: 'Recommended' },
  { id: 'bestsellers', label: 'Bestsellers' },
  { id: 'new', label: 'New Arrivals' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
];

const EMPTY_FILTERS = {
  price: [],
  gender: [],
  shape: [],
  size: [],
  brand: [],
  colour: [],
  frameType: [],
  material: [],
};

export default function ProductListingPage({ category = 'all', title = 'All Eyewear' }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [sortBy, setSortBy] = useState('recommended');
  const [inlineQuery, setInlineQuery] = useState(searchParams.get('q') || '');

  const [filters, setFilters] = useState(() => ({
    ...EMPTY_FILTERS,
    gender: searchParams.get('gender') ? [searchParams.get('gender')] : [],
    shape: searchParams.get('shape') ? [searchParams.get('shape')] : [],
    material: searchParams.get('material') ? [searchParams.get('material')] : [],
    brand: searchParams.get('brand') ? [searchParams.get('brand')] : [],
  }));

  useEffect(() => {
    setInlineQuery(searchParams.get('q') || '');
    setFilters({
      ...EMPTY_FILTERS,
      gender: searchParams.get('gender') ? [searchParams.get('gender')] : [],
      shape: searchParams.get('shape') ? [searchParams.get('shape')] : [],
      material: searchParams.get('material') ? [searchParams.get('material')] : [],
      brand: searchParams.get('brand') ? [searchParams.get('brand')] : [],
    });
  }, [category, searchParams]);

  const activeFilterCount = useMemo(
    () => Object.values(filters).reduce((sum, arr) => sum + arr.length, 0),
    [filters]
  );

  const filteredProducts = useMemo(() => {
    const q = inlineQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.category} ${p.frameShape} ${p.material} ${p.colour} ${p.subtitle}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filters.gender.length > 0 && !filters.gender.includes(p.gender)) return false;
      if (filters.shape.length > 0 && !filters.shape.includes(p.frameShape)) return false;
      if (filters.size.length > 0 && !filters.size.includes(p.sizeLabel)) return false;
      if (filters.brand.length > 0 && !filters.brand.includes(p.brand)) return false;
      if (filters.colour.length > 0 && !filters.colour.includes(p.colour)) return false;
      if (filters.frameType.length > 0 && !filters.frameType.includes(p.frameType)) return false;
      if (filters.material.length > 0 && !filters.material.includes(p.material)) return false;
      if (filters.price.length > 0) {
        const match = filters.price.some((rangeId) => {
          const r = PRICE_RANGES.find((pr) => pr.id === rangeId);
          return r && p.price >= r.min && p.price <= r.max;
        });
        if (!match) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'bestsellers':
        sorted.sort((a, b) => Number(b.bestseller) - Number(a.bestseller) || b.reviewCount - a.reviewCount);
        break;
      case 'new':
        sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.rating - a.rating);
        break;
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      default:
        sorted.sort((a, b) => Number(b.trending) - Number(a.trending) || Number(b.bestseller) - Number(a.bestseller));
    }
    return sorted;
  }, [category, inlineQuery, filters, sortBy]);

  const clearAll = () => {
    setFilters(EMPTY_FILTERS);
    setInlineQuery('');
    setSearchParams({});
  };

  const removeChip = (key, val) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].filter((item) => item !== val),
    }));
  };

  const currentSortLabel = SORT_OPTIONS.find((s) => s.id === sortBy)?.label || 'Recommended';

  const activeChips = [];
  Object.entries(filters).forEach(([key, arr]) => {
    arr.forEach((val) => {
      const label = key === 'price' ? PRICE_RANGES.find((p) => p.id === val)?.label || val : val;
      activeChips.push({ key, val, label });
    });
  });

  return (
    <div className="bg-white pt-[72px] min-h-screen">
      {/* Editorial PLP Header matching live Lenskart screenshot */}
      <div className="border-b border-[#E5E5E5] bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-6 sm:py-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex items-baseline gap-3 flex-wrap">
                <h1 className="font-editorial text-[34px] sm:text-[42px] font-bold tracking-[-0.03em] text-[#111111] leading-none">
                  {inlineQuery.trim() ? `Search: "${inlineQuery.trim()}"` : title}
                </h1>
                <span className="text-[13px] text-[#757575]">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'Item' : 'Items'}
                </span>
              </div>
              <nav className="mt-2.5 text-[11.5px] text-[#757575] flex items-center gap-1.5 flex-wrap" aria-label="Breadcrumb">
                <Link to="/" className="hover:text-black">Eyewear</Link>
                <span>/</span>
                <span className="text-[#111111]">{title}</span>
              </nav>
            </div>

            {/* Right Toolbar matching reference: FrameFit / Sort by / Filters */}
            <div className="flex flex-wrap items-center gap-6 sm:gap-8">
              <Link
                to="/framefit"
                className="group flex flex-col items-start text-left hover:opacity-75 transition-opacity"
              >
                <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#111111]">
                  <Ruler className="w-3.5 h-3.5" /> FrameFit &rsaquo;
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#757575]">
                  Find Your Fit
                </span>
              </Link>

              {/* Sort Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setSortOpen((prev) => !prev)}
                  className="flex flex-col items-start text-left"
                >
                  <span className="inline-flex items-center gap-1 text-[14px] font-medium text-[#111111]">
                    Sort by <ChevronDown className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#757575]">
                    {currentSortLabel}
                  </span>
                </button>

                {sortOpen && (
                  <>
                    <div className="fixed inset-0 z-20" onClick={() => setSortOpen(false)} />
                    <div className="absolute right-0 lg:right-0 left-0 lg:left-auto top-12 z-30 w-52 bg-white border border-[#E5E5E5] shadow-xl animate-fade-in">
                      {SORT_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setSortBy(opt.id);
                            setSortOpen(false);
                          }}
                          className={`w-full px-4 py-2.5 text-left text-[13px] transition-colors ${
                            opt.id === sortBy
                              ? 'bg-[#F5F5F5] font-semibold text-black'
                              : 'text-[#333333] hover:bg-[#F5F5F5]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Filters Trigger */}
              <button
                type="button"
                onClick={() => setFiltersOpen(true)}
                className="flex flex-col items-start text-left"
              >
                <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#111111]">
                  <SlidersHorizontal className="w-3.5 h-3.5" /> Filters &rsaquo;
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#757575]">
                  {activeFilterCount > 0 ? `${activeFilterCount} Applied` : 'None Applied'}
                </span>
              </button>
            </div>
          </div>

          {/* Compact inline search & category quick switch */}
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#F0F0F0]">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {[
                { label: 'All', to: '/shop', active: category === 'all' },
                { label: 'Eyeglasses', to: '/eyeglasses', active: category === 'eyeglasses' },
                { label: 'Sunglasses', to: '/sunglasses', active: category === 'sunglasses' },
                { label: 'Contact Lenses', to: '/contact-lenses', active: false },
              ].map((tab) => (
                <Link
                  key={tab.label}
                  to={tab.to}
                  className={`shrink-0 px-3.5 py-1.5 text-[12px] border transition-colors ${
                    tab.active
                      ? 'border-black bg-black text-white font-medium'
                      : 'border-[#E5E5E5] text-[#444444] hover:border-black'
                  }`}
                >
                  {tab.label}
                </Link>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-[#757575] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={inlineQuery}
                onChange={(e) => setInlineQuery(e.target.value)}
                placeholder="Filter by name, brand, shape..."
                className="w-full border border-[#E5E5E5] pl-8 pr-3 py-1.5 text-[12.5px] outline-none focus:border-black transition-colors"
              />
            </div>
          </div>

          {/* Active filter chips */}
          {(activeChips.length > 0 || inlineQuery.trim()) && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {inlineQuery.trim() && (
                <button
                  type="button"
                  onClick={() => setInlineQuery('')}
                  className="inline-flex items-center gap-1.5 bg-[#F5F5F5] border border-[#DCDCDC] px-2.5 py-1 text-[11.5px]"
                >
                  Query: &ldquo;{inlineQuery.trim()}&rdquo; <X className="w-3 h-3" />
                </button>
              )}
              {activeChips.map((chip) => (
                <button
                  key={`${chip.key}-${chip.val}`}
                  type="button"
                  onClick={() => removeChip(chip.key, chip.val)}
                  className="inline-flex items-center gap-1.5 bg-[#F5F5F5] border border-[#DCDCDC] px-2.5 py-1 text-[11.5px] hover:border-black"
                >
                  {chip.label} <X className="w-3 h-3" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearAll}
                className="ml-1 text-[11.5px] font-semibold uppercase tracking-wider underline underline-offset-4 hover:opacity-70"
              >
                Clear All
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Product Grid */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-6 sm:py-8">
        <ProductGrid products={filteredProducts} onClear={clearAll} />
      </div>

      <ProductFilters
        isOpen={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        filters={filters}
        onApply={(next) => setFilters(next)}
        onReset={clearAll}
      />
    </div>
  );
}
