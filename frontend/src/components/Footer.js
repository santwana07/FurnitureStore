import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-top">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span>🪑</span>
            <span className="footer-logo-text">Furniture</span>
          </Link>
          <p>Crafting premium furniture for beautiful homes. Quality, comfort, and style in every piece.</p>
          <div className="footer-socials">
            <a href="#" className="social-btn">📘</a>
            <a href="#" className="social-btn">📸</a>
            <a href="#" className="social-btn">🐦</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <Link to="/products">All Products</Link>
          <Link to="/products?category=1">Living Room</Link>
          <Link to="/products?category=2">Bedroom</Link>
          <Link to="/products?category=3">Dining Room</Link>
          <Link to="/products?category=4">Office</Link>
          <Link to="/custom-design">Custom Design</Link>
        </div>

        <div className="footer-col">
          <h4>Account</h4>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/my-designs">My Designs</Link>
          <Link to="/profile">Profile</Link>
        </div>

        <div className="footer-col">
          <h4>Contact Us</h4>
          <p>📍 Itahari, Sunsari, Nepal</p>
          <p>📞 +977-999-000-111</p>
          <p>✉️ info@furnishco.com</p>
          <p>🕐 Mon–Sat: 9AM – 6PM</p>
        </div>
      </div>
    </div>

    <div className="footer-bottom">
  <div className="container footer-bottom-inner" style={{ textAlign: 'center', justifyContent: 'center' }}>
    <p>© 2025 Furniture. All rights reserved.</p>
  </div>
</div>
  </footer>
);

export default Footer;
