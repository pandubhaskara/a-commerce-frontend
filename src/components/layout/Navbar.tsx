import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { categories } from '../../data/categories';
import './Navbar.css';

interface NavbarProps {
  onSearchOpen: () => void;
  onCartOpen: () => void;
}

export default function Navbar({ onSearchOpen, onCartOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const { itemCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [prevPath, setPrevPath] = useState(location.pathname);
  if (location.pathname !== prevPath) {
    setPrevPath(location.pathname);
    setMobileOpen(false);
    setProfileOpen(false);
    setCategoryOpen(false);
  }

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClick = () => {
      setProfileOpen(false);
      setCategoryOpen(false);
    };
    if (profileOpen || categoryOpen) {
      document.addEventListener('click', handleClick);
      return () => document.removeEventListener('click', handleClick);
    }
  }, [profileOpen, categoryOpen]);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="main-nav">
        <div className="navbar__inner container">
          {/* Logo */}
          <Link to="/" className="navbar__logo" id="nav-logo">
            <span className="navbar__logo-icon">⬡</span>
            <span className="navbar__logo-text">A-Commerce</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="navbar__links hide-mobile">
            <Link to="/" className={`navbar__link ${location.pathname === '/' ? 'navbar__link--active' : ''}`}>
              Home
            </Link>
            <Link to="/products" className={`navbar__link ${location.pathname === '/products' ? 'navbar__link--active' : ''}`}>
              Shop
            </Link>
            <div
              className="navbar__dropdown"
              onClick={(e) => { e.stopPropagation(); setCategoryOpen(!categoryOpen); }}
            >
              <button className="navbar__link navbar__link--dropdown" id="nav-categories">
                Categories <ChevronDown size={14} className={`navbar__chevron ${categoryOpen ? 'navbar__chevron--open' : ''}`} />
              </button>
              {categoryOpen && (
                <div className="navbar__dropdown-menu glass-strong animate-slide-in-down" id="category-dropdown">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/products?category=${cat.slug}`}
                      className="navbar__dropdown-item"
                    >
                      <img src={cat.image} alt={cat.name} className="navbar__dropdown-img" />
                      <span>{cat.name}</span>
                      <span className="navbar__dropdown-count">{cat.productCount}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="navbar__actions">
            <button
              className="navbar__action-btn"
              onClick={onSearchOpen}
              aria-label="Search"
              id="nav-search-btn"
            >
              <Search size={20} />
            </button>

            <div
              className="navbar__dropdown"
              onClick={(e) => { e.stopPropagation(); setProfileOpen(!profileOpen); }}
            >
              <button className="navbar__action-btn" aria-label="Account" id="nav-profile-btn">
                {isAuthenticated && user?.avatar ? (
                  <img src={user.avatar} alt={user.name} className="navbar__avatar" />
                ) : (
                  <User size={20} />
                )}
              </button>
              {profileOpen && (
                <div className="navbar__dropdown-menu navbar__dropdown-menu--right glass-strong animate-slide-in-down" id="profile-dropdown">
                  {isAuthenticated ? (
                    <>
                      <div className="navbar__dropdown-header">
                        <img src={user?.avatar} alt="" className="navbar__dropdown-header-avatar" />
                        <div>
                          <div className="navbar__dropdown-header-name">{user?.name}</div>
                          <div className="navbar__dropdown-header-email">{user?.email}</div>
                        </div>
                      </div>
                      <div className="navbar__dropdown-divider" />
                      <Link to="/account" className="navbar__dropdown-item">Dashboard</Link>
                      <Link to="/account/orders" className="navbar__dropdown-item">My Orders</Link>
                      <Link to="/account/settings" className="navbar__dropdown-item">Settings</Link>
                      <div className="navbar__dropdown-divider" />
                      <button className="navbar__dropdown-item navbar__dropdown-item--danger" onClick={logout}>
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/login" className="navbar__dropdown-item">Sign In</Link>
                      <Link to="/register" className="navbar__dropdown-item">Create Account</Link>
                    </>
                  )}
                </div>
              )}
            </div>

            <button
              className="navbar__action-btn navbar__cart-btn"
              onClick={onCartOpen}
              aria-label="Cart"
              id="nav-cart-btn"
            >
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="navbar__cart-badge animate-bounce-in" key={itemCount}>
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              className="navbar__action-btn hide-desktop"
              onClick={() => setMobileOpen(true)}
              aria-label="Menu"
              id="nav-hamburger"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="mobile-overlay animate-fade-in" id="mobile-nav-overlay">
          <div className="mobile-overlay__panel glass-strong">
            <div className="mobile-overlay__header">
              <span className="navbar__logo">
                <span className="navbar__logo-icon">⬡</span>
                <span className="navbar__logo-text">A-Commerce</span>
              </span>
              <button className="navbar__action-btn" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X size={22} />
              </button>
            </div>
            <div className="mobile-overlay__links">
              <Link to="/" className="mobile-overlay__link">Home</Link>
              <Link to="/products" className="mobile-overlay__link">Shop All</Link>
              <div className="mobile-overlay__divider" />
              <p className="mobile-overlay__section-label">Categories</p>
              {categories.map((cat) => (
                <Link key={cat.id} to={`/products?category=${cat.slug}`} className="mobile-overlay__link mobile-overlay__link--sub">
                  {cat.name}
                </Link>
              ))}
              <div className="mobile-overlay__divider" />
              {isAuthenticated ? (
                <>
                  <Link to="/account" className="mobile-overlay__link">Dashboard</Link>
                  <Link to="/account/orders" className="mobile-overlay__link">My Orders</Link>
                  <button className="mobile-overlay__link mobile-overlay__link--danger" onClick={() => { logout(); setMobileOpen(false); }}>
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="mobile-overlay__link">Sign In</Link>
                  <Link to="/register" className="mobile-overlay__link">Create Account</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Spacer to account for fixed navbar */}
      <div style={{ height: 'var(--navbar-height)' }} />
    </>
  );
}
