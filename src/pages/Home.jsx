import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Shield, Zap, RefreshCcw } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ui/ProductCard';
import Button from '../components/ui/Button';
import './Home.css';

const Home = () => {
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Experience the <span>Future</span> of Technology
            </h1>
            <p className="hero-subtitle">
              Discover our curated collection of premium electronics, from high-performance laptops to immersive audio gear. Elevate your digital life today.
            </p>
            <div className="hero-actions">
              <Link to="/products">
                <Button variant="primary" size="lg">
                  Shop Now <ChevronRight size={20} />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="secondary" size="lg">
                  Learn More
                </Button>
              </Link>
            </div>
            
            <div className="hero-features">
              <div className="feature-item">
                <div className="feature-icon"><Zap size={20} /></div>
                <span>Fast Delivery</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon"><Shield size={20} /></div>
                <span>1 Year Warranty</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon"><RefreshCcw size={20} /></div>
                <span>30-Day Returns</span>
              </div>
            </div>
          </div>
          
          <div className="hero-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="Premium Technology Setup" 
              className="hero-image"
            />
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section id="categories" className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Shop by Category</h2>
            <p className="text-muted">Find exactly what you're looking for</p>
          </div>
          <div className="categories-grid">
            {categories.filter(c => c !== 'All').map((category, index) => (
              <Link to={`/products?category=${category}`} key={index} className="category-card">
                <h3>{category}</h3>
                <span className="category-link">Explore <ChevronRight size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Trending Now</h2>
            <Link to="/products" className="view-all-link">
              View All Products <ChevronRight size={16} />
            </Link>
          </div>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section id="about" className="cta-section">
        <div className="container cta-container">
          <div className="cta-content">
            <h2>Join the Cashify Plus Club</h2>
            <p>Subscribe to our newsletter and get 15% off your first order, plus early access to sales and exclusive content.</p>
            <form className="cta-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email address" required />
              <Button type="submit" variant="primary">Subscribe</Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
