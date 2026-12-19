import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Phone,
  Search,
  Star,
  Calendar,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  Home,
  Eye,
  Wrench,
  Sparkles,
  X,
} from 'lucide-react';
import { STORES, STORE_CITIES, STORE_SERVICES } from '../data/stores.js';
import { EDITORIAL_IMAGES } from '../data/editorial.js';
import { products } from '../data/products.js';
import StoreMap from '../components/StoreMap.jsx';
import ProductImage from '../components/ProductImage.jsx';
import { useStore } from '../context/StoreContext.jsx';

const BOOKINGS_STORAGE_KEY = 'lk_demo_store_bookings_v1';

const TIME_SLOTS = ['11:00 AM', '12:30 PM', '2:30 PM', '4:00 PM', '5:30 PM', '7:00 PM'];

function readBookings() {
  try {
    const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function StoresPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast, user } = useStore();

  const initialTab = searchParams.get('tab') === 'try-at-home' ? 'try-at-home' : 'locator';
  const initialCity = searchParams.get('city') || 'All';

  const [activeTab, setActiveTab] = useState(initialTab);
  const [selectedCity, setSelectedCity] = useState(
    STORE_CITIES.some((c) => c.id === initialCity) ? initialCity : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [serviceFilter, setServiceFilter] = useState('All');
  const [selectedStore, setSelectedStore] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  // Demo bookings persisted in localStorage
  const [bookings, setBookings] = useState(readBookings);
  const [bookingStore, setBookingStore] = useState(null);
  const [bookingName, setBookingName] = useState(user ? `${user.firstName} ${user.lastName}` : '');
  const [bookingPhone, setBookingPhone] = useState(user?.mobile || '');
  const [bookingDate, setBookingDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [bookingSlot, setBookingSlot] = useState(TIME_SLOTS[2]);
  const [bookingError, setBookingError] = useState('');

  // Try @ Home state
  const [homeFrames, setHomeFrames] = useState([products[0].id, products[2].id]);
  const [homeAddress, setHomeAddress] = useState('');
  const [homePincode, setHomePincode] = useState('');
  const [homeDate, setHomeDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [homeSlot, setHomeSlot] = useState(TIME_SLOTS[3]);
  const [homeConfirmed, setHomeConfirmed] = useState(null);
  const [homeError, setHomeError] = useState('');

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    const cityParam = searchParams.get('city');
    if (tabParam === 'try-at-home') setActiveTab('try-at-home');
    else if (tabParam === 'locator') setActiveTab('locator');
    if (cityParam && STORE_CITIES.some((c) => c.id === cityParam)) {
      setSelectedCity(cityParam);
      setSelectedStore(null);
    }
  }, [searchParams]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // ignore storage errors
    }
  }, [bookings]);

  const filteredStores = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STORES.filter((st) => {
      if (selectedCity !== 'All' && st.city !== selectedCity) return false;
      if (serviceFilter !== 'All' && !st.services.includes(serviceFilter)) return false;
      if (q) {
        const hay = `${st.name} ${st.city} ${st.address} ${st.tag}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCity, serviceFilter, searchQuery]);

  const cityView = useMemo(
    () => STORE_CITIES.find((c) => c.id === selectedCity) || STORE_CITIES[0],
    [selectedCity]
  );

  const handleCopyAddress = (store) => {
    navigator.clipboard?.writeText(`${store.name}, ${store.address}`).catch(() => {});
    setCopiedId(store.id);
    showToast('Store address copied');
    window.setTimeout(() => setCopiedId((prev) => (prev === store.id ? null : prev)), 2000);
  };

  const handleBookEyeTest = (e) => {
    e.preventDefault();
    setBookingError('');
    if (!bookingName.trim()) return setBookingError('Please enter your name.');
    if (!/^\d{10}$/.test(bookingPhone.trim())) return setBookingError('Enter a valid 10-digit mobile number.');

    const record = {
      id: `APT-${Math.floor(10000 + Math.random() * 90000)}`,
      type: 'In-Store Eye Test',
      storeName: bookingStore.name,
      city: bookingStore.city,
      name: bookingName.trim(),
      phone: bookingPhone.trim(),
      date: bookingDate,
      slot: bookingSlot,
    };
    setBookings((prev) => [record, ...prev]);
    setBookingStore(null);
    showToast(`Eye test booked for ${bookingDate} at ${bookingSlot}`);
  };

  const toggleHomeFrame = (id) => {
    setHomeFrames((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 5) {
        showToast('Select up to 5 frames for Try @ Home');
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleHomeSubmit = (e) => {
    e.preventDefault();
    setHomeError('');
    if (homeFrames.length === 0) return setHomeError('Pick at least 1 frame to try at home.');
    if (!/^\d{6}$/.test(homePincode.trim())) return setHomeError('Enter a valid 6-digit pincode.');
    if (homeAddress.trim().length < 10) return setHomeError('Enter a complete home address.');

    const record = {
      id: `HT-${Math.floor(10000 + Math.random() * 90000)}`,
      type: 'Try @ Home',
      storeName: `${homeFrames.length} curated trial frames`,
      city: `Pincode ${homePincode.trim()}`,
      name: user ? user.firstName : 'Guest',
      phone: user?.mobile || '',
      date: homeDate,
      slot: homeSlot,
    };
    setBookings((prev) => [record, ...prev]);
    setHomeConfirmed(record);
    showToast('Try @ Home visit scheduled');
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setSearchParams(tab === 'try-at-home' ? { tab: 'try-at-home' } : {});
  };

  const switchCity = (cityId) => {
    setSelectedCity(cityId);
    setSelectedStore(null);
    setSearchParams(cityId === 'All' ? {} : { city: cityId });
  };

  return (
    <div className="bg-white pt-[72px] min-h-screen">
      {/* Compact Editorial Hero */}
      <div className="relative h-[220px] sm:h-[260px] bg-black overflow-hidden">
        <img
          src={EDITORIAL_IMAGES.storefront}
          alt="Optical Storefront"
          className="h-full w-full object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="relative z-10 mx-auto max-w-[1440px] h-full px-4 sm:px-6 lg:px-10 pb-8 flex flex-col justify-end text-white">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-white/75">
            2500+ Locations Across India
          </p>
          <div className="mt-2 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h1 className="font-editorial text-4xl sm:text-5xl leading-none">
              Stores &amp; Try @ Home
            </h1>

            <div className="flex items-center border border-white/30 bg-black/40 backdrop-blur-sm self-start sm:self-auto">
              <button
                type="button"
                onClick={() => switchTab('locator')}
                className={`px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] inline-flex items-center gap-1.5 transition-colors ${
                  activeTab === 'locator' ? 'bg-white text-black' : 'text-white hover:bg-white/10'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" /> Store Locator Map
              </button>
              <button
                type="button"
                onClick={() => switchTab('try-at-home')}
                className={`px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] inline-flex items-center gap-1.5 transition-colors ${
                  activeTab === 'try-at-home' ? 'bg-white text-black' : 'text-white hover:bg-white/10'
                }`}
              >
                <Home className="w-3.5 h-3.5" /> Try @ Home
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-10 space-y-12">
        {activeTab === 'locator' ? (
          <>
            {/* Search & City Filter Bar */}
            <div className="space-y-4 pb-6 border-b border-[#E5E5E5]">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-lg">
                  <Search className="w-4 h-4 text-[#757575] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search city, area, or flagship lounge..."
                    className="w-full border border-[#DCDCDC] pl-10 pr-4 py-2.5 text-[13.5px] outline-none focus:border-black transition-colors"
                  />
                </div>

                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                  <span className="text-[11px] uppercase tracking-wider text-[#757575] shrink-0 mr-1">
                    Service:
                  </span>
                  {['All', ...STORE_SERVICES].map((srv) => (
                    <button
                      key={srv}
                      type="button"
                      onClick={() => setServiceFilter(srv)}
                      className={`shrink-0 px-3 py-1.5 text-[12px] border transition-colors ${
                        serviceFilter === srv
                          ? 'border-black bg-black text-white'
                          : 'border-[#E5E5E5] text-[#444444] hover:border-black'
                      }`}
                    >
                      {srv}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {STORE_CITIES.map((city) => {
                  const active = selectedCity === city.id;
                  return (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => switchCity(city.id)}
                      className={`px-3.5 py-1.5 text-[12.5px] border transition-colors ${
                        active
                          ? 'border-black bg-black text-white font-medium'
                          : 'border-[#E5E5E5] bg-[#F8F8F6] text-[#111111] hover:border-black'
                      }`}
                    >
                      {city.label}
                      <span className={`ml-1.5 text-[10.5px] ${active ? 'text-white/70' : 'text-[#757575]'}`}>
                        {city.id === 'All' ? `(${STORES.length})` : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Split Store List + Live Interactive Leaflet Map */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Scrollable Store Directory */}
              <div className="lg:col-span-5 space-y-3 lg:max-h-[580px] lg:overflow-y-auto lg:pr-1">
                {filteredStores.length === 0 ? (
                  <div className="border border-[#E5E5E5] bg-[#F6F6F6] p-10 text-center">
                    <p className="font-editorial text-2xl">No stores found</p>
                    <p className="mt-1.5 text-[13px] text-[#666666]">
                      Try clearing your search or selecting All Cities.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setServiceFilter('All');
                        switchCity('All');
                      }}
                      className="mt-4 bg-black text-white px-5 py-2 text-[11.5px] font-semibold uppercase tracking-wider"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  filteredStores.map((st) => {
                    const active = selectedStore?.id === st.id;
                    return (
                      <article
                        key={st.id}
                        onClick={() => setSelectedStore(st)}
                        className={`cursor-pointer border p-5 transition-all ${
                          active
                            ? 'border-black bg-[#FBF9F7] shadow-sm'
                            : 'border-[#E5E5E5] bg-white hover:border-black'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] bg-black text-white px-2 py-0.5">
                                {st.tag}
                              </span>
                              <span className="text-[11px] font-medium text-[#666666]">{st.city}</span>
                              <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold">
                                <Star className="w-3 h-3 fill-black text-black" /> {st.rating}
                              </span>
                            </div>
                            <h2 className="mt-2 text-[16px] font-semibold text-[#111111] leading-snug">
                              {st.name}
                            </h2>
                          </div>
                          <MapPin className={`w-4 h-4 shrink-0 mt-1 ${active ? 'text-black fill-black/10' : 'text-[#757575]'}`} />
                        </div>

                        <p className="mt-2 text-[12.5px] text-[#555555] leading-relaxed">{st.address}</p>

                        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#666666]">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" /> {st.hours}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5" /> {st.phone}
                          </span>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {st.services.map((srv) => (
                            <span
                              key={srv}
                              className="text-[10.5px] border border-[#E5E5E5] bg-white px-2 py-0.5 text-[#444444]"
                            >
                              {srv}
                            </span>
                          ))}
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#E5E5E5] flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setBookingStore(st);
                              setBookingError('');
                            }}
                            className="bg-black text-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] hover:bg-neutral-800 inline-flex items-center gap-1.5"
                          >
                            <Calendar className="w-3 h-3" /> Book Eye Test
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCopyAddress(st);
                            }}
                            className="border border-[#DCDCDC] px-3 py-2 text-[11px] font-medium hover:border-black inline-flex items-center gap-1"
                          >
                            {copiedId === st.id ? <Check className="w-3 h-3 text-emerald-700" /> : <Copy className="w-3 h-3" />}
                            {copiedId === st.id ? 'Copied' : 'Copy'}
                          </button>

                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${st.lat},${st.lng}`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="ml-auto text-[11.5px] font-medium underline underline-offset-4 inline-flex items-center gap-1 hover:opacity-70"
                          >
                            Directions <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>

              {/* Right: Real Interactive Leaflet Map */}
              <div className="lg:col-span-7 lg:sticky lg:top-[96px]">
                <StoreMap
                  stores={filteredStores}
                  selectedStore={selectedStore}
                  onSelectStore={setSelectedStore}
                  onBookStore={(st) => {
                    setBookingStore(st);
                    setBookingError('');
                  }}
                  cityView={cityView}
                />
                <p className="mt-2.5 text-[11.5px] text-[#757575]">
                  Click any marker pin or store card to inspect hours, copy address, open Google Maps directions, or schedule an eye test.
                </p>
              </div>
            </div>
          </>
        ) : (
          /* Try @ Home Booking Experience */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#666666]">
                  Home Styling Service
                </p>
                <h2 className="mt-1 font-editorial text-3xl text-[#111111]">
                  Pick up to 5 frames to try at home
                </h2>
                <p className="mt-1.5 text-[13.5px] text-[#666666]">
                  Selected: <strong>{homeFrames.length} / 5</strong> frames
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {products.slice(0, 9).map((p) => {
                  const chosen = homeFrames.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => toggleHomeFrame(p.id)}
                      className={`text-left border transition-all ${
                        chosen ? 'border-black ring-1 ring-black bg-[#FBF9F7]' : 'border-[#E5E5E5] bg-white hover:border-black'
                      }`}
                    >
                      <div className="relative aspect-[1/0.82] bg-[#F6F6F6] p-3">
                        <ProductImage src={p.image} alt={p.name} className="h-full w-full" />
                        {chosen && (
                          <span className="absolute top-2 right-2 h-6 w-6 bg-black text-white flex items-center justify-center">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                      <div className="p-2.5">
                        <p className="text-[12.5px] font-medium truncate">{p.name}</p>
                        <p className="text-[11px] text-[#666666]">{p.frameShape} · {p.sizeLabel}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-[96px]">
              {homeConfirmed ? (
                <div className="border border-black bg-[#FBF9F7] p-7 text-center">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="mt-3 font-editorial text-2xl">Try @ Home Scheduled</h3>
                  <p className="mt-1.5 text-[13px] text-[#666666]">
                    Booking ID: <strong className="text-black">{homeConfirmed.id}</strong>
                  </p>
                  <p className="mt-1 text-[13px] text-[#666666]">
                    {homeConfirmed.date} at {homeConfirmed.slot} · {homeConfirmed.city}
                  </p>
                  <button
                    type="button"
                    onClick={() => setHomeConfirmed(null)}
                    className="mt-6 border border-black px-5 py-2.5 text-[12px] font-semibold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                  >
                    Book Another Visit
                  </button>
                </div>
              ) : (
                <form onSubmit={handleHomeSubmit} className="border border-black bg-[#FBF9F7] p-6 space-y-4">
                  <h3 className="font-editorial text-2xl">Schedule Your Visit</h3>
                  {homeError && (
                    <div className="border border-red-200 bg-red-50 px-3 py-2 text-[12.5px] text-red-700">
                      {homeError}
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#666666] mb-1">
                        Pincode*
                      </label>
                      <input
                        type="text"
                        value={homePincode}
                        onChange={(e) => setHomePincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        placeholder="560038"
                        className="w-full border border-[#DCDCDC] bg-white px-3 py-2.5 text-[13px] outline-none focus:border-black"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#666666] mb-1">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={homeDate}
                        onChange={(e) => setHomeDate(e.target.value)}
                        className="w-full border border-[#DCDCDC] bg-white px-3 py-2.5 text-[13px] outline-none focus:border-black"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#666666] mb-1">
                      Home Address*
                    </label>
                    <textarea
                      rows={2}
                      value={homeAddress}
                      onChange={(e) => setHomeAddress(e.target.value)}
                      placeholder="Apartment, Street, Landmark"
                      className="w-full border border-[#DCDCDC] bg-white px-3 py-2.5 text-[13px] outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#666666] mb-1.5">
                      Time Slot
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setHomeSlot(slot)}
                          className={`py-2 text-[11.5px] border ${
                            homeSlot === slot ? 'border-black bg-black text-white font-medium' : 'border-[#DCDCDC] bg-white hover:border-black'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-black text-white py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-neutral-800"
                  >
                    Confirm Visit ({homeFrames.length} frames)
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* Saved Demo Appointments */}
        {bookings.length > 0 && (
          <section className="pt-10 border-t border-[#E5E5E5]">
            <h2 className="font-editorial text-2xl mb-4">Your Scheduled Appointments</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {bookings.map((b) => (
                <div key={b.id} className="border border-[#E5E5E5] bg-[#FBF9F7] p-5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5">
                      {b.type}
                    </span>
                    <span className="text-[#666666]">{b.id}</span>
                  </div>
                  <p className="mt-2.5 text-[14.5px] font-semibold">{b.storeName}</p>
                  <p className="mt-0.5 text-[12.5px] text-[#666666]">
                    {b.date} · {b.slot} · {b.city}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Services Grid */}
        <section className="pt-10 border-t border-[#E5E5E5]">
          <h2 className="font-editorial text-3xl mb-6">In-Store Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Eye, title: 'Free Eye Test', desc: '12-step computerized optometry consultation booked online.' },
              { icon: Home, title: 'Try @ Home', desc: 'Curated box of up to 5 trial frames brought to your doorstep.' },
              { icon: Wrench, title: 'Repair & Fixes', desc: 'Nose-pad swaps, screw tightening, and ultrasonic frame clean.' },
              { icon: Sparkles, title: 'Lens Upgrades', desc: 'Upgrade power, index & coatings anytime inside LensLab.', link: '/lenslab' },
            ].map((s) => (
              <div key={s.title} className="border border-[#E5E5E5] p-6 flex flex-col justify-between">
                <div>
                  <s.icon className="w-5 h-5" />
                  <h3 className="mt-4 font-editorial text-2xl">{s.title}</h3>
                  <p className="mt-2 text-[13px] text-[#666666] leading-relaxed">{s.desc}</p>
                </div>
                {s.link && (
                  <Link to={s.link} className="mt-4 text-[12px] font-semibold uppercase tracking-wider underline underline-offset-4">
                    Open LensLab
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Book Free Eye Test Modal */}
      {bookingStore && (
        <div className="fixed inset-0 z-[105] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55 animate-fade-in" onClick={() => setBookingStore(null)} />
          <div className="relative z-10 w-full max-w-md bg-white border border-black p-6 shadow-2xl animate-modal-in">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#666666]">
                  Store Appointment
                </p>
                <h3 className="mt-1 font-editorial text-2xl">Book Free Eye Test</h3>
                <p className="mt-0.5 text-[12.5px] text-[#666666]">{bookingStore.name}, {bookingStore.city}</p>
              </div>
              <button type="button" onClick={() => setBookingStore(null)} className="p-1 hover:bg-[#F5F5F5]">
                <X className="w-5 h-5" />
              </button>
            </div>

            {bookingError && (
              <div className="mt-3 border border-red-200 bg-red-50 px-3 py-2 text-[12px] text-red-700">
                {bookingError}
              </div>
            )}

            <form onSubmit={handleBookEyeTest} className="mt-5 space-y-3.5">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#666666] mb-1">
                  Full Name*
                </label>
                <input
                  type="text"
                  value={bookingName}
                  onChange={(e) => setBookingName(e.target.value)}
                  placeholder="Ananya Rao"
                  className="w-full border border-[#DCDCDC] px-3 py-2.5 text-[13.5px] outline-none focus:border-black"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#666666] mb-1">
                    Mobile*
                  </label>
                  <input
                    type="tel"
                    value={bookingPhone}
                    onChange={(e) => setBookingPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="9876543210"
                    className="w-full border border-[#DCDCDC] px-3 py-2.5 text-[13.5px] outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#666666] mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full border border-[#DCDCDC] px-3 py-2.5 text-[13.5px] outline-none focus:border-black"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#666666] mb-1.5">
                  Time Slot
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setBookingSlot(slot)}
                      className={`py-2 text-[11.5px] border ${
                        bookingSlot === slot ? 'border-black bg-black text-white font-medium' : 'border-[#DCDCDC] hover:border-black'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-black text-white py-3 text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-neutral-800"
              >
                Confirm Appointment
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
