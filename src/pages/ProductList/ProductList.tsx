import { useState, useMemo } from 'react';
import { Star, ChevronDown } from 'lucide-react';
import ProductCard from '../../components/common/ProductCard';
import { products } from '../../data/products';
import { categories } from '../../data/categories';
import './ProductList.css';

type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating';

export default function ProductList() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [sortOption, setSortOption] = useState<SortOption>('featured');

  const toggleCategory = (categoryName: string) => {
    setSelectedCategories(prev =>
      prev.includes(categoryName)
        ? prev.filter(c => c !== categoryName)
        : [...prev, categoryName]
    );
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }

    if (minRating !== null) {
      result = result.filter(p => p.rating >= minRating);
    }

    switch (sortOption) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [selectedCategories, minRating, sortOption]);

  return (
    <div className="product-list-page container section animate-fade-in">
      <div className="product-list-layout">
        {/* Sidebar */}
        <aside className="product-sidebar">
          <div className="sidebar-section">
            <h3 className="sidebar-title">CATEGORIES</h3>
            <div className="sidebar-options">
              {categories.map(cat => (
                <label key={cat.id} className="custom-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat.name)}
                    onChange={() => toggleCategory(cat.name)}
                  />
                  <span className="checkmark"></span>
                  <span className="label-text">{cat.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="sidebar-section">
            <h3 className="sidebar-title">PRICE RANGE</h3>
            <div className="price-range-display">
              <span>$0</span>
              <span>$1,000+</span>
            </div>
            {/* Range slider placeholder for visuals */}
            <div className="range-slider-track">
              <div className="range-slider-fill"></div>
              <div className="range-slider-thumb left"></div>
              <div className="range-slider-thumb right"></div>
            </div>
          </div>

          <div className="sidebar-section">
            <h3 className="sidebar-title">RATING</h3>
            <div className="sidebar-options">
              {[4, 3, 2, 1].map(rating => (
                <label key={rating} className="custom-radio">
                  <input
                    type="radio"
                    name="rating"
                    checked={minRating === rating}
                    onChange={() => setMinRating(rating)}
                  />
                  <span className="radio-mark"></span>
                  <div className="rating-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < rating ? 'star filled' : 'star'}
                        fill={i < rating ? 'currentColor' : 'none'}
                      />
                    ))}
                    <span className="rating-text">& Up</span>
                  </div>
                </label>
              ))}
              {minRating !== null && (
                <button
                  className="clear-rating-btn"
                  onClick={() => setMinRating(null)}
                >
                  Clear Rating Filter
                </button>
              )}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="product-main">
          <header className="product-header">
            <p className="product-count">Showing {filteredProducts.length} results</p>
            <div className="product-sort">
              <span className="sort-label">Sort by:</span>
              <div className="sort-select-wrapper">
                <select
                  value={sortOption}
                  onChange={e => setSortOption(e.target.value as SortOption)}
                  className="sort-select"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
                <ChevronDown size={16} className="sort-icon" />
              </div>
            </div>
          </header>

          <div className="product-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="no-results">
              <h3>No products found</h3>
              <p>Try adjusting your filters to find what you're looking for.</p>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setSelectedCategories([]);
                  setMinRating(null);
                }}
              >
                Clear All Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
