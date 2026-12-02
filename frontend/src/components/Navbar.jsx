import { useState } from 'react';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useSelector } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const count = useSelector((state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));
  const links = [
    ['/', 'Home'], ['/about', 'About'], ['/products', 'Shop'], ['/categories', 'Categories'], ['/contact', 'Contact'],
  ];

  return (
    <>
      <div className="announcement">Free delivery on orders above ₹999 • Fresh sweets prepared every day</div>
      <header className="navbar">
        <div className="container nav-inner">
          <Link className="brand" to="/" onClick={() => setOpen(false)}>
            <span className="brand-mark">RS</span>
            <span><span className="brand-name">ROHTASH SWEETS</span><span className="brand-tagline">Taste the tradition</span></span>
          </Link>
          <nav className={`nav-links ${open ? 'open' : ''}`}>
            {links.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>)}
          </nav>
          <div className="nav-actions">
            <Link className="icon-button" to="/products" aria-label="Search"><Search size={18} /></Link>
            <Link className="icon-button" to="/login" aria-label="Account"><User size={18} /></Link>
            <Link className="icon-button" to="/cart" aria-label="Cart" style={{ position: 'relative' }}>
              <ShoppingBag size={18} />{count > 0 && <span className="cart-count">{count}</span>}
            </Link>
            <button type="button" className="icon-button mobile-toggle" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
