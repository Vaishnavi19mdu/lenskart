import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Menu,
  X,
  ArrowRight,
  MapPin,
  Eye,
  Sparkles,
  Wrench,
  Ruler,
  LogOut,
  Package,
} from 'lucide-react';
import BrandMark from './BrandMark.jsx';
import IndiaMiniMap from './IndiaMiniMap.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { FRAME_SHAPES } from '../data/products.js';
import { EDITORIAL_IMAGES } from '../data/editorial.js';

const MEGA_MENUS = {
  eyeglasses: {
    label: 'Eyeglasses',
    href: '/eyeglasses',
    tabs: [
      {
        id: 'buying-for',
        label: 'Buying for',
        content: (close) => (
          <div className="grid grid-cols-3 gap-5">
            {[
              { title: 'Men Eyeglasses', sub: 'Structured & Timeless', img: EDITORIAL_IMAGES.weSeeYouMen, href: '/eyeglasses?gender=Men' },
              { title: 'Women Eyeglasses', sub: 'Sculpted & Expressive', img: EDITORIAL_IMAGES.trendingMasaba, href: '/eyeglasses?gender=Women' },
              { title: 'Unisex & Teen', sub: 'Everyday Icons', img: EDITORIAL_IMAGES.weSeeYouEyeglasses, href: '/eyeglasses?gender=Unisex' },
            ].map((item) => (
              <Link
                key={item.title}
                to={item.href}
                onClick={close}
                className="group block overflow-hidden border border-[#E5E5E5] bg-[#F5F5F5]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="bg-white px-4 py-3 flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-medium text-[#111111]">{item.title}</p>
                    <p className="text-[11px] text-[#666666]">{item.sub}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#111111] transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        ),
      },
      {
        id: 'by-shape',
        label: 'By Shape',
        content: (close) => (
          <div className="grid grid-cols-4 gap-3">
            {FRAME_SHAPES.map((shape) => (
              <Link
                key={shape}
                to={`/eyeglasses?shape=${encodeURIComponent(shape)}`}
                onClick={close}
                className="flex items-center justify-between border border-[#E5E5E5] px-4 py-4 text-[13px] hover:border-black hover:bg-[#F5F5F5] transition-colors"
              >
                <span className="font-medium">{shape}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#666666]" />
              </Link>
            ))}
          </div>
        ),
      },
      {
        id: 'by-brand',
        label: 'By Brand',
        content: (close) => (
          <div className="grid grid-cols-4 gap-4">
            {[
              { name: 'OWNDAYS', note: 'Starting from ₹3,500', href: '/shop?brand=OWNDAYS' },
              { name: 'John Jacobs', note: 'Starting from ₹2,500', href: '/shop?brand=John+Jacobs' },
              { name: 'Lenskart Hustlr', note: 'Starting from ₹1,200', href: '/shop?brand=Lenskart+Hustlr' },
              { name: 'Vincent Chase', note: 'Starting from ₹1,200', href: '/shop?brand=Vincent+Chase' },
              { name: 'Lenskart Air', note: 'Feather-light TR90', href: '/shop?brand=Lenskart+Air' },
              { name: 'Meller', note: 'Bio-Acetate Edit', href: '/shop?brand=Meller' },
              { name: 'Lenskart Studio', note: 'Designer Capsules', href: '/shop?brand=Lenskart+Studio' },
              { name: 'All Brands', note: 'Explore full catalog', href: '/eyeglasses' },
            ].map((b) => (
              <Link
                key={b.name}
                to={b.href}
                onClick={close}
                className="border border-[#E5E5E5] p-4 hover:border-black transition-colors"
              >
                <p className="text-[13px] font-semibold tracking-wide text-[#111111]">{b.name}</p>
                <p className="mt-1 text-[11px] text-[#666666]">{b.note}</p>
              </Link>
            ))}
          </div>
        ),
      },
      {
        id: 'special-powers',
        label: 'Special Powers',
        content: (close) => (
          <div className="grid grid-cols-3 gap-4">
            {[
              { title: 'Zero Power / BLU Screen', sub: 'Starting from ₹1,200', href: '/lenslab?type=zero-power' },
              { title: 'Single Vision Power', sub: 'Distance & near clarity', href: '/lenslab?type=single-vision' },
              { title: 'Progressive Power', sub: 'Multi-focal lens studio', href: '/lenslab?type=progressive' },
            ].map((sp) => (
              <Link
                key={sp.title}
                to={sp.href}
                onClick={close}
                className="border border-[#E5E5E5] bg-[#F5F5F5] p-5 hover:border-black transition-colors"
              >
                <p className="text-[14px] font-medium text-[#111111]">{sp.title}</p>
                <p className="mt-1 text-[12px] text-[#666666]">{sp.sub}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider underline underline-offset-4">
                  Open LensLab <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        ),
      },
    ],
  },
  sunglasses: {
    label: 'Sunglasses',
    href: '/sunglasses',
    tabs: [
      {
        id: 'sun-for',
        label: 'Buying for',
        content: (close) => (
          <div className="grid grid-cols-3 gap-5">
            {[
              { title: 'Men Sunglasses', sub: 'Polarized UV400', img: EDITORIAL_IMAGES.trendingSN, href: '/sunglasses?gender=Men' },
              { title: 'Women Sunglasses', sub: 'Sculpted Cat Eye & Sun', img: EDITORIAL_IMAGES.frameYourStory, href: '/sunglasses?gender=Women' },
              { title: 'All Sunglasses', sub: 'Aviator, Square & More', img: EDITORIAL_IMAGES.heroMain, href: '/sunglasses' },
            ].map((item) => (
              <Link key={item.title} to={item.href} onClick={close} className="group block border border-[#E5E5E5]">
                <div className="aspect-[4/3] overflow-hidden bg-[#F5F5F5]">
                  <img src={item.img} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="bg-white px-4 py-3 flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-medium">{item.title}</p>
                    <p className="text-[11px] text-[#666666]">{item.sub}</p>
                  </div>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        ),
      },
      {
        id: 'sun-shape',
        label: 'By Shape',
        content: (close) => (
          <div className="grid grid-cols-4 gap-3">
            {['Square', 'Cat Eye', 'Aviator', 'Geometric', 'Rectangle', 'Clubmaster', 'Round'].map((shape) => (
              <Link
                key={shape}
                to={`/sunglasses?shape=${encodeURIComponent(shape)}`}
                onClick={close}
                className="flex items-center justify-between border border-[#E5E5E5] px-4 py-4 text-[13px] hover:border-black hover:bg-[#F5F5F5]"
              >
                <span className="font-medium">{shape}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#666666]" />
              </Link>
            ))}
          </div>
        ),
      },
    ],
  },
  stores: {
    label: 'Stores',
    href: '/stores',
    tabs: [
      {
        id: 'find-stores',
        label: 'Store Map & Hubs',
        content: (close) => (
          <div className="grid grid-cols-12 gap-5 items-stretch">
            <div className="col-span-5">
              <IndiaMiniMap onNavigate={close} />
            </div>
            <div className="col-span-7 flex flex-col justify-between gap-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block bg-black text-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em]">
                    2500+ Stores
                  </span>
                  <h4 className="mt-2 font-editorial text-3xl text-[#111111]">Visit us in store</h4>
                  <p className="mt-1 text-[13px] text-[#666666] max-w-md">
                    Explore interactive maps, book a complimentary eye test, or pick up online orders across flagship lounges.
                  </p>
                </div>
                <Link
                  to="/stores"
                  onClick={close}
                  className="shrink-0 bg-black text-white px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] hover:bg-neutral-800 inline-flex items-center gap-1.5"
                >
                  Open Map <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Eye, title: 'Free Eye Test', desc: 'Book a 12-step checkup online.', to: '/stores' },
                  { icon: Sparkles, title: 'Lens Replacement', desc: 'Upgrade inside LensLab.', to: '/lenslab' },
                  { icon: Wrench, title: 'Repair & Fixes', desc: 'Nose-pad & ultrasonic care.', to: '/stores' },
                ].map((s) => (
                  <Link
                    key={s.title}
                    to={s.to}
                    onClick={close}
                    className="border border-[#E5E5E5] p-3.5 hover:border-black transition-colors"
                  >
                    <s.icon className="w-4 h-4 text-[#111111]" />
                    <p className="mt-2 text-[13px] font-medium">{s.title}</p>
                    <p className="mt-0.5 text-[11.5px] text-[#666666] leading-snug">{s.desc}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ),
      },
      {
        id: 'popular-cities',
        label: 'Popular Cities',
        content: (close) => (
          <div className="grid grid-cols-12 gap-5 items-stretch">
            <div className="col-span-5">
              <IndiaMiniMap onNavigate={close} />
            </div>
            <div className="col-span-7 grid grid-cols-2 gap-3 content-start">
              {[
                { city: 'Bengaluru', count: '185+ stores' },
                { city: 'Mumbai', count: '140+ stores' },
                { city: 'New Delhi', count: '160+ stores' },
                { city: 'Hyderabad', count: '95+ stores' },
                { city: 'Pune', count: '80+ stores' },
                { city: 'Chennai', count: '75+ stores' },
                { city: 'Kolkata', count: '65+ stores' },
                { city: 'All', count: 'View full map' },
              ].map((c) => (
                <Link
                  key={c.city}
                  to={c.city === 'All' ? '/stores' : `/stores?city=${encodeURIComponent(c.city)}`}
                  onClick={close}
                  className="border border-[#E5E5E5] px-4 py-3 flex items-center justify-between hover:border-black hover:bg-[#F6F6F6] transition-colors"
                >
                  <div>
                    <p className="text-[13px] font-semibold text-[#111111]">
                      {c.city === 'All' ? 'All Locations' : c.city}
                    </p>
                    <p className="text-[11px] text-[#666666]">{c.count}</p>
                  </div>
                  <MapPin className="w-4 h-4 text-[#666666]" />
                </Link>
              ))}
            </div>
          </div>
        ),
      },
    ],
  },
};

export default function Header() {
  const {
    cartCount,
    wishlist,
    user,
    openAuth,
    logoutDemo,
    setIsSearchOpen,
    setIsCartDrawerOpen,
  } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState(null);
  const [activeMegaTab, setActiveMegaTab] = useState({});
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActiveMega(null);
    setAccountOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const isTransparent = isHome && !scrolled && !activeMega && !mobileOpen;

  const navItems = [
    { key: 'eyeglasses', label: 'Eyeglasses', to: '/eyeglasses', hasMega: true },
    { key: 'sunglasses', label: 'Sunglasses', to: '/sunglasses', hasMega: true },
    { key: 'contact-lenses', label: 'Contact Lenses', to: '/contact-lenses', hasMega: false },
    { key: 'stores', label: 'Stores', to: '/stores', hasMega: true, icon: MapPin },
    { key: 'try-at-home', label: 'Try @ Home', to: '/stores?tab=try-at-home', hasMega: false },
    { key: 'framefit', label: 'FrameFit', to: '/framefit', hasMega: false, highlight: true },
    { key: 'lenslab', label: 'LensLab', to: '/lenslab', hasMega: false },
  ];

  const currentMega = activeMega ? MEGA_MENUS[activeMega] : null;
  const currentTabId = currentMega
    ? activeMegaTab[activeMega] || currentMega.tabs[0].id
    : null;
  const currentTab = currentMega?.tabs.find((t) => t.id === currentTabId) || currentMega?.tabs[0];

  return (
    <div ref={headerRef} onMouseLeave={() => setActiveMega(null)}>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-300 ${
          isTransparent
            ? 'bg-gradient-to-b from-black/55 to-transparent text-white border-b border-transparent'
            : 'bg-white text-[#111111] border-b border-[#E5E5E5] shadow-[0_1px_10px_rgba(0,0,0,0.04)]'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Left: Mobile menu + Brand mark + Desktop Navigation */}
          <div className="flex items-center gap-4 lg:gap-6 xl:gap-8">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-1.5 -ml-1.5"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link to="/" aria-label="Home" className="shrink-0 flex items-center gap-2">
              <BrandMark
                variant={isTransparent ? 'white' : 'dark'}
                className="h-7 sm:h-8 w-auto"
              />
            </Link>

            <nav aria-label="Main" className="hidden lg:flex items-center gap-5 xl:gap-6">
              {navItems.map((item) => {
                const isActive =
                  item.key === 'try-at-home'
                    ? location.pathname === '/stores' && location.search.includes('try-at-home')
                    : item.key === 'stores'
                    ? location.pathname === '/stores' && !location.search.includes('try-at-home')
                    : location.pathname === item.to;
                const IconComp = item.icon;
                return (
                  <Link
                    key={item.key}
                    to={item.to}
                    onMouseEnter={() => setActiveMega(item.hasMega ? item.key : null)}
                    className={`relative py-2 text-[13px] tracking-[0.005em] whitespace-nowrap transition-opacity flex items-center gap-1.5 ${
                      isActive ? 'font-semibold' : 'font-normal hover:opacity-70'
                    }`}
                  >
                    {item.highlight && (
                      <Ruler className={`w-3.5 h-3.5 ${isTransparent ? 'text-white' : 'text-black'}`} />
                    )}
                    {IconComp && (
                      <IconComp className={`w-3.5 h-3.5 ${isTransparent ? 'text-white/90' : 'text-[#111111]'}`} strokeWidth={1.7} />
                    )}
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className={`absolute bottom-0 left-0 right-0 h-[1.5px] ${
                          isTransparent ? 'bg-white' : 'bg-black'
                        }`}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Search, Wishlist, Cart, Account */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search eyewear"
              className={`group flex items-center gap-2 pb-1 border-b transition-colors ${
                isTransparent
                  ? 'border-white/60 text-white hover:border-white'
                  : 'border-[#111111]/35 text-[#111111] hover:border-[#111111]'
              }`}
            >
              <Search className="w-[17px] h-[17px]" strokeWidth={1.7} />
              <span className="hidden xl:inline-block w-24 2xl:w-32 text-left text-[13px] opacity-75 group-hover:opacity-100">
                Search
              </span>
            </button>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative p-1 hover:opacity-70 transition-opacity"
            >
              <Heart className="w-[19px] h-[19px]" strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span
                  className={`absolute -top-0.5 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-semibold ${
                    isTransparent ? 'bg-white text-black' : 'bg-black text-white'
                  }`}
                >
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsCartDrawerOpen(true)}
              aria-label="Open cart"
              className="relative p-1 hover:opacity-70 transition-opacity"
            >
              <ShoppingCart className="w-[19px] h-[19px]" strokeWidth={1.6} />
              {cartCount > 0 && (
                <span
                  className={`absolute -top-0.5 -right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-semibold ${
                    isTransparent ? 'bg-white text-black' : 'bg-black text-white'
                  }`}
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Account Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setAccountOpen((prev) => !prev)}
                aria-label="Account menu"
                className="flex items-center gap-1.5 p-1 hover:opacity-70 transition-opacity"
              >
                <User className="w-[19px] h-[19px]" strokeWidth={1.6} />
                {user && (
                  <span className="hidden xl:inline text-[12px] font-medium max-w-[72px] truncate">
                    {user.firstName}
                  </span>
                )}
              </button>

              {accountOpen && (
                <div className="animate-fade-in absolute right-0 top-11 w-60 bg-white text-[#111111] border border-[#E5E5E5] shadow-[0_14px_38px_rgba(0,0,0,0.12)] z-50">
                  {user ? (
                    <div className="p-4">
                      <p className="text-[11px] uppercase tracking-wider text-[#666666]">Signed in</p>
                      <p className="mt-0.5 text-[14px] font-semibold truncate">
                        {user.firstName} {user.lastName}
                      </p>
                      <p className="text-[12px] text-[#666666] truncate">{user.email}</p>
                      <div className="mt-3 pt-3 border-t border-[#E5E5E5] flex flex-col gap-1">
                        <Link
                          to="/profile"
                          onClick={() => setAccountOpen(false)}
                          className="flex items-center gap-2.5 px-2 py-2 text-[13px] hover:bg-[#F5F5F5]"
                        >
                          <User className="w-4 h-4" /> My Profile
                        </Link>
                        <Link
                          to="/profile?tab=orders"
                          onClick={() => setAccountOpen(false)}
                          className="flex items-center gap-2.5 px-2 py-2 text-[13px] hover:bg-[#F5F5F5]"
                        >
                          <Package className="w-4 h-4" /> Order History
                        </Link>
                        <Link
                          to="/framefit"
                          onClick={() => setAccountOpen(false)}
                          className="flex items-center gap-2.5 px-2 py-2 text-[13px] hover:bg-[#F5F5F5]"
                        >
                          <Ruler className="w-4 h-4" /> FrameFit Profile
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            logoutDemo();
                            setAccountOpen(false);
                          }}
                          className="mt-1 flex items-center gap-2.5 px-2 py-2 text-[13px] text-red-700 hover:bg-red-50 text-left"
                        >
                          <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4">
                      <p className="text-[13px] font-medium text-[#111111]">Welcome</p>
                      <p className="mt-0.5 text-[12px] text-[#666666]">
                        Access your orders, wishlist &amp; FrameFit profile.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setAccountOpen(false);
                          openAuth('login');
                        }}
                        className="mt-3 w-full bg-black text-white py-2.5 text-[12px] font-semibold uppercase tracking-[0.08em] hover:bg-neutral-800 transition-colors"
                      >
                        Sign in or register
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAccountOpen(false);
                          navigate('/profile');
                        }}
                        className="mt-2 w-full border border-[#DCDCDC] py-2 text-[12px] font-medium hover:border-black transition-colors"
                      >
                        View Order History
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Desktop Hover Mega-Menu */}
      {currentMega && (
        <div className="hidden lg:block fixed top-[72px] left-0 right-0 z-40 animate-fade-in">
          <div className="bg-white border-b border-[#E5E5E5] shadow-[0_24px_48px_rgba(0,0,0,0.12)]">
            <div className="mx-auto max-w-[1440px] px-10 py-8 grid grid-cols-[220px_1fr] gap-8">
              <div className="border-r border-[#E5E5E5] pr-6 flex flex-col gap-1">
                {currentMega.tabs.map((tab) => {
                  const selected = tab.id === currentTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onMouseEnter={() => setActiveMegaTab((prev) => ({ ...prev, [activeMega]: tab.id }))}
                      onClick={() => setActiveMegaTab((prev) => ({ ...prev, [activeMega]: tab.id }))}
                      className={`flex items-center justify-between px-3 py-2.5 text-left text-[13.5px] transition-colors ${
                        selected ? 'bg-[#F5F5F5] font-semibold text-black' : 'text-[#666666] hover:text-black'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <ArrowRight className={`w-3.5 h-3.5 ${selected ? 'opacity-100' : 'opacity-0'}`} />
                    </button>
                  );
                })}
                <div className="mt-auto pt-6 border-t border-[#E5E5E5]">
                  <Link
                    to={currentMega.href}
                    onClick={() => setActiveMega(null)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] underline underline-offset-4"
                  >
                    Shop all {currentMega.label} <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
              <div>{currentTab?.content(() => setActiveMega(null))}</div>
            </div>
          </div>
          <div
            className="h-screen bg-black/35"
            onClick={() => setActiveMega(null)}
            aria-hidden="true"
          />
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 animate-fade-in"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-[84%] max-w-[340px] bg-white h-full flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 h-[68px] border-b border-[#E5E5E5]">
              <BrandMark variant="dark" wordmark className="h-6 w-auto" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-1.5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-6 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3.5 border-b border-[#E5E5E5] text-[15px] font-medium"
                >
                  <span className="flex items-center gap-2">
                    {item.highlight && <Ruler className="w-4 h-4" />}
                    {item.label}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#666666]" />
                </Link>
              ))}
              <Link
                to="/shop"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3.5 border-b border-[#E5E5E5] text-[15px]"
              >
                <span>Shop All Frames</span>
                <ArrowRight className="w-4 h-4 text-[#666666]" />
              </Link>
              <Link
                to="/wishlist"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3.5 border-b border-[#E5E5E5] text-[15px]"
              >
                <span>Wishlist ({wishlist.length})</span>
                <Heart className="w-4 h-4 text-[#666666]" />
              </Link>
              <Link
                to="/cart"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3.5 border-b border-[#E5E5E5] text-[15px]"
              >
                <span>Shopping Cart ({cartCount})</span>
                <ShoppingCart className="w-4 h-4 text-[#666666]" />
              </Link>
              <Link
                to="/stores"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3.5 text-[15px]"
              >
                <span>Stores &amp; Try @ Home</span>
                <MapPin className="w-4 h-4 text-[#666666]" />
              </Link>
            </div>
            <div className="p-5 border-t border-[#E5E5E5] bg-[#F5F5F5]">
              {user ? (
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center bg-black text-white py-3 text-[12px] font-semibold uppercase tracking-[0.08em]"
                >
                  Profile ({user.firstName})
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openAuth('login');
                  }}
                  className="w-full bg-black text-white py-3 text-[12px] font-semibold uppercase tracking-[0.08em]"
                >
                  Sign In / Register
                </button>
              )}
              <p className="mt-2.5 text-center text-[10px] text-[#666666]">
                Do More. Be More.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
