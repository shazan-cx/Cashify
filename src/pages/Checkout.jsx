import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { api } from '../api/client';
import { CreditCard, CheckCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import './Checkout.css';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    country: 'United States',
    cardNumber: '',
    expiry: '',
    cvc: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const orderPayload = {
        items: cartItems.map(item => ({ productId: item.id, quantity: item.quantity })),
        shippingAddress: {
          street: formData.address,
          city: formData.city,
          zipCode: formData.zipCode,
          country: formData.country
        },
        paymentMethod: 'credit_card'
      };

      await api.orders.create(orderPayload);
      
      clearCart();
      setIsSuccess(true);
    } catch (error) {
      alert("Checkout failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0 && !isSuccess) {
    return (
      <div className="container" style={{ padding: '6rem 1rem', textAlign: 'center' }}>
        <h2>Your cart is empty</h2>
        <p className="text-muted" style={{ margin: '1rem 0 2rem' }}>Add some items before checking out.</p>
        <Link to="/products"><Button variant="primary">Shop Now</Button></Link>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="checkout-success container">
        <CheckCircle size={64} className="success-icon" />
        <h1 className="page-title">Payment Successful!</h1>
        <p className="text-muted">Thank you for your order. Your items have been requested from our database.</p>
        <div className="mt-8">
          <Link to="/">
            <Button variant="primary">
              Return to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page container">
      <h1 className="page-title">Checkout</h1>
      
      <div className="checkout-layout">
        <div className="checkout-form-section">
          <form id="checkout-form" onSubmit={handleSubmit}>
            {/* Contact Info */}
            <div className="checkout-block">
              <h2 className="block-title">Contact Information</h2>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name</label>
                  <input type="text" id="firstName" name="firstName" required value={formData.firstName} onChange={handleInputChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Last Name</label>
                  <input type="text" id="lastName" name="lastName" required value={formData.lastName} onChange={handleInputChange} />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" required value={formData.email} onChange={handleInputChange} />
              </div>
            </div>

            {/* Shipping Info */}
            <div className="checkout-block">
              <h2 className="block-title">Shipping Address</h2>
              <div className="form-group">
                <label htmlFor="address">Street Address</label>
                <input type="text" id="address" name="address" required value={formData.address} onChange={handleInputChange} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="city">City</label>
                  <input type="text" id="city" name="city" required value={formData.city} onChange={handleInputChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="zipCode">ZIP Code</label>
                  <input type="text" id="zipCode" name="zipCode" required value={formData.zipCode} onChange={handleInputChange} />
                </div>
              </div>
            </div>

            {/* Mock Payment */}
            <div className="checkout-block">
              <h2 className="block-title">Payment Method (Mock)</h2>
              <div className="payment-card-ui">
                <CreditCard size={24} className="text-muted mb-4" />
                <div className="form-group">
                  <label htmlFor="cardNumber">Card Number</label>
                  <input type="text" id="cardNumber" name="cardNumber" placeholder="0000 0000 0000 0000" required value={formData.cardNumber} onChange={handleInputChange} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                     <label htmlFor="expiry">Expiry Date</label>
                    <input type="text" id="expiry" name="expiry" placeholder="MM/YY" required value={formData.expiry} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cvc">CVC</label>
                    <input type="text" id="cvc" name="cvc" placeholder="123" required value={formData.cvc} onChange={handleInputChange} />
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>

        <div className="checkout-summary-section">
          <div className="summary-card">
            <h2 className="summary-title">Order Summary</h2>
            <div className="checkout-items">
              {cartItems.map(item => (
                <div key={item.id} className="checkout-item">
                  <img src={item.image || item.image_url} alt={item.name} className="checkout-item-img" />
                  <div className="checkout-item-info">
                    <div className="checkout-item-name">{item.name}</div>
                    <div className="text-muted text-sm">Qty: {item.quantity}</div>
                  </div>
                  <div className="checkout-item-price">₹{Number(item.price * item.quantity).toFixed(2)}</div>
                </div>
              ))}
            </div>
            
            <div className="summary-divider"></div>
            
            <div className="summary-row">
              <span className="text-muted">Subtotal</span>
              <span>₹{Number(cartTotal).toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span className="text-muted">Tax</span>
              <span>₹{Number(cartTotal * 0.18).toFixed(2)}</span>
            </div>
            
            <div className="summary-divider"></div>
            
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>₹{Number(cartTotal * 1.18).toFixed(2)}</span>
            </div>
            
            <Button 
              type="submit" 
              form="checkout-form" 
              variant="primary" 
              size="full" 
              className="pay-btn"
              disabled={loading}
            >
              {loading ? "Processing..." : `Pay ₹${Number(cartTotal * 1.18).toFixed(2)}`}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
