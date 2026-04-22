import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star, Shield, Truck, RotateCcw, ChevronLeft, ShoppingCart, Check } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import Button from '../components/ui/Button';
import ProductCard from '../components/ui/ProductCard';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [isAdded, setIsAdded] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const foundProduct = products.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
      
      // Find related products
      const related = products
        .filter(p => p.category === foundProduct.category && p.id !== foundProduct.id)
        .slice(0, 4);
      setRelatedProducts(related);
    } else {
      navigate('/products');
    }
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    }
  };

  if (!product) return <div className="loading-state">Loading...</div>;

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/products" className="back-link">
            <ChevronLeft size={16} /> Back to Products
          </Link>
          <span className="separator">/</span>
          <span className="current">{product.name}</span>
        </nav>

        {/* Main Product Area */}
        <div className="product-main">
          {/* Image Gallery */}
          <div className="product-gallery">
            <div className="main-image-wrapper">
              <img src={product.image} alt={product.name} className="main-image" />
            </div>
          </div>

          {/* Product Info */}
          <div className="product-details">
            <div className="product-tag">{product.category}</div>
            <h1 className="detail-title">{product.name}</h1>
            
            <div className="detail-rating">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={18} 
                    fill={i < Math.floor(product.rating) ? "#fbbf24" : "transparent"} 
                    className={i < Math.floor(product.rating) ? "star-filled" : "star-empty"}
                  />
                ))}
              </div>
              <span className="rating-value">{product.rating}</span>
              <span className="review-count">({product.reviews} reviews)</span>
            </div>

            <div className="detail-price-box">
              <span className="detail-price">₹{product.price.toFixed(2)}</span>
            </div>

            <p className="detail-description">{product.description}</p>

            <div className="action-box">
              <Button 
                variant="primary" 
                size="lg" 
                className={`add-to-cart-btn ${isAdded ? 'added' : ''}`}
                onClick={handleAddToCart}
              >
                {isAdded ? (
                  <><Check size={20} /> Added to Cart</>
                ) : (
                  <><ShoppingCart size={20} /> Add to Cart</>
                )}
              </Button>
            </div>

            <div className="product-features">
              <div className="feature">
                <Truck size={24} className="feature-icon" />
                <div className="feature-text">
                  <h4>Free Shipping</h4>
                  <p>On orders over ₹4000</p>
                </div>
              </div>
              <div className="feature">
                <RotateCcw size={24} className="feature-icon" />
                <div className="feature-text">
                  <h4>Free Returns</h4>
                  <p>30-day return policy</p>
                </div>
              </div>
              <div className="feature">
                <Shield size={24} className="feature-icon" />
                <div className="feature-text">
                  <h4>Secure Warranty</h4>
                  <p>1 year included</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="related-section">
            <h2 className="section-title">You might also like</h2>
            <div className="products-grid">
              {relatedProducts.map(rp => (
                <ProductCard key={rp.id} product={rp} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
