import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Button from '../components/ui/Button';
import './AboutContact.css';

const AboutContact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="about-contact-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container about-hero-container">
          <div className="about-hero-content">
            <h1>Elevating Your Digital Lifestyle</h1>
            <p>
              At Cashify, we believe that technology should be accessible, beautiful, and powerful. 
              Since 2026, we've been curating the world's most premium electronic devices to bring 
              you an unmatched shopping experience.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section container">
        <h2 className="section-title text-center mb-12">Our Core Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <h3>Quality First</h3>
            <p className="text-muted">We only partner with the most reputable brands to ensure every product meets our strict quality standards.</p>
          </div>
          <div className="value-card">
            <h3>Customer Obsession</h3>
            <p className="text-muted">Your satisfaction is our primary metric for success. Our support team is available 24/7 to assist you.</p>
          </div>
          <div className="value-card">
            <h3>Sustainable Future</h3>
            <p className="text-muted">We are committed to reducing our carbon footprint through sustainable packaging and ethical sourcing.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container contact-container">
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p className="text-muted mb-8">Have a question about an order, a product, or just want to say hi? We'd love to hear from you.</p>
            
            <div className="contact-methods">
              <div className="contact-method">
                <div className="method-icon"><MapPin size={24} /></div>
                <div>
                  <h4>Visit Us</h4>
                  <p className="text-muted">123 Tech Avenue, New York, NY 10001</p>
                </div>
              </div>
              <div className="contact-method">
                <div className="method-icon"><Phone size={24} /></div>
                <div>
                  <h4>Call Us</h4>
                  <p className="text-muted">+1 (555) 123-4567<br/>Mon-Fri, 9am-6pm EST</p>
                </div>
              </div>
              <div className="contact-method">
                <div className="method-icon"><Mail size={24} /></div>
                <div>
                  <h4>Email Us</h4>
                  <p className="text-muted">support@cashify.com<br/>We reply within 24 hours</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <h3 className="mb-6">Send us a Message</h3>
            {isSent ? (
              <div className="success-message">
                <p>Thanks for reaching out! We'll get back to you shortly.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="5" required value={formData.message} onChange={handleChange}></textarea>
                </div>
                <Button variant="primary" type="submit" className="mt-2">
                  Send Message <Send size={16} />
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutContact;
