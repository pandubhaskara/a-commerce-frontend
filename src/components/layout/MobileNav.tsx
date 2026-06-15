import { NavLink } from 'react-router-dom';
import { Home, Search, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './MobileNav.css';

interface MobileNavProps {
  onSearchOpen: () => void;
  onCartOpen: () => void;
}

export default function MobileNav({ onSearchOpen, onCartOpen }: MobileNavProps) {
  const { itemCount } = useCart();

  return (
    <nav className="mobile-nav hide-desktop glass-strong" id="mobile-bottom-nav">
      <NavLink to="/" className={({ isActive }) => `mobile-nav__item ${isActive ? 'mobile-nav__item--active' : ''}`} end>
        <Home size={20} />
        <span>Home</span>
      </NavLink>
      <button className="mobile-nav__item" onClick={onSearchOpen}>
        <Search size={20} />
        <span>Search</span>
      </button>
      <button className="mobile-nav__item mobile-nav__cart" onClick={onCartOpen}>
        <ShoppingBag size={20} />
        {itemCount > 0 && <span className="mobile-nav__badge">{itemCount}</span>}
        <span>Cart</span>
      </button>
      <NavLink to="/account" className={({ isActive }) => `mobile-nav__item ${isActive ? 'mobile-nav__item--active' : ''}`}>
        <User size={20} />
        <span>Account</span>
      </NavLink>
    </nav>
  );
}
