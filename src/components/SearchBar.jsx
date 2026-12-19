import { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, X, ArrowRight, Clock } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';
import { products, formatINR } from '../data/products.js';
import ProductImage from './ProductImage.jsx';

const TRENDING_SEARCHES = ['Hustlr Classic', 'Titanium Rimless', 'Polarized Sunglasses', 'John Jacobs', 'Cat Eye', 'Acetate'];

export default function SearchBar() {
  const { isSearchOpen, setIsSearchOpen, recentSearches, addRecentSearch } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 60);
      document.body.style.overflow = 'hidden';
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = '';
      };
    }
    return undefined;
  }, [isSearchOpen]);

  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === 'Escape' && isSearchOpen) setIsSearchOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isSearchOpen, setIsSearchOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.frameShape.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.colour.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query]);

  if (!isSearchOpen) return null;

  const submitSearch = (term) => {
    const finalTerm = (term ?? query).trim();
    if (!finalTerm) return;
    addRecentSearch(finalTerm);
    setIsSearchOpen(false);
    setQuery('');
    navigate(`/shop?q=${encodeURIComponent(finalTerm)}`);
  };

  return (
    <div className="fixed inset-0 z-[90] animate-fade-in">
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
        onClick={() => setIsSearchOpen(false)}
        aria-hidden="true"
      />
      <div className="relative bg-white w-full border-b border-[#E5E5E5] shadow-2xl max-h-[88vh] overflow-y-auto">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8 py-8 sm:py-10">
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#111111]">Search Eyewear</h2>
            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              aria-label="Close search"
              className="p-2 -mr-2 hover:bg-[#F5F5F5] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitSearch();
            }}
            className="mt-6 flex items-center gap-3 border-b-2 border-black pb-3"
          >
            <Search className="w-5 h-5 text-[#666666] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Looking for a product, brand, shape, or material?"
              className="w-full bg-transparent text-[15px] sm:text-[17px] placeholder:text-[#757575] outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-[12px] text-[#666666] hover:text-black"
              >
                Clear
              </button>
            )}
            <button
              type="submit"
              className="bg-black text-white px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] hover:bg-neutral-800 shrink-0"
            >
              Search
            </button>
          </form>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#666666]">
                Trending Searches
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {TRENDING_SEARCHES.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => submitSearch(chip)}
                    className="border border-[#DCDCDC] px-3.5 py-1.5 text-[12px] text-[#111111] hover:border-black hover:bg-[#F5F5F5] transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {recentSearches.length > 0 && (
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#666666]">
                  Recent Searches
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {recentSearches.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => submitSearch(chip)}
                      className="inline-flex items-center gap-1.5 bg-[#F5F5F5] px-3 py-1.5 text-[12px] text-[#111111] hover:bg-[#E5E5E5] transition-colors"
                    >
                      <Clock className="w-3 h-3 text-[#666666]" />
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Instant Matching Preview */}
          <div className="mt-8 pt-6 border-t border-[#E5E5E5]">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#666666]">
                {query.trim() ? `Instant matches for "${query.trim()}"` : 'Popular right now'}
              </p>
              {query.trim() && matches.length > 0 && (
                <button
                  type="button"
                  onClick={() => submitSearch()}
                  className="inline-flex items-center gap-1 text-[12px] font-medium underline underline-offset-4"
                >
                  View all results <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {matches.length === 0 ? (
              <p className="py-6 text-[14px] text-[#666666]">
                No frames matched &ldquo;{query}&rdquo;. Try searching &ldquo;Square&rdquo;, &ldquo;Titanium&rdquo;, or &ldquo;Sunglasses&rdquo;.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                {matches.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    onClick={() => {
                      if (query.trim()) addRecentSearch(query);
                      setIsSearchOpen(false);
                    }}
                    className="group border border-[#E5E5E5] hover:border-black transition-colors bg-white"
                  >
                    <div className="aspect-square bg-[#F5F5F5] p-3 overflow-hidden">
                      <ProductImage
                        src={product.image}
                        alt={product.name}
                        fallbackLabel={product.frameShape}
                        className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-2.5">
                      <p className="text-[12.5px] font-medium text-[#111111] truncate">{product.name}</p>
                      <p className="mt-0.5 text-[12px] font-semibold">{formatINR(product.price)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
