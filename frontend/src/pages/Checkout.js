import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './Checkout.css';

const Checkout = () => {
  const { cart, fetchCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    shipping_address: user?.address || '',
    payment_method: 'cash_on_delivery',
    notes: '',
    card_name: '',
    card_number: '',
    card_expiry: '',
    card_cvv: ''
  });

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const res = await axios.post('/api/orders', {
        shipping_address: form.shipping_address,
        payment_method: form.payment_method,
        notes: form.notes
      });
      await fetchCart();
      toast.success('Order placed successfully!');
      navigate(`/orders/${res.data.orderId}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    }
    setLoading(false);
  };

  const shipping = parseFloat(cart.total) > 500 ? 0 : 25;
  const total = (parseFloat(cart.total) + shipping).toFixed(2);

  return (
    <div>
      <div className="page-header"><h1>Checkout</h1></div>
      <div className="container checkout-page">
        <div className="checkout-main">
          {/* Steps indicator */}
          <div className="steps">
            {['Shipping', 'Payment', 'Review'].map((s, i) => (
              <div key={s} className={`step ${step > i + 1 ? 'done' : ''} ${step === i + 1 ? 'active' : ''}`}>
                <div className="step-num">{step > i + 1 ? '✓' : i + 1}</div>
                <span>{s}</span>
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="checkout-section">
              <h3>Shipping Address</h3>
              <div className="form-group">
                <label>Full Delivery Address</label>
                <textarea className="form-control" name="shipping_address" rows={4} value={form.shipping_address} onChange={handleChange} placeholder="House No, Street, City, Country" required />
              </div>
              <div className="form-group">
                <label>Order Notes (Optional)</label>
                <textarea className="form-control" name="notes" rows={2} value={form.notes} onChange={handleChange} placeholder="Any special delivery instructions..." />
              </div>
              <button className="btn btn-primary btn-lg" onClick={() => setStep(2)} disabled={!form.shipping_address}>
                Continue to Payment →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="checkout-section">
              <h3>Payment Method</h3>
              <div className="payment-options">
                {[
                  { value: 'cash_on_delivery', label: '💵 Cash on Delivery', desc: 'Pay when you receive' },
                  { value: 'credit_card', label: '💳 Credit Card', desc: 'Visa, Mastercard, etc.' },
                  { value: 'debit_card', label: '🏦 Debit Card', desc: 'Direct bank payment' },
                  { value: 'paypal', label: '🅿️ PayPal', desc: 'Secure online payment' }
                ].map(opt => (
                  <label key={opt.value} className={`payment-option ${form.payment_method === opt.value ? 'selected' : ''}`}>
                    <input type="radio" name="payment_method" value={opt.value} checked={form.payment_method === opt.value} onChange={handleChange} />
                    <div>
                      <strong>{opt.label}</strong>
                      <p>{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
              {['credit_card', 'debit_card'].includes(form.payment_method) && (
                <div className="card-form">
                  <div className="form-group">
                    <label>Name on Card</label>
                    <input className="form-control" name="card_name" value={form.card_name} onChange={handleChange} placeholder="John Doe" />
                  </div>
                  <div className="form-group">
                    <label>Card Number</label>
                    <input className="form-control" name="card_number" value={form.card_number} onChange={handleChange} placeholder="1234 5678 9012 3456" maxLength={19} />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Expiry Date</label>
                      <input className="form-control" name="card_expiry" value={form.card_expiry} onChange={handleChange} placeholder="MM/YY" maxLength={5} />
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input className="form-control" name="card_cvv" value={form.card_cvv} onChange={handleChange} placeholder="123" maxLength={4} type="password" />
                    </div>
                  </div>
                </div>
              )}
              <div className="step-buttons">
                <button className="btn btn-secondary" onClick={() => setStep(1)}>← Back</button>
                <button className="btn btn-primary btn-lg" onClick={() => setStep(3)}>Review Order →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="checkout-section">
              <h3>Review Your Order</h3>
              {cart.items.map(item => (
                <div key={item.id} className="review-item">
                  <span>{item.name} x{item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="review-address">
                <strong>Delivery to:</strong> {form.shipping_address}
              </div>
              <div className="review-payment">
                <strong>Payment:</strong> {form.payment_method.replace(/_/g, ' ').toUpperCase()}
              </div>
              <div className="step-buttons">
                <button className="btn btn-secondary" onClick={() => setStep(2)}>← Back</button>
                <button className="btn btn-success btn-lg" onClick={handlePlaceOrder} disabled={loading}>
                  {loading ? 'Placing Order...' : '✅ Place Order'}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="checkout-summary">
          <h3>Order Total</h3>
          <div className="summary-row"><span>Subtotal</span><span>${cart.total}</span></div>
          <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping}`}</span></div>
          <div className="summary-row total"><span>Total</span><span>${total}</span></div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
