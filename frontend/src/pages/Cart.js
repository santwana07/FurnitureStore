import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import './Cart.css';

const Cart = () => {
  const { cart, updateItem, removeItem, clearCart } = useCart();
  const navigate = useNavigate();

  if (cart.items.length === 0) {
    return (
      <div className="container empty-cart">
        <div className="empty-state">
          <p style={{ fontSize: 64 }}>🛒</p>
          <h2>Your cart is empty</h2>
          <p>Discover our amazing furniture collection</p>
          <Link to="/products" className="btn btn-primary btn-lg" style={{ marginTop: 16 }}>Browse Products</Link>
        </div>
      </div>
    );
  }

  const handleRemove = async (id) => {
    await removeItem(id);
    toast.success('Item removed from cart');
  };

  return (
    <div>
      <div className="page-header"><h1>Shopping Cart</h1></div>
      <div className="container cart-page">
        <div className="cart-items">
          <div className="cart-header-row">
            <h2>Cart Items ({cart.items.length})</h2>
            <button className="btn btn-danger btn-sm" onClick={async () => { await clearCart(); toast.success('Cart cleared'); }}>
              Clear All
            </button>
          </div>

          {cart.items.map(item => {
            const img = item.image_url ? `http://localhost:5000${item.image_url}` : `https://via.placeholder.com/100x100/D2691E/white?text=Furniture`;
            return (
              <div key={item.id} className="cart-item">
                <img src={img} alt={item.name} onError={e => { e.target.src = 'https://via.placeholder.com/100x100/D2691E/white?text=Furniture'; }} />
                <div className="item-info">
                  <h3>{item.name}</h3>
                  <p className="item-price">${parseFloat(item.price).toFixed(2)} each</p>
                </div>
                <div className="item-qty">
                  <button onClick={() => updateItem(item.id, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateItem(item.id, Math.min(item.stock, item.quantity + 1))}>+</button>
                </div>
                <div className="item-total">${(item.price * item.quantity).toFixed(2)}</div>
                <button className="remove-btn" onClick={() => handleRemove(item.id)}>✕</button>
              </div>
            );
          })}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row"><span>Subtotal</span><span>${cart.total}</span></div>
          <div className="summary-row"><span>Shipping</span><span>{parseFloat(cart.total) > 500 ? 'Free' : '$25.00'}</span></div>
          <div className="summary-row total"><span>Total</span><span>${parseFloat(cart.total) > 500 ? cart.total : (parseFloat(cart.total) + 25).toFixed(2)}</span></div>
          <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 20 }} onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </button>
          <Link to="/products" className="btn btn-secondary" style={{ width: '100%', marginTop: 10, justifyContent: 'center' }}>
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
