import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import MobileNav from './MobileNav';
import SearchOverlay from '../common/SearchOverlay';
import CartDrawer from '../common/CartDrawer';

export default function Layout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const location = useLocation();

  // Don't show footer on checkout
  const hideFooter = location.pathname.startsWith('/checkout');

  return (
    <>
      <Navbar
        onSearchOpen={() => setSearchOpen(true)}
        onCartOpen={() => setCartOpen(true)}
      />

      <main className="animate-fade-in" key={location.pathname}>
        <Outlet />
      </main>

      {!hideFooter && <Footer />}

      <MobileNav
        onSearchOpen={() => setSearchOpen(true)}
        onCartOpen={() => setCartOpen(true)}
      />

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
