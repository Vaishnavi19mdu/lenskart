import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';
import { formatINR } from '../data/products.js';
import ProductImage from './ProductImage.jsx';

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (isCartDrawerOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
    return undefined;
  }, [isCartDrawerOpen]);

  if (!isCartDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-[85] flex justify-end">
      <div
        className="fixed inset-0 bg-black/45 animate-fade-in"
        onClick={() => setIsCartDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside
        className="relative z-10 w-full max-w-[430px] bg-white h-full flex flex-col shadow-2xl animate-drawer-right"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart drawer"
      >
        <div className="flex items-center justify-between px-6 h-[68px] border-b border-[#E5E5E5]">
          <h2 className="font-editorial text-2xl text-[#111111]">
            Your Bag <span className="font-sans text-[14px] text-[#666666] font-normal">({cartCount})</span>
          </h2>
          <button
            type="button"
            onClick={() => setIsCartDrawerOpen(false)}
            aria-label="Close cart"
            className="p-2 -mr-2 hover:bg-[#F5F5F5]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="h-16 w-16 bg-[#F5F5F5] flex items-center justify-center">
                <ShoppingBag className="w-7 h-7 text-[#666666]" strokeWidth={1.5} />
              </div>
              <p className="mt-5 font-editorial text-2xl text-[#111111]">Your cart is empty</p>
              <p className="mt-1.5 text-[13.5px] text-[#666666] max-w-[260px]">
                Explore eyeglasses, polarized sunglasses, or find your best match with FrameFit.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate('/shop');
                }}
                className="mt-6 rounded-full bg-black text-white px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] hover:bg-neutral-800 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E5E5E5]">
              {cart.map((item) => {
                const unitTotal = item.unitFramePrice + (item.lensPrice || 0);
                const itemHref = item.category === 'contact-lenses' ? '/contact-lenses' : `/product/${item.productId}`;
                return (
                  <div key={item.cartKey} className="py-4 flex gap-4">
                    <Link
                      to={itemHref}
                      onClick={() => setIsCartDrawerOpen(false)}
                      className="h-24 w-24 shrink-0 bg-[#F5F5F5] border border-[#E5E5E5] p-2"
                    >
                      <ProductImage src={item.image} alt={item.name} className="h-full w-full" />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={itemHref}
                          onClick={() => setIsCartDrawerOpen(false)}
                          className="text-[13.5px] font-medium text-[#111111] leading-snug hover:underline truncate"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.cartKey)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#757575] hover:text-black shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="mt-0.5 text-[11.5px] text-[#666666]">
                        {item.variantName} · Size {item.sizeLabel}
                      </p>

                      {item.lensConfig && (
                        <div className="mt-1.5 bg-[#EEF4FF] px-2 py-1 text-[10.5px] text-[#1E3A5F]">
                          <span className="font-semibold">{item.lensConfig.powerTypeTitle}</span>
                          {item.lensConfig.tierName && ` · ${item.lensConfig.tierName}`}
                          {item.lensPrice > 0 && ` (+${formatINR(item.lensPrice)})`}
                        </div>
                      )}

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#DCDCDC]">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.cartKey, -1)}
                            aria-label="Decrease quantity"
                            className="h-7 w-7 flex items-center justify-center hover:bg-[#F5F5F5]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-[12px] font-medium">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.cartKey, 1)}
                            aria-label="Increase quantity"
                            className="h-7 w-7 flex items-center justify-center hover:bg-[#F5F5F5]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <p className="text-[13.5px] font-semibold">
                          {formatINR(unitTotal * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[#E5E5E5] bg-[#FBF9F7] p-5 space-y-3">
            <div className="flex items-center justify-between text-[14px]">
              <span className="text-[#666666]">Subtotal</span>
              <span className="font-semibold text-[16px] text-[#111111]">{formatINR(cartSubtotal)}</span>
            </div>
            <p className="text-[11px] text-[#666666]">
              Free shipping on all orders. Apply promo codes in the full cart view.
            </p>
            <div className="grid grid-cols-1 gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate('/cart');
                }}
                className="w-full bg-black text-white py-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
              >
                View Cart &amp; Checkout <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
