import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { getProductById } from '../data/products.js';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  cart: 'lk_demo_cart_v1',
  wishlist: 'lk_demo_wishlist_v1',
  user: 'lk_demo_user_v1',
  users: 'lk_demo_users_v1',
  orders: 'lk_demo_orders_v1',
  frameFit: 'lk_demo_framefit_v1',
  recentSearches: 'lk_demo_searches_v1',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors in demo mode
  }
}

const DEFAULT_FRAMEFIT = {
  preferredLensWidth: 51,
  preferredBridgeWidth: 19,
  preferredTempleLength: 145,
};

const SEEDED_ORDER = [
  {
    id: 'ORD-LK-2026-1042',
    date: '2026-11-24T10:30:00.000Z',
    status: 'Delivered',
    paymentMethod: 'UPI',
    subtotal: 1900,
    discount: 190,
    shipping: 0,
    total: 1710,
    address: '42 Indiranagar 100 Feet Rd, Bengaluru 560038',
    items: [
      {
        cartKey: 'lk-hustlr-classic|dark-night|zero-power',
        productId: 'lk-hustlr-classic',
        name: 'Lenskart Hustlr Classic',
        brand: 'Lenskart Hustlr',
        variantName: 'Dark Night',
        image: getProductById('lk-hustlr-classic')?.image || '',
        sizeLabel: 'M',
        unitFramePrice: 1200,
        lensPrice: 700,
        quantity: 1,
        lensConfig: {
          powerTypeTitle: 'Zero Power',
          tierName: 'Essential CR-39 (1.50)',
          coatings: ['Blue-Light Screen Filter'],
          addons: [],
        },
      },
    ],
  },
];

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE_KEYS.wishlist, []));
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.user, null));
  const [users, setUsers] = useState(() =>
    readStorage(STORAGE_KEYS.users, [
      {
        id: 'user-1',
        firstName: 'Ananya',
        lastName: 'Rao',
        email: 'member@lenskart.in',
        mobile: '9876543210',
        password: 'password123',
        whatsappUpdates: true,
        joinedAt: '2026-10-12',
      },
    ])
  );
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.orders, SEEDED_ORDER));
  const [frameFitPrefs, setFrameFitPrefs] = useState(() =>
    readStorage(STORAGE_KEYS.frameFit, DEFAULT_FRAMEFIT)
  );
  const [recentSearches, setRecentSearches] = useState(() =>
    readStorage(STORAGE_KEYS.recentSearches, ['Hustlr', 'Titanium', 'Polarized'])
  );
  const [compareIds, setCompareIds] = useState([]);

  // UI overlays
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState('login');
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [lensLabState, setLensLabState] = useState({ open: false, product: null, variant: null, sizeLabel: null, quantity: 1 });
  const [toast, setToast] = useState(null);

  useEffect(() => writeStorage(STORAGE_KEYS.cart, cart), [cart]);
  useEffect(() => writeStorage(STORAGE_KEYS.wishlist, wishlist), [wishlist]);
  useEffect(() => writeStorage(STORAGE_KEYS.user, user), [user]);
  useEffect(() => writeStorage(STORAGE_KEYS.users, users), [users]);
  useEffect(() => writeStorage(STORAGE_KEYS.orders, orders), [orders]);
  useEffect(() => writeStorage(STORAGE_KEYS.frameFit, frameFitPrefs), [frameFitPrefs]);
  useEffect(() => writeStorage(STORAGE_KEYS.recentSearches, recentSearches), [recentSearches]);

  const showToast = useCallback((message, type = 'dark') => {
    const id = Date.now();
    setToast({ id, message, type });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 2800);
  }, []);

  const addToCart = useCallback(
    ({ product, variant, sizeLabel, quantity = 1, lensConfig = null, lensPrice = 0, openDrawer = true }) => {
      const selectedVariant = variant || product.variants?.[0] || {
        id: 'default',
        name: product.colour || 'Standard',
        image: product.image,
      };
      const finalSize = sizeLabel || product.sizeLabel || 'M';
      const lensSignature = lensConfig
        ? `${lensConfig.powerTypeId || lensConfig.powerTypeTitle}|${lensConfig.tierId || ''}|${(lensConfig.coatings || []).join(',')}|${(lensConfig.addons || []).join(',')}`
        : 'frame-only';
      const cartKey = `${product.id}|${selectedVariant.id}|${finalSize}|${lensSignature}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.cartKey === cartKey);
        if (existing) {
          return prev.map((item) =>
            item.cartKey === cartKey ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            cartKey,
            productId: product.id,
            name: product.name,
            brand: product.brand,
            category: product.category,
            variantId: selectedVariant.id,
            variantName: selectedVariant.name,
            image: selectedVariant.image || product.image,
            sizeLabel: finalSize,
            unitFramePrice: product.price,
            originalPrice: product.originalPrice,
            lensPrice,
            lensConfig,
            quantity,
          },
        ];
      });

      showToast(`${product.name} added to cart`);
      if (openDrawer) setIsCartDrawerOpen(true);
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (cartKey) => {
      setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
      showToast('Item removed from cart');
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((cartKey, deltaOrQty, isAbsolute = false) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.cartKey !== cartKey) return item;
          const nextQty = isAbsolute ? deltaOrQty : item.quantity + deltaOrQty;
          return nextQty <= 0 ? null : { ...item, quantity: Math.min(10, nextQty) };
        })
        .filter(Boolean)
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast('Removed from wishlist');
          return prev.filter((id) => id !== productId);
        }
        showToast('Saved to wishlist');
        return [productId, ...prev];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback((productId) => wishlist.includes(productId), [wishlist]);

  const moveWishlistToCart = useCallback(
    (product) => {
      addToCart({
        product,
        variant: product.variants?.[0],
        sizeLabel: product.sizeLabel,
        quantity: 1,
        lensConfig: null,
        lensPrice: 0,
        openDrawer: false,
      });
      setWishlist((prev) => prev.filter((id) => id !== product.id));
      showToast(`Moved ${product.name} to cart`);
    },
    [addToCart, showToast]
  );

  const addRecentSearch = useCallback((term) => {
    const clean = term.trim();
    if (!clean) return;
    setRecentSearches((prev) => [clean, ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 6));
  }, []);

  // Demo Auth (explicitly localStorage demonstration)
  const openAuth = useCallback((mode = 'login') => {
    setAuthInitialMode(mode);
    setIsAuthOpen(true);
  }, []);

  const loginDemo = useCallback(
    ({ identifier, password }) => {
      const normalized = identifier.trim().toLowerCase();
      const match = users.find(
        (u) => u.email.toLowerCase() === normalized || u.mobile === identifier.trim()
      );
      if (match && password && match.password !== password) {
        return { ok: false, error: 'Incorrect password. Try "password123" for member@lenskart.in.' };
      }
      const signedIn = match || {
        id: `user-${Date.now()}`,
        firstName: identifier.includes('@') ? identifier.split('@')[0] : 'Guest',
        lastName: 'Member',
        email: identifier.includes('@') ? identifier : `${identifier}@lenskart.in`,
        mobile: identifier.includes('@') ? '9000000000' : identifier,
        whatsappUpdates: true,
        joinedAt: new Date().toISOString().slice(0, 10),
      };
      setUser(signedIn);
      setIsAuthOpen(false);
      showToast(`Signed in as ${signedIn.firstName}`);
      return { ok: true, user: signedIn };
    },
    [users, showToast]
  );

  const signupDemo = useCallback(
    ({ firstName, lastName, mobile, email, password, whatsappUpdates }) => {
      const exists = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
      if (exists) {
        return { ok: false, error: 'An account with this email already exists.' };
      }
      const newUser = {
        id: `user-${Date.now()}`,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        mobile: mobile.trim(),
        email: email.trim().toLowerCase(),
        password,
        whatsappUpdates,
        joinedAt: new Date().toISOString().slice(0, 10),
      };
      setUsers((prev) => [newUser, ...prev]);
      setUser(newUser);
      setIsAuthOpen(false);
      showToast(`Welcome, ${newUser.firstName}! Account created`);
      return { ok: true, user: newUser };
    },
    [users, showToast]
  );

  const logoutDemo = useCallback(() => {
    setUser(null);
    showToast('Signed out');
  }, [showToast]);

  const placeOrder = useCallback(
    ({ address, paymentMethod, discountAmount = 0 }) => {
      const subtotal = cart.reduce((sum, item) => sum + (item.unitFramePrice + (item.lensPrice || 0)) * item.quantity, 0);
      const total = Math.max(0, subtotal - discountAmount);
      const newOrder = {
        id: `ORD-LK-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        date: new Date().toISOString(),
        status: 'Confirmed',
        paymentMethod,
        subtotal,
        discount: discountAmount,
        shipping: 0,
        total,
        address,
        items: [...cart],
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      showToast(`Order ${newOrder.id} placed`);
      return newOrder;
    },
    [cart, showToast]
  );

  const openLensLab = useCallback((product, variant = null, sizeLabel = null, quantity = 1) => {
    setLensLabState({ open: true, product, variant, sizeLabel, quantity });
  }, []);

  const closeLensLab = useCallback(() => {
    setLensLabState((prev) => ({ ...prev, open: false }));
  }, []);

  const toggleCompare = useCallback(
    (productId) => {
      setCompareIds((prev) => {
        if (prev.includes(productId)) return prev.filter((id) => id !== productId);
        if (prev.length >= 3) {
          showToast('Compare up to 3 frames at a time');
          return prev;
        }
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const clearCompare = useCallback(() => setCompareIds([]), []);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + (item.unitFramePrice + (item.lensPrice || 0)) * item.quantity, 0),
    [cart]
  );
  const cartMrpTotal = useMemo(
    () => cart.reduce((sum, item) => sum + ((item.originalPrice || item.unitFramePrice) + (item.lensPrice || 0)) * item.quantity, 0),
    [cart]
  );

  const value = {
    cart,
    cartCount,
    cartSubtotal,
    cartMrpTotal,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    wishlist,
    toggleWishlist,
    isInWishlist,
    moveWishlistToCart,
    user,
    openAuth,
    loginDemo,
    signupDemo,
    logoutDemo,
    orders,
    placeOrder,
    frameFitPrefs,
    setFrameFitPrefs,
    compareIds,
    toggleCompare,
    clearCompare,
    recentSearches,
    addRecentSearch,
    isSearchOpen,
    setIsSearchOpen,
    isAuthOpen,
    setIsAuthOpen,
    authInitialMode,
    setAuthInitialMode,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    lensLabState,
    openLensLab,
    closeLensLab,
    toast,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
