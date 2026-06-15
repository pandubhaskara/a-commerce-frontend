import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Star, Truck, ShieldCheck, Minus, Plus, ShoppingBag } from 'lucide-react';
import { products } from '../../data/products';
import ProductGrid from '../../components/home/ProductGrid';
import { useCart } from '../../context/CartContext';
import './ProductDetail.css';

// Using Zenith Wireless Headphones as fallback if param doesn't match
const FALLBACK_PRODUCT_ID = '4';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { addItem } = useCart();
  
  const product = products.find(p => p.id === id) || products.find(p => p.id === FALLBACK_PRODUCT_ID);
  
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [selectedColor, setSelectedColor] = useState('Midnight Black');

  // Hardcoded colors for the mockup, ideally would come from product data
  const colors = [
    { name: 'Midnight Black', hex: '#1e1e1e' },
    { name: 'Lunar White', hex: '#f0f0f0' },
    { name: 'Nebula Purple', hex: '#7c3aed' }
  ];

  const [prevId, setPrevId] = useState(id);
  if (id !== prevId) {
    setPrevId(id);
    setActiveImageIndex(0);
    setQuantity(1);
    setActiveTab('description');
  }

  // Scroll to top when product changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return <div className="container section"><h2>Product not found</h2></div>;
  }

  const handleQuantityChange = (delta: number) => {
    setQuantity(prev => Math.max(1, Math.min(product.stock, prev + delta)));
  };

  const handleAddToCart = () => {
    addItem(product, 'One Size', quantity);
  };

  // Get related products (just first 3 from the same category or overall)
  const relatedProducts = products
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, 3);
  
  // If not enough related in category, just take some from elsewhere
  const displayRelated = relatedProducts.length >= 3 
    ? relatedProducts 
    : products.filter(p => p.id !== product.id).slice(0, 3);

  return (
    <div className="product-detail-page">
      <div className="container">
        <div className="product-detail-container">
          {/* Left: Gallery */}
          <div className="product-gallery">
            <div className="main-image-container">
              <img 
                src={product.images[activeImageIndex]} 
                alt={product.name} 
                className="main-image"
              />
            </div>
            {product.images.length > 1 && (
              <div className="thumbnail-list">
                {product.images.map((img, index) => (
                  <button 
                    key={index}
                    className={`thumbnail-btn ${index === activeImageIndex ? 'active' : ''}`}
                    onClick={() => setActiveImageIndex(index)}
                  >
                    <img src={img} alt={`${product.name} thumbnail ${index + 1}`} className="thumbnail-image" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Info */}
          <div className="product-info">
            <div className="product-meta-top">
              {product.newArrival && <span className="badge badge-accent">New Arrival</span>}
              <div className="rating-container">
                <Star size={14} className="star filled" fill="currentColor" />
                <span className="rating-score">{product.rating}</span>
                <span className="rating-count">({product.reviewCount} Reviews)</span>
              </div>
            </div>

            <h1 className="product-title">{product.name}</h1>
            
            <div className="price-container">
              <span className="product-price">${product.price.toFixed(2)}</span>
              {product.originalPrice && <span className="badge badge-warning">Limited Time Offer</span>}
            </div>

            <p className="product-description">{product.description}</p>

            <div className="options-section">
              <div className="option-group">
                <div className="option-label">
                  Color: <span className="option-value">{selectedColor}</span>
                </div>
                <div className="color-options">
                  {colors.map(color => (
                    <button
                      key={color.name}
                      className={`color-btn ${selectedColor === color.name ? 'active' : ''}`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                      onClick={() => setSelectedColor(color.name)}
                    />
                  ))}
                </div>
              </div>

              <div className="option-group">
                <div className="quantity-selector">
                  <button className="qty-btn" onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>
                    <Minus size={18} />
                  </button>
                  <span className="qty-value">{quantity}</span>
                  <button className="qty-btn" onClick={() => handleQuantityChange(1)} disabled={quantity >= product.stock}>
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </div>

            <div className="action-buttons">
              <button className="btn-add-to-cart" onClick={handleAddToCart} disabled={product.stock === 0}>
                <ShoppingBag size={20} />
                {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
              </button>
              <button className="btn-buy-now" disabled={product.stock === 0}>
                Buy Now
              </button>
            </div>

            <div className="features-list">
              <div className="feature-item">
                <Truck size={20} />
                <span>Free Worldwide Shipping</span>
              </div>
              <div className="feature-item">
                <ShieldCheck size={20} />
                <span>2 Year Warranty</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="product-tabs-section">
          <div className="tabs-nav">
            <button 
              className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
            <button 
              className={`tab-btn ${activeTab === 'specifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('specifications')}
            >
              Specifications
            </button>
            <button 
              className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews ({product.reviewCount})
            </button>
          </div>
          
          <div className="tab-content">
            {activeTab === 'description' && (
              <div className="animate-fade-in">
                <p>The {product.name} redefines personal audio with custom-tuned 40mm graphene drivers that deliver an expansive soundstage, tight bass, and pristine highs. Our proprietary Adaptive ANC technology continuously monitors your environment, nullifying background noise before it reaches your ears.</p>
                <br />
                <p>Designed for extended listening sessions, the memory foam ear cushions are wrapped in breathable, protein leather, ensuring comfort that lasts throughout the impressive 40-hour battery life.</p>
              </div>
            )}
            {activeTab === 'specifications' && (
              <div className="animate-fade-in">
                <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <li>Drivers: 40mm custom graphene</li>
                  <li>Frequency Response: 10Hz - 40kHz</li>
                  <li>Battery Life: Up to 40 hours with ANC on</li>
                  <li>Charging: USB-C fast charge (15 min = 5 hours play)</li>
                  <li>Connectivity: Bluetooth 5.2, 3.5mm wired</li>
                  <li>Weight: 260g</li>
                </ul>
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className="animate-fade-in">
                <p>User reviews are incredibly positive, highlighting the exceptional sound quality and class-leading noise cancellation. Many users compare the {product.name} favorably against competitors twice their price.</p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="related-products-section">
          <ProductGrid 
            products={displayRelated} 
            title="Related Products"
          />
        </div>
      </div>
    </div>
  );
}
