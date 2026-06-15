import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Globe, MessageCircle } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="site-footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span className="footer__logo-icon">⬡</span>
              <span className="footer__logo-text">A-Commerce</span>
            </Link>
            <p className="footer__description">
              Premium products, curated with care. Experience shopping that feels as good as it looks.
            </p>
            <div className="footer__socials">
              <a href="#" className="footer__social-link" aria-label="Instagram"><Globe size={18} /></a>
              <a href="#" className="footer__social-link" aria-label="Twitter"><MessageCircle size={18} /></a>
              <a href="#" className="footer__social-link" aria-label="GitHub"><Globe size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h4 className="footer__heading">Quick Links</h4>
            <ul className="footer__list">
              <li><Link to="/products" className="footer__link">Shop All</Link></li>
              <li><Link to="/products?filter=new" className="footer__link">New Arrivals</Link></li>
              <li><Link to="/products?tag=bestseller" className="footer__link">Best Sellers</Link></li>
              <li><Link to="/products?tag=sale" className="footer__link">Sale</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="footer__col">
            <h4 className="footer__heading">Customer Service</h4>
            <ul className="footer__list">
              <li><Link to="/account/orders" className="footer__link">Order Tracking</Link></li>
              <li><a href="#" className="footer__link">Shipping & Returns</a></li>
              <li><a href="#" className="footer__link">FAQ</a></li>
              <li><a href="#" className="footer__link">Size Guide</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__heading">Contact Us</h4>
            <ul className="footer__list footer__contact-list">
              <li className="footer__contact-item">
                <Mail size={14} />
                <span>support@a-commerce.com</span>
              </li>
              <li className="footer__contact-item">
                <Phone size={14} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="footer__contact-item">
                <MapPin size={14} />
                <span>San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="footer__newsletter glass">
          <div className="footer__newsletter-text">
            <h4 className="footer__heading">Stay in the loop</h4>
            <p className="footer__newsletter-desc">Get early access to new drops, exclusive offers, and style inspiration.</p>
          </div>
          <form className="footer__newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              className="input-field footer__newsletter-input"
              placeholder="Enter your email"
              id="newsletter-email"
            />
            <button type="submit" className="btn btn-primary btn-sm" id="newsletter-submit">Subscribe</button>
          </form>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copyright">© 2026 A-Commerce. All rights reserved.</p>
          <div className="footer__bottom-links">
            <a href="#" className="footer__link">Privacy Policy</a>
            <a href="#" className="footer__link">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
