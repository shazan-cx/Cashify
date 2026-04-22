import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, MessageCircle, ThumbsUp, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section">
          <Link to="/" className="footer-logo">
            Cashify<span>.</span>
          </Link>
          <p className="footer-desc">
            Your premium destination for the latest electronics, gadgets, and accessories. Experience the future today.
          </p>
          <div className="social-links">
            <a href="#" aria-label="Website"><Globe size={20} /></a>
            <a href="#" aria-label="Community"><MessageCircle size={20} /></a>
            <a href="#" aria-label="Follow us"><ThumbsUp size={20} /></a>
          </div>
        </div>
        
        <div className="footer-section">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/products">Shop All</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3 className="footer-heading">Customer Service</h3>
          <ul className="footer-links">
            <li><Link to="/dashboard">My Account</Link></li>
            <li><Link to="/orders">Order Tracking</Link></li>
            <li><Link to="/returns">Returns Policy</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3 className="footer-heading">Contact Us</h3>
          <ul className="footer-contact">
            <li><MapPin size={18} /> 123 Tech Avenue, NY 10001</li>
            <li><Phone size={18} /> +1 (555) 123-4567</li>
            <li><Mail size={18} /> support@cashify.com</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Cashify. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
