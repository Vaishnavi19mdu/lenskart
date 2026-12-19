import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import SearchBar from './components/SearchBar.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import LensLabDrawer from './components/LensLabDrawer.jsx';
import LoginModal from './components/LoginModal.jsx';
import Toast from './components/Toast.jsx';

import HomePage from './pages/HomePage.jsx';
import ProductListingPage from './pages/ProductListingPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import FrameFitPage from './pages/FrameFitPage.jsx';
import LensLabPage from './pages/LensLabPage.jsx';
import CartPage from './pages/CartPage.jsx';
import WishlistPage from './pages/WishlistPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import ContactLensesPage from './pages/ContactLensesPage.jsx';
import StoresPage from './pages/StoresPage.jsx';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <ScrollToTop />
      <Header />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ProductListingPage category="all" title="All Eyewear" />} />
          <Route path="/eyeglasses" element={<ProductListingPage category="eyeglasses" title="Eyeglasses" />} />
          <Route path="/sunglasses" element={<ProductListingPage category="sunglasses" title="Sunglasses" />} />
          <Route path="/contact-lenses" element={<ContactLensesPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/framefit" element={<FrameFitPage />} />
          <Route path="/lenslab" element={<LensLabPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/stores" element={<StoresPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <Footer />

      {/* Persistent Modals & Drawers */}
      <SearchBar />
      <CartDrawer />
      <LensLabDrawer />
      <LoginModal />
      <Toast />
    </div>
  );
}
