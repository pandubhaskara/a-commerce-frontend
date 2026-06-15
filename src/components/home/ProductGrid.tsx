import type { Product } from '../../types';
import ProductCard from '../common/ProductCard';
import './ProductGrid.css';

interface ProductGridProps {
  products: Product[];
  title?: string;
  actionText?: string;
  onActionClick?: () => void;
}

export default function ProductGrid({ products, title, actionText, onActionClick }: ProductGridProps) {
  return (
    <section className="product-grid-section section">
      <div className="container">
        {(title || actionText) && (
          <div className="section-header">
            {title && <h2 className="section-title">{title}</h2>}
            {actionText && (
              <button className="section-link" onClick={onActionClick}>
                {actionText} →
              </button>
            )}
          </div>
        )}
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
