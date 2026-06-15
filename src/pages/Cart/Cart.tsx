import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './Cart.css';

export default function Cart() {
  const { 
    items, 
    itemCount, 
    subtotal, 
    shipping, 
    tax, 
    total, 
    discountAmount,
    discountCode,
    updateQuantity, 
    removeItem, 
    applyDiscount 
  } = useCart();
  
  const [discountInput, setDiscountInput] = useState('');
  const navigate = useNavigate();

  const handleApplyDiscount = (e: React.FormEvent) => {
    e.preventDefault();
    if (discountInput.trim()) {
      applyDiscount(discountInput.trim());
      setDiscountInput('');
    }
  };

  if (items.length === 0) {
    return (
      <div className="cart-page section container">
        <div className="empty-cart">
          <ShoppingBag size={64} className="empty-icon" />
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <Link to="/products" className="btn btn-primary">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page section container">
      <div className="cart-header">
        <h1 className="cart-title">Your Cart</h1>
        <p className="cart-subtitle">{itemCount} items in your bag.</p>
      </div>

      <div className="cart-container">
        {/* Left: Cart Items */}
        <div className="cart-items-section">
          <div className="cart-items">
            {items.map((item) => (
              <div key={`${item.product.id}-${item.size}`} className="cart-item">
                <Link to={`/products/${item.product.id}`} className="item-image-link">
                  <img src={item.product.images[0]} alt={item.product.name} className="item-image" />
                </Link>
                
                <div className="item-details">
                  <div className="item-header">
                    <Link to={`/products/${item.product.id}`} className="item-name">
                      {item.product.name}
                    </Link>
                    <span className="item-price">$ {item.product.price.toFixed(2)}</span>
                  </div>
                  
                  {/* Mock variant for mockup accuracy */}
                  <div className="item-variant">
                    {item.size !== 'One Size' ? `Size: ${item.size}` : 'Variant: Midnight Black'}
                  </div>

                  <div className="item-actions">
                    <div className="qty-selector">
                      <button 
                        className="qty-btn" 
                        onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button 
                        className="qty-btn" 
                        onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                        disabled={item.quantity >= item.product.stock}
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <button 
                      className="btn-remove" 
                      onClick={() => removeItem(item.product.id, item.size)}
                    >
                      <Trash2 size={16} />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Link to="/products" className="continue-shopping">
            <ArrowLeft size={16} />
            Continue Shopping
          </Link>
        </div>

        {/* Right: Order Summary */}
        <div className="order-summary-section">
          <div className="order-summary">
            <h2 className="summary-title">Order Summary</h2>
            
            <div className="summary-list">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>$ {subtotal.toFixed(2)}</span>
              </div>
              
              {discountAmount > 0 && (
                <div className="summary-row">
                  <span>Discount ({discountCode})</span>
                  <span className="color-accent">-$ {discountAmount.toFixed(2)}</span>
                </div>
              )}
              
              <div className="summary-row">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'color-accent' : ''}>
                  {shipping === 0 ? 'Free' : `$ ${shipping.toFixed(2)}`}
                </span>
              </div>
              
              <div className="summary-row">
                <span>Estimated Tax</span>
                <span>$ {tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="summary-row total">
              <span>Total</span>
              <span className="total-price">$ {total.toFixed(2)}</span>
            </div>

            <form className="discount-form" onSubmit={handleApplyDiscount}>
              <input 
                type="text" 
                placeholder="Discount Code" 
                className="discount-input"
                value={discountInput}
                onChange={(e) => setDiscountInput(e.target.value)}
              />
              <button type="submit" className="btn-apply">
                Apply
              </button>
            </form>

            <button 
              className="btn-checkout" 
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
