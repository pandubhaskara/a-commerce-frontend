import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import type { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Default to the first available size if none selected, or just the first size
    const defaultSize = product.sizes[0] || 'One Size';
    addItem(product, defaultSize, 1);
  };

  return (
    <Link to={`/products/${product.id}`} className="product-card glass">
      <div className="product-card__image-container">
        {product.stock === 0 && (
          <div className="product-card__overlay">
            <span className="product-card__overlay-text">Out of Stock</span>
          </div>
        )}
        {product.newArrival && (
          <span className="product-card__badge badge badge-success">New</span>
        )}
        <img
          src={product.images[0]}
          alt={product.name}
          className="product-card__img"
          loading="lazy"
        />
        {/* Hover image if available */}
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} alternate`}
            className="product-card__img product-card__img--hover"
            loading="lazy"
          />
        )}
        <button
          className="product-card__quick-add btn-icon"
          onClick={handleQuickAdd}
          disabled={product.stock === 0}
          aria-label="Add to cart"
        >
          <ShoppingCart size={18} />
        </button>
      </div>

      <div className="product-card__info">
        <div className="product-card__header">
          <span className="product-card__category">{product.category}</span>
          <div className="product-card__rating">
            <span className="star filled">★</span>
            <span className="product-card__rating-value">{product.rating}</span>
          </div>
        </div>
        <h3 className="product-card__title">{product.name}</h3>
        <div className="product-card__price-row">
          <span className="product-card__price">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="product-card__original-price">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
