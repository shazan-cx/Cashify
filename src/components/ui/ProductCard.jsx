import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import Button from './Button';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
      </Link>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <Link to={`/product/${product.id}`} className="product-title">
          <h3>{product.name}</h3>
        </Link>
        <div className="product-rating">
          <Star size={16} fill="currentColor" className="star-icon" />
          <span>{product.rating}</span>
          <span className="text-muted">({product.reviews})</span>
        </div>
        <div className="product-footer">
          <span className="product-price">₹{product.price.toFixed(2)}</span>
          <Button 
            variant="primary" 
            size="sm" 
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
