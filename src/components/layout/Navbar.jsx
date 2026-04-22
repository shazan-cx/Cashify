import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        {/* Logo */}
        <a href="#home" onClick={(e) => { e.preventDefault(); navigate('/'); setTimeout(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, 100); }} className="navbar-logo">
          Cashify<span>.</span>
        </a>

        {/* Desktop Search */}
        <form className="navbar-search desktop-only" onSubmit={handleSearch}>
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" aria-label="Search">
            <Search size={20} />
          </button>
        </form>

        {/* Desktop Nav Actions */}
        <nav className="navbar-actions desktop-only">
          <a href="#categories" onClick={(e) => { e.preventDefault(); navigate('/'); setTimeout(() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className="nav-link">Shop</a>
          <a href="#about" onClick={(e) => { e.preventDefault(); navigate('/'); setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className="nav-link">About</a>
          <div className="nav-divider"></div>
          <Link to="/auth" className="nav-icon-link" aria-label="Account">
            <User size={24} />
          </Link>
          <Link to="/cart" className="nav-icon-link nav-cart" aria-label="Cart">
            <ShoppingCart size={24} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="mobile-menu-btn mobile-only"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <form className="navbar-search" onSubmit={handleSearch}>
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit">
              <Search size={20} />
            </button>
          </form>
          <nav className="mobile-nav-links">
            <a href="#categories" onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigate('/'); setTimeout(() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' }), 100); }}>Shop All</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigate('/'); setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 100); }}>About Us</a>
            <Link to="/auth" onClick={() => setIsMobileMenuOpen(false)}>Account</Link>
            <Link to="/cart" onClick={() => setIsMobileMenuOpen(false)} className="mobile-cart-link">
              Cart ({cartCount} items)
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
