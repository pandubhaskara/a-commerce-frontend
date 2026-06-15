import { useNavigate } from 'react-router-dom';
import HeroBanner from '../../components/home/HeroBanner';
import CategoryRow from '../../components/home/CategoryRow';
import ProductGrid from '../../components/home/ProductGrid';
import { products } from '../../data/products';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  
  const trendingProducts = products.filter(p => p.featured).slice(0, 4);
  const newArrivals = products.filter(p => p.newArrival).slice(0, 4);

  return (
    <div className="home">
      <HeroBanner />
      
      <CategoryRow />
      
      <ProductGrid 
        title="Trending Now" 
        actionText="View All" 
        products={trendingProducts}
        onActionClick={() => navigate('/products?tag=trending')}
      />

      <section className="promo-section section">
        <div className="container">
          <div className="promo-banner glass-strong">
            <div className="promo-content">
              <h2 className="promo-title">The Minimalist Collection</h2>
              <p className="promo-desc">Simplicity is the ultimate sophistication. Discover our handpicked essentials.</p>
              <button 
                className="btn btn-primary btn-lg promo-btn"
                onClick={() => navigate('/products?tag=minimalist')}
              >
                Shop Collection
              </button>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=800&h=600&fit=crop" 
              alt="Minimalist collection" 
              className="promo-image"
            />
          </div>
        </div>
      </section>

      <ProductGrid 
        title="New Arrivals" 
        actionText="Shop New" 
        products={newArrivals}
        onActionClick={() => navigate('/products?filter=new')}
      />
      
      {/* Features section */}
      <section className="features-section section">
        <div className="container features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3 className="feature-title">Free Express Shipping</h3>
            <p className="feature-desc">On all orders over $100. Delivered in 2-3 business days.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔄</div>
            <h3 className="feature-title">30-Day Returns</h3>
            <p className="feature-desc">Not quite right? Return it within 30 days for a full refund.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3 className="feature-title">Secure Checkout</h3>
            <p className="feature-desc">Your payment information is processed securely.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
