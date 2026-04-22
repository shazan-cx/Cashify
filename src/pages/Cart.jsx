import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Shield } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Button from '../components/ui/Button';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page container">
        <div className="empty-cart">
          <ShoppingBag size={64} className="empty-icon" />
          <h2>Your cart is empty</h2>
          <p className="text-muted">Looks like you haven't added anything yet.</p>
          <Link to="/products">
            <Button variant="primary" size="lg" className="mt-4">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page container">
      <h1 className="page-title">Shopping Cart</h1>
      
      <div className="cart-layout">
        <div className="cart-items-section">
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <Link to={`/product/${item.id}`} className="item-image-wrapper">
                  <img src={item.image} alt={item.name} className="item-image" />
                </Link>
                
                <div className="item-details">
                  <div className="item-header">
                    <Link to={`/product/${item.id}`} className="item-title">
                      <h3>{item.name}</h3>
                    </Link>
                    <button 
                      className="remove-btn desktop-only"
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove item"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  
                  <div className="item-category text-muted">{item.category}</div>
                  
                  <div className="item-footer">
                    <div className="quantity-controls">
                      <button 
                        className="qty-btn"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button 
                        className="qty-btn"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    
                    <div className="item-price">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                  
                  <button 
                    className="remove-btn remove-mobile mobile-only"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 size={16} /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="cart-summary-section">
          <div className="summary-card">
            <h2 className="summary-title">Order Summary</h2>
            
            <div className="summary-row">
              <span className="text-muted">Subtotal</span>
              <span className="font-medium">₹{cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span className="text-muted">Shipping</span>
              <span className="font-medium">Free</span>
            </div>
            <div className="summary-row">
              <span className="text-muted">Tax</span>
              <span className="font-medium">₹{(cartTotal * 0.18).toFixed(2)}</span>
            </div>
            
            <div className="summary-divider"></div>
            
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>₹{(cartTotal * 1.18).toFixed(2)}</span>
            </div>
            
            <Button 
              variant="primary" 
              size="full" 
              className="checkout-btn"
              onClick={handleCheckout}
            >
              Proceed to Checkout <ArrowRight size={20} />
            </Button>
            
            <div className="secure-checkout">
              <Shield size={16} className="text-muted" />
              <span className="text-muted text-sm">Secure Checkout Guaranteed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
