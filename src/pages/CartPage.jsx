import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus,
  Minus,
  Trash2,
  ShieldCheck,
  Tag,
  ArrowRight,
  CheckCircle2,
  ShoppingBag,
  Info,
} from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';
import { formatINR } from '../data/products.js';
import ProductImage from '../components/ProductImage.jsx';

const COUPONS = {
  LENS10: { label: '10% off coupon', calc: (sub) => Math.round(sub * 0.1) },
  FIRST500: { label: '₹500 off orders above ₹2,000', calc: (sub) => (sub >= 2000 ? 500 : 0) },
};

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartMrpTotal,
    updateCartQuantity,
    removeFromCart,
    user,
    openAuth,
    placeOrder,
  } = useStore();
  const navigate = useNavigate();

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponMessage, setCouponMessage] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderDone, setOrderDone] = useState(null);

  const [shippingName, setShippingName] = useState(user ? `${user.firstName} ${user.lastName}` : '');
  const [shippingPhone, setShippingPhone] = useState(user?.mobile || '');
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [checkoutError, setCheckoutError] = useState('');

  useEffect(() => {
    if (user) {
      setShippingName((prev) => prev || `${user.firstName} ${user.lastName}`.trim());
      setShippingPhone((prev) => prev || user.mobile || '');
    }
  }, [user]);

  const discountAmount = appliedCoupon ? COUPONS[appliedCoupon].calc(cartSubtotal) : 0;
  const totalAmount = Math.max(0, cartSubtotal - discountAmount);
  const mrpSavings = Math.max(0, cartMrpTotal - cartSubtotal);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!COUPONS[code]) {
      setCouponMessage('Invalid code. Try LENS10 or FIRST500.');
      setAppliedCoupon(null);
      return;
    }
    const amt = COUPONS[code].calc(cartSubtotal);
    if (amt <= 0) {
      setCouponMessage(`${code} requires a subtotal of at least ₹2,000.`);
      setAppliedCoupon(null);
      return;
    }
    setAppliedCoupon(code);
    setCouponMessage(`Applied ${code} — saving ${formatINR(amt)}!`);
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    setCheckoutError('');
    if (!shippingName.trim()) return setCheckoutError('Please enter recipient name.');
    if (!/^\d{10}$/.test(shippingPhone.trim())) return setCheckoutError('Enter a valid 10-digit phone number.');
    if (shippingAddress.trim().length < 10) return setCheckoutError('Enter a complete delivery address.');

    const created = placeOrder({
      address: `${shippingName.trim()}, ${shippingAddress.trim()} (Ph: ${shippingPhone.trim()})`,
      paymentMethod,
      discountAmount,
    });
    setOrderDone(created);
    setShowCheckout(false);
    setAppliedCoupon(null);
  };

  if (orderDone) {
    return (
      <div className="bg-[#FBF9F7] pt-[110px] pb-24 min-h-screen px-4">
        <div className="mx-auto max-w-xl bg-white border border-[#E5E5E5] p-8 sm:p-10 text-center shadow-sm">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" strokeWidth={1.6} />
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#666666]">
            Order Confirmed
          </p>
          <h1 className="mt-1 font-editorial text-3xl text-[#111111]">Thank you for ordering</h1>
          <p className="mt-2 text-[14px] text-[#666666]">
            Order ID: <strong className="text-[#111111]">{orderDone.id}</strong>
          </p>
          <p className="mt-1 text-[13px] text-[#666666]">
            Total recorded: <strong>{formatINR(orderDone.total)}</strong> via {orderDone.paymentMethod}
          </p>
          <div className="mt-5 bg-[#EEF4FF] p-3 text-[12px] text-[#1E3A5F]">
            Saved to your Order History. No real payment was processed.
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/profile?tab=orders"
              className="bg-black text-white px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.1em]"
            >
              View Order History
            </Link>
            <Link
              to="/shop"
              className="border border-black px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.1em]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FBF9F7] pt-[72px] min-h-screen">
      {/* Subtle safety bar echoing live Lenskart /cart */}
      <div className="border-b border-[#E5E5E5] bg-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between">
          <h1 className="font-editorial text-2xl sm:text-3xl text-[#111111]">
            Cart <span className="font-sans text-[15px] text-[#666666] font-normal">({cartCount} items)</span>
          </h1>
          <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#000042]">
            <ShieldCheck className="w-4 h-4" /> 100% safe checkout
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-10">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="h-20 w-20 rounded-full bg-white border border-[#E5E5E5] flex items-center justify-center shadow-sm">
              <ShoppingBag className="w-8 h-8 text-[#444444]" strokeWidth={1.4} />
            </div>
            <h2 className="mt-6 font-editorial text-3xl text-[#111111]">Your shopping cart is empty!</h2>
            <p className="mt-2 text-[14px] text-[#666666] max-w-md">
              Discover eyeglasses, polarized sunglasses, or let FrameFit rank frames matched to your measurements.
            </p>
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="mt-6 rounded-full bg-black text-white px-8 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.08em] hover:bg-neutral-800 transition-colors"
            >
              Continue Shopping
            </button>

            {!user && (
              <div className="mt-10 w-full max-w-md bg-white border border-[#E5E5E5] p-6 shadow-sm text-left flex items-center justify-between gap-4">
                <div>
                  <p className="text-[14px] font-semibold text-[#111111]">Login to view order history</p>
                  <p className="text-[12px] text-[#666666]">Sign in to sync your orders and saved frames.</p>
                </div>
                <button
                  type="button"
                  onClick={() => openAuth('login')}
                  className="border border-black px-4 py-2 text-[11.5px] font-semibold uppercase tracking-wider shrink-0 hover:bg-black hover:text-white transition-colors"
                >
                  Login
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => {
                const unitTotal = item.unitFramePrice + (item.lensPrice || 0);
                const itemHref = item.category === 'contact-lenses' ? '/contact-lenses' : `/product/${item.productId}`;
                return (
                  <div
                    key={item.cartKey}
                    className="bg-white border border-[#E5E5E5] p-4 sm:p-5 flex flex-col sm:flex-row gap-5"
                  >
                    <Link
                      to={itemHref}
                      className="h-28 w-full sm:w-32 shrink-0 bg-[#F5F5F5] border border-[#E5E5E5] p-3 flex items-center justify-center"
                    >
                      <ProductImage src={item.image} alt={item.name} className="h-full w-full" />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-[11px] uppercase tracking-[0.1em] text-[#666666]">{item.brand}</p>
                            <Link
                              to={itemHref}
                              className="text-[16px] font-medium text-[#111111] hover:underline"
                            >
                              {item.name}
                            </Link>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.cartKey)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1.5 text-[#757575] hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="mt-1 text-[12.5px] text-[#666666]">
                          Color: {item.variantName} · Size {item.sizeLabel}
                        </p>

                        {item.lensConfig && (
                          <div className="mt-2.5 bg-[#EEF4FF] border border-blue-100 p-2.5 text-[12px] text-[#1E3A5F]">
                            <p className="font-semibold">
                              LensLab: {item.lensConfig.powerTypeTitle}
                              {item.lensConfig.tierName ? ` — ${item.lensConfig.tierName}` : ''}
                            </p>
                            {(item.lensConfig.coatings?.length > 0 || item.lensConfig.addons?.length > 0) && (
                              <p className="mt-0.5 text-[11px]">
                                {[...(item.lensConfig.coatings || []), ...(item.lensConfig.addons || [])].join(', ')}
                              </p>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#F0F0F0] flex items-center justify-between gap-4">
                        <div className="inline-flex items-center border border-[#DCDCDC]">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.cartKey, -1)}
                            aria-label="Decrease quantity"
                            className="h-8 w-8 flex items-center justify-center hover:bg-[#F5F5F5]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-9 text-center text-[13px] font-semibold">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.cartKey, 1)}
                            aria-label="Increase quantity"
                            className="h-8 w-8 flex items-center justify-center hover:bg-[#F5F5F5]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-[16px] font-semibold text-[#111111]">
                            {formatINR(unitTotal * item.quantity)}
                          </p>
                          <p className="text-[11px] text-[#757575]">
                            Frame {formatINR(item.unitFramePrice)}
                            {item.lensPrice > 0 ? ` + Lens ${formatINR(item.lensPrice)}` : ''}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Demo Checkout Panel */}
              {showCheckout && (
                <form
                  onSubmit={handleCheckoutSubmit}
                  className="bg-white border border-black p-6 space-y-4 animate-fade-in"
                >
                  <h2 className="font-editorial text-2xl text-[#111111]">Checkout Details</h2>
                  <div className="flex items-start gap-2 bg-[#EEF4FF] p-3 text-[12px] text-[#1E3A5F]">
                    <Info className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>No real charge occurs. Submitting records a sample order inside your browser&apos;s localStorage.</span>
                  </div>

                  {checkoutError && (
                    <div className="border border-red-200 bg-red-50 px-3 py-2 text-[12.5px] text-red-700">
                      {checkoutError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#666666] mb-1">
                        Full Name*
                      </label>
                      <input
                        type="text"
                        value={shippingName}
                        onChange={(e) => setShippingName(e.target.value)}
                        placeholder="Ananya Rao"
                        className="w-full border border-[#DCDCDC] px-3 py-2.5 text-[13.5px] outline-none focus:border-black"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#666666] mb-1">
                        Mobile*
                      </label>
                      <input
                        type="tel"
                        value={shippingPhone}
                        onChange={(e) => setShippingPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        placeholder="9876543210"
                        className="w-full border border-[#DCDCDC] px-3 py-2.5 text-[13.5px] outline-none focus:border-black"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#666666] mb-1">
                      Delivery Address*
                    </label>
                    <textarea
                      rows={2}
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder="Flat / Street, City, State, Pincode"
                      className="w-full border border-[#DCDCDC] px-3 py-2.5 text-[13.5px] outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#666666] mb-2">
                      Simulated Payment Method
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {['UPI', 'Card', 'Cash on Delivery'].map((pm) => (
                        <button
                          key={pm}
                          type="button"
                          onClick={() => setPaymentMethod(pm)}
                          className={`py-2.5 px-2 text-[12px] border transition-colors ${
                            paymentMethod === pm ? 'border-black bg-black text-white font-medium' : 'border-[#DCDCDC] hover:border-black'
                          }`}
                        >
                          {pm}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-black text-white py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.12em] hover:bg-neutral-800"
                  >
                    Place Order — {formatINR(totalAmount)}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Bill Summary & Coupon */}
            <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-[96px]">
              {/* Coupon Card */}
              <div className="bg-white border border-[#E5E5E5] p-5">
                <div className="flex items-center gap-2 text-[13px] font-semibold text-[#111111]">
                  <Tag className="w-4 h-4" /> Apply Coupon Code
                </div>
                <form onSubmit={handleApplyCoupon} className="mt-3 flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="LENS10 or FIRST500"
                    className="flex-1 border border-[#DCDCDC] px-3 py-2 text-[13px] uppercase outline-none focus:border-black"
                  />
                  <button
                    type="submit"
                    className="border border-black px-4 py-2 text-[11.5px] font-semibold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                  >
                    Apply
                  </button>
                </form>
                {couponMessage && (
                  <p className={`mt-2 text-[12px] ${appliedCoupon ? 'text-emerald-700' : 'text-red-600'}`}>
                    {couponMessage}
                  </p>
                )}
              </div>

              {/* Price Summary */}
              <div className="bg-white border border-[#E5E5E5] p-5">
                <h2 className="font-editorial text-2xl text-[#111111]">Bill Details</h2>
                <div className="mt-4 space-y-2.5 text-[13.5px]">
                  <div className="flex justify-between">
                    <span className="text-[#666666]">Total MRP (incl. lenses)</span>
                    <span>{formatINR(cartMrpTotal)}</span>
                  </div>
                  {mrpSavings > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Product Discount</span>
                      <span>−{formatINR(mrpSavings)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-[#666666]">Subtotal</span>
                    <span className="font-medium">{formatINR(cartSubtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Coupon ({appliedCoupon})</span>
                      <span>−{formatINR(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-[#666666]">Shipping</span>
                    <span className="text-emerald-700 font-medium">FREE</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-black flex items-baseline justify-between">
                  <span className="font-semibold text-[14px]">Total Payable</span>
                  <span className="text-[22px] font-semibold">{formatINR(totalAmount)}</span>
                </div>

                {!showCheckout && (
                  <button
                    type="button"
                    onClick={() => setShowCheckout(true)}
                    className="mt-5 w-full bg-black text-white py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
                  >
                    Proceed to Checkout <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
