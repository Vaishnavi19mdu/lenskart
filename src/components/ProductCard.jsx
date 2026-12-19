import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Rotate3D, Ruler } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';
import { formatINR } from '../data/products.js';
import ProductImage from './ProductImage.jsx';

export default function ProductCard({ product, fitScore = null, showQuickFit = false }) {
  const { isInWishlist, toggleWishlist } = useStore();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [spun, setSpun] = useState(false);

  const variants = product.variants && product.variants.length > 0 ? product.variants : [];
  const activeVariant = variants[selectedVariantIdx] || null;
  const displayImage = activeVariant?.image || product.image;
  const wished = isInWishlist(product.id);

  return (
    <article className="group flex flex-col bg-white border border-[#EBEBEB] hover:border-[#C4C4C4] transition-colors duration-200">
      {/* Studio Image Container */}
      <div className="relative aspect-[1/0.86] w-full bg-[#F6F6F6] overflow-hidden">
        <Link
          to={`/product/${product.id}`}
          className="block h-full w-full p-2.5 sm:p-3"
          aria-label={product.name}
        >
          <ProductImage
            src={displayImage}
            alt={product.name}
            fallbackLabel={product.frameShape}
            className={`h-full w-full transition-transform duration-500 ease-out ${
              spun ? '-scale-x-100 scale-105' : 'group-hover:scale-105'
            }`}
          />
        </Link>

        {/* Optional FrameFit Score Pill */}
        {fitScore !== null && (
          <div className="absolute top-2.5 left-2.5 bg-black text-white px-2 py-1 text-[10px] font-semibold tracking-wider uppercase flex items-center gap-1">
            <Ruler className="w-3 h-3" />
            {fitScore}% Fit
          </div>
        )}

        {/* Quick-wish persistent state indicator if wishlisted */}
        {wished && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            aria-label="Remove from wishlist"
            className="absolute top-2.5 right-2.5 h-8 w-8 bg-white/95 border border-[#E5E5E5] flex items-center justify-center shadow-sm"
          >
            <Heart className="w-4 h-4 fill-black text-black" />
          </button>
        )}

        {/* Hover Actions Bar matching live Lenskart PLP (Wishlist + View in 360°) */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#E5E5E5] bg-white/95 backdrop-blur-[2px] px-3 py-2 text-[11px] font-medium text-[#111111] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            className="inline-flex items-center gap-1.5 hover:opacity-65 transition-opacity"
          >
            <Heart className={`w-3.5 h-3.5 ${wished ? 'fill-black text-black' : ''}`} />
            <span>{wished ? 'Wishlisted' : 'Wishlist'}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setSpun((prev) => !prev);
            }}
            className="inline-flex items-center gap-1 text-[#666666] hover:text-black transition-colors"
            title="Toggle mirrored angle preview"
          >
            <Rotate3D className="w-3.5 h-3.5" />
            <span>View in 360°</span>
          </button>
        </div>
      </div>

      {/* Info Footer */}
      <div className="flex flex-1 flex-col justify-between px-3.5 py-3 bg-white">
        {/* Row 1: Product Title + Swatch Bubbles + +N */}
        <div className="flex items-center justify-between gap-2">
          <Link
            to={`/product/${product.id}`}
            className="text-[13.5px] font-normal text-[#111111] truncate hover:underline underline-offset-2"
            title={product.name}
          >
            {product.name}
          </Link>

          <div className="flex items-center gap-1.5 shrink-0">
            {variants.slice(0, 3).map((variant, idx) => {
              const selected = idx === selectedVariantIdx;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantIdx(idx)}
                  aria-label={`Select color ${variant.name}`}
                  title={variant.name}
                  className={`h-[18px] w-[18px] rounded-full p-[1.5px] transition-all ${
                    selected ? 'ring-1 ring-black ring-offset-0' : 'ring-1 ring-[#DCDCDC] hover:ring-[#888]'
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
            {product.extraColors > 0 && (
              <Link
                to={`/product/${product.id}`}
                className="text-[11px] text-[#757575] hover:text-black ml-0.5"
              >
                + {product.extraColors}
              </Link>
            )}
          </div>
        </div>

        {/* Row 2: Price + Strikethrough MRP */}
        <div className="mt-1 flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[14px] font-semibold tracking-[-0.01em] text-[#111111]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-[12px] font-normal text-[#888888] line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          {showQuickFit && (
            <span className="text-[10.5px] text-[#666666]">
              {product.lensWidth}-{product.bridgeWidth}-{product.templeLength}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
