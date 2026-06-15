import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';
import './CategoryRow.css';

export default function CategoryRow() {
  return (
    <section className="category-row section" id="categories-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Shop by Category</h2>
          <Link to="/products" className="section-link">
            View All →
          </Link>
        </div>
        <div className="category-row__scroll">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.slug}`}
              className="category-row__item"
            >
              <div className="category-row__img-wrap">
                <img src={cat.image} alt={cat.name} className="category-row__img" />
              </div>
              <span className="category-row__name">{cat.name}</span>
              <span className="category-row__count">{cat.productCount} items</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
