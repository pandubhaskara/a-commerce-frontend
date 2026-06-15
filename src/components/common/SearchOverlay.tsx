import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, TrendingUp, Clock } from 'lucide-react';
import { products } from '../../data/products';
import './SearchOverlay.css';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const RECENT_SEARCHES = ['Sneakers', 'Wireless headphones', 'Leather bag'];
const TRENDING = ['Air Max Velocity', 'Summer Collection', 'Premium Watches'];

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleClose = useCallback(() => {
    setQuery('');
    onClose();
  }, [onClose]);

  const filteredProducts = query.length >= 2
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      ).slice(0, 5)
    : [];

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKey);
      return () => window.removeEventListener('keydown', handleKey);
    }
  }, [isOpen, handleClose]);

  // Open on Ctrl+K
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query.trim())}`);
      handleClose();
    }
  };

  const handleSuggestionClick = (text: string) => {
    navigate(`/products?search=${encodeURIComponent(text)}`);
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div className="search-overlay animate-fade-in" onClick={handleClose} id="search-overlay">
      <div className="search-overlay__content" onClick={(e) => e.stopPropagation()}>
        <form className="search-overlay__form" onSubmit={handleSubmit}>
          <Search size={22} className="search-overlay__icon" />
          <input
            ref={inputRef}
            type="text"
            className="search-overlay__input"
            placeholder="Search products, categories, brands..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            id="search-input"
          />
          <div className="search-overlay__shortcuts">
            <kbd className="search-overlay__kbd">ESC</kbd>
          </div>
          <button type="button" className="search-overlay__close" onClick={handleClose} aria-label="Close search">
            <X size={20} />
          </button>
        </form>

        <div className="search-overlay__body">
          {filteredProducts.length > 0 ? (
            <div className="search-overlay__section">
              <h3 className="search-overlay__section-title">Products</h3>
              {filteredProducts.map((product) => (
                <button
                  key={product.id}
                  className="search-overlay__result"
                  onClick={() => { navigate(`/products/${product.id}`); handleClose(); }}
                >
                  <img src={product.images[0]} alt="" className="search-overlay__result-img" />
                  <div className="search-overlay__result-info">
                    <span className="search-overlay__result-name">{product.name}</span>
                    <span className="search-overlay__result-category">{product.category}</span>
                  </div>
                  <span className="search-overlay__result-price">${product.price.toFixed(2)}</span>
                </button>
              ))}
              {query.length >= 2 && (
                <button className="search-overlay__view-all" onClick={handleSubmit}>
                  View all results for "{query}"
                </button>
              )}
            </div>
          ) : query.length >= 2 ? (
            <div className="search-overlay__empty">
              <p>No products found for "{query}"</p>
            </div>
          ) : (
            <>
              <div className="search-overlay__section">
                <h3 className="search-overlay__section-title">
                  <TrendingUp size={14} /> Trending
                </h3>
                {TRENDING.map((item) => (
                  <button
                    key={item}
                    className="search-overlay__suggestion"
                    onClick={() => handleSuggestionClick(item)}
                  >
                    <TrendingUp size={14} />
                    <span>{item}</span>
                  </button>
                ))}
              </div>
              <div className="search-overlay__section">
                <h3 className="search-overlay__section-title">
                  <Clock size={14} /> Recent
                </h3>
                {RECENT_SEARCHES.map((item) => (
                  <button
                    key={item}
                    className="search-overlay__suggestion"
                    onClick={() => handleSuggestionClick(item)}
                  >
                    <Clock size={14} />
                    <span>{item}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
