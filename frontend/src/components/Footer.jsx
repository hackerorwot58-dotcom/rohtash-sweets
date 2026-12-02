import { Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { businessInfo } from '../data/businessInfo';

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand" to="/" style={{ color: 'white' }}>
            <span className="brand-mark" style={{ background: 'transparent', color: 'white' }}>RS</span>
            <span><span className="brand-name" style={{ color: 'white' }}>ROHTASH SWEETS</span><span className="brand-tagline" style={{ color: '#d3c0ad' }}>Taste the tradition</span></span>
          </Link>
          <p style={{ marginTop: 20, color: '#d0c5ba', lineHeight: 1.8, fontSize: 14 }}>Authentic Indian sweets, freshly prepared and beautifully packed for every celebration.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <div className="footer-links">
            <Link to="/about">Our Story</Link><Link to="/products">Shop Sweets</Link><Link to="/categories">Categories</Link><Link to="/contact">Contact Us</Link>
          </div>
        </div>
        <div>
          <h3>Customer Care</h3>
          <div className="footer-links">
            <Link to="/cart">Your Cart</Link><Link to="/login">My Account</Link><Link to="/orders">Order History</Link><Link to="/checkout">Checkout</Link><Link to="/contact">Delivery Information</Link>
          </div>
        </div>
        <div>
          <h3>Need a hand?</h3>
          <div className="footer-links">
            <span>Questions about a sweet, gift, or order?</span>
            <a href={`tel:${businessInfo.phone}`}><Phone size={15} style={{ display: 'inline', marginRight: 8 }} />{businessInfo.phone}</a>
            <a href={`mailto:${businessInfo.email}`}><Mail size={15} style={{ display: 'inline', marginRight: 8 }} />{businessInfo.email}</a>
            <Link to="/contact">Send us a message</Link>
          </div>
        </div>
      </div>
      <div className="container footer-bottom"><span>© {currentYear} Rohtash Sweets. All rights reserved.</span><span>Made for sweet moments</span></div>
    </footer>
  );
}
