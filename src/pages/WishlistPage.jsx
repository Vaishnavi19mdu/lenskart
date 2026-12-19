import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';
import { products, formatINR } from '../data/products.js';
import ProductImage from '../components/ProductImage.jsx';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, moveWishlistToCart, user, openAuth } = useStore();
  const savedProducts = wishlist
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div className="bg-white pt-[72px] min-h-screen">
      <div className="border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-8 flex items-baseline gap-3">
          <h1 className="font-editorial text-3xl sm:text-[40px] text-[#111111]">Your Wishlist</h1>
          <span className="text-[13px] text-[#757575]">· {savedProducts.length} items</span>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-10">
        {savedProducts.length === 0 ? (
          <div className="py-20 text-center max-w-md mx-auto">
            <div className="mx-auto h-20 w-20 border border-[#E5E5E5] bg-[#F5F5F5] flex items-center justify-center">
              <Heart className="w-8 h-8 text-[#555555]" strokeWidth={1.3} />
            </div>
            <h2 className="mt-6 font-editorial text-3xl text-[#111111]">Found something you love?</h2>
            <p className="mt-2 text-[14px] text-[#666666]">
              Tap the heart icon on any frame to save it here for quick comparison and checkout.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/shop"
                className="bg-black text-white px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.1em] inline-flex items-center gap-2 hover:bg-neutral-800"
              >
                Explore Frames <ArrowRight className="w-4 h-4" />
              </Link>
              {!user && (
                <button
                  type="button"
                  onClick={() => openAuth('login')}
                  className="px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.1em] underline underline-offset-4"
                >
                  Login &rarr;
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {savedProducts.map((product) => (
              <article key={product.id} className="border border-[#E5E5E5] bg-white flex flex-col">
                <div className="relative bg-[#F5F5F5] aspect-[1/0.9] p-4">
                  <Link to={`/product/${product.id}`} className="block h-full w-full">
                    <ProductImage src={product.image} alt={product.name} className="h-full w-full" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Remove from wishlist"
                    className="absolute top-2.5 right-2.5 h-8 w-8 bg-white border border-[#DCDCDC] flex items-center justify-center hover:border-black"
                  >
                    <Trash2 className="w-4 h-4 text-[#555555]" />
                  </button>
                </div>

                <div className="p-3.5 flex flex-1 flex-col justify-between">
                  <div>
                    <p className="text-[10.5px] uppercase tracking-wider text-[#757575]">{product.brand}</p>
                    <Link
                      to={`/product/${product.id}`}
                      className="mt-0.5 block text-[14px] font-medium text-[#111111] truncate hover:underline"
                    >
                      {product.name}
                    </Link>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-[14px] font-semibold">{formatINR(product.price)}</span>
                      <span className="text-[12px] text-[#757575] line-through">{formatINR(product.originalPrice)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => moveWishlistToCart(product)}
                    className="mt-4 w-full bg-black text-white py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] hover:bg-neutral-800 transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" /> Move to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
