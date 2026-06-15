import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './CartDrawer.css';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, itemCount, subtotal, updateQuantity, removeItem } = useCart();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="cart-drawer-overlay animate-fade-in" onClick={onClose} id="cart-drawer-overlay">
      <div className="cart-drawer glass-strong" onClick={(e) => e.stopPropagation()} id="cart-drawer">
        {/* Header */}
        <div className="cart-drawer__header">
          <h2 className="cart-drawer__title">
            <ShoppingBag size={20} />
            Cart ({itemCount})
          </h2>
          <button className="navbar__action-btn" onClick={onClose} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        {items.length === 0 ? (
          <div className="cart-drawer__empty">
            <ShoppingBag size={48} strokeWidth={1} />
            <p className="cart-drawer__empty-title">Your cart is empty</p>
            <p className="cart-drawer__empty-text">Add some products to get started!</p>
            <Link to="/products" className="btn btn-primary btn-sm" onClick={onClose}>
              Browse Products
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-drawer__items">
              {items.map((item) => (
                <div className="cart-drawer__item" key={`${item.product.id}-${item.size}`}>
                  <img src={item.product.images[0]} alt={item.product.name} className="cart-drawer__item-img" />
                  <div className="cart-drawer__item-info">
                    <Link
                      to={`/products/${item.product.id}`}
                      className="cart-drawer__item-name"
                      onClick={onClose}
                    >
                      {item.product.name}
                    </Link>
                    <span className="cart-drawer__item-size">Size: {item.size}</span>
                    <span className="cart-drawer__item-price">${(item.product.price * item.quantity).toFixed(2)}</span>
                    <div className="cart-drawer__item-actions">
                      <div className="cart-drawer__qty">
                        <button
                          className="cart-drawer__qty-btn"
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="cart-drawer__qty-value">{item.quantity}</span>
                        <button
                          className="cart-drawer__qty-btn"
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        className="cart-drawer__remove"
                        onClick={() => removeItem(item.product.id, item.size)}
                        aria-label="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="cart-drawer__footer">
              <div className="cart-drawer__subtotal">
                <span>Subtotal</span>
                <span className="cart-drawer__subtotal-price">${subtotal.toFixed(2)}</span>
              </div>
              <p className="cart-drawer__shipping-note">
                {subtotal >= 100 ? '✓ Free shipping on this order!' : `Add $${(100 - subtotal).toFixed(2)} for free shipping`}
              </p>
              <Link to="/checkout" className="btn btn-primary btn-lg cart-drawer__checkout-btn" onClick={onClose}>
                Checkout — ${subtotal.toFixed(2)}
              </Link>
              <Link to="/cart" className="btn btn-secondary btn-sm cart-drawer__view-cart-btn" onClick={onClose}>
                View Full Cart
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
