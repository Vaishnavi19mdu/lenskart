import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { User, Package, Ruler, LogOut, Info, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';
import { formatINR } from '../data/products.js';
import ProductImage from '../components/ProductImage.jsx';

export default function ProfilePage() {
  const { user, openAuth, logoutDemo, orders, frameFitPrefs, wishlist } = useStore();
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState(searchParams.get('tab') || 'profile');

  useEffect(() => {
    if (searchParams.get('tab')) setTab(searchParams.get('tab'));
  }, [searchParams]);

  return (
    <div className="bg-[#FBF9F7] pt-[72px] min-h-screen">
      <div className="border-b border-[#E5E5E5] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 py-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#666666]">
              Member Space
            </p>
            <h1 className="mt-1 font-editorial text-3xl sm:text-4xl text-[#111111]">
              {user ? `Hello, ${user.firstName}` : 'Your Account'}
            </h1>
          </div>

          <div className="flex items-center gap-2 border border-[#E5E5E5] p-1 bg-[#F5F5F5]">
            {[
              { id: 'profile', label: 'Profile', icon: User },
              { id: 'orders', label: `Orders (${orders.length})`, icon: Package },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-[12.5px] font-medium transition-colors ${
                  tab === item.id ? 'bg-white text-black shadow-sm' : 'text-[#666666] hover:text-black'
                }`}
              >
                <item.icon className="w-3.5 h-3.5" /> {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 py-10">
        <div className="mb-6 flex items-start gap-2 bg-[#EEF4FF] border border-blue-100 px-4 py-3 text-[12px] text-[#1E3A5F]">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Profile details and order history are stored locally in your browser&apos;s <code className="font-mono">localStorage</code>.
          </span>
        </div>

        {tab === 'profile' ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 bg-white border border-[#E5E5E5] p-6 sm:p-8">
              {user ? (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#666666]">Signed In</p>
                      <h2 className="mt-1 font-editorial text-2xl">
                        {user.firstName} {user.lastName}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={logoutDemo}
                      className="inline-flex items-center gap-1.5 border border-[#DCDCDC] px-3.5 py-2 text-[12px] text-red-700 hover:border-red-400"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Sign Out
                    </button>
                  </div>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13.5px]">
                    <div className="border-b border-[#F0F0F0] pb-3">
                      <p className="text-[11px] uppercase tracking-wider text-[#757575]">Email</p>
                      <p className="mt-1 font-medium">{user.email}</p>
                    </div>
                    <div className="border-b border-[#F0F0F0] pb-3">
                      <p className="text-[11px] uppercase tracking-wider text-[#757575]">Mobile</p>
                      <p className="mt-1 font-medium">{user.mobile}</p>
                    </div>
                    <div className="border-b border-[#F0F0F0] pb-3">
                      <p className="text-[11px] uppercase tracking-wider text-[#757575]">Saved Wishlist Items</p>
                      <p className="mt-1 font-medium">{wishlist.length} frames</p>
                    </div>
                    <div className="border-b border-[#F0F0F0] pb-3">
                      <p className="text-[11px] uppercase tracking-wider text-[#757575]">Member Since</p>
                      <p className="mt-1 font-medium">{user.joinedAt || '2026'}</p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="py-8 text-center">
                  <User className="w-10 h-10 text-[#666666] mx-auto" strokeWidth={1.3} />
                  <h2 className="mt-4 font-editorial text-2xl">Not signed in</h2>
                  <p className="mt-1.5 text-[13.5px] text-[#666666] max-w-sm mx-auto">
                    Sign in or create an account to personalize your profile. Orders placed at checkout remain visible under Order History.
                  </p>
                  <div className="mt-6 flex justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => openAuth('login')}
                      className="bg-black text-white px-6 py-3 text-[12px] font-semibold uppercase tracking-widest"
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => openAuth('signup')}
                      className="border border-black px-6 py-3 text-[12px] font-semibold uppercase tracking-widest"
                    >
                      Register
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="md:col-span-5 bg-white border border-[#E5E5E5] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#666666]">
                  <Ruler className="w-3.5 h-3.5" /> Saved FrameFit Profile
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                  {[
                    ['Lens', `${frameFitPrefs.preferredLensWidth} mm`],
                    ['Bridge', `${frameFitPrefs.preferredBridgeWidth} mm`],
                    ['Temple', `${frameFitPrefs.preferredTempleLength} mm`],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-[#F5F5F5] border border-[#E5E5E5] py-4">
                      <p className="text-[10.5px] uppercase tracking-wider text-[#666666]">{k}</p>
                      <p className="mt-1 text-[16px] font-semibold">{v}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[12.5px] text-[#666666] leading-relaxed">
                  These saved preferences automatically compute compatibility badges across product pages.
                </p>
              </div>
              <Link
                to="/framefit"
                className="mt-6 inline-flex items-center justify-center gap-2 border border-black py-3 text-[12px] font-semibold uppercase tracking-[0.1em] hover:bg-black hover:text-white transition-colors"
              >
                Update in FrameFit <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="bg-white border border-[#E5E5E5] p-12 text-center">
                <p className="font-editorial text-2xl">No orders yet</p>
                <Link to="/shop" className="mt-4 inline-block bg-black text-white px-6 py-3 text-[12px] font-semibold uppercase tracking-widest">
                  Shop Frames
                </Link>
              </div>
            ) : (
              orders.map((ord) => (
                <div key={ord.id} className="bg-white border border-[#E5E5E5] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E5E5E5]">
                    <div>
                      <p className="text-[13.5px] font-semibold text-[#111111]">{ord.id}</p>
                      <p className="text-[12px] text-[#666666]">
                        {new Date(ord.date).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}{' '}
                        · {ord.paymentMethod}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold">
                        {ord.status}
                      </span>
                      <p className="mt-1 text-[16px] font-semibold">{formatINR(ord.total)}</p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-3">
                    {ord.items.map((item) => (
                      <div key={item.cartKey} className="flex items-center gap-4">
                        <div className="h-16 w-16 bg-[#F5F5F5] border border-[#E5E5E5] p-2 shrink-0">
                          <ProductImage src={item.image} alt={item.name} className="h-full w-full" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <Link
                            to={item.category === 'contact-lenses' ? '/contact-lenses' : `/product/${item.productId}`}
                            className="text-[14px] font-medium hover:underline"
                          >
                            {item.name}
                          </Link>
                          <p className="text-[12px] text-[#666666]">
                            {item.variantName} · Size {item.sizeLabel} · Qty {item.quantity}
                          </p>
                          {item.lensConfig && (
                            <p className="text-[11px] text-[#1E3A5F]">
                              {item.lensConfig.powerTypeTitle}
                              {item.lensConfig.tierName ? ` · ${item.lensConfig.tierName}` : ''}
                            </p>
                          )}
                        </div>
                        <p className="text-[13.5px] font-semibold">
                          {formatINR((item.unitFramePrice + (item.lensPrice || 0)) * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
