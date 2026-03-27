/*
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Orders.css';

const statusColor = { pending: '#F59E0B', processing: '#3B82F6', shipped: '#8B5CF6', delivered: '#10B981', cancelled: '#EF4444' };
const statusBg = { pending: '#FEF3C7', processing: '#DBEAFE', shipped: '#EDE9FE', delivered: '#D1FAE5', cancelled: '#FEE2E2' };

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/orders/my').then(r => { setOrders(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading"><div className="spinner"></div></div>;

  return (
    
    <div className="orders-page">
      <div className="page-header">
        <h1>My Orders</h1>
        <p>Track and manage your furniture orders</p>
      </div>

      <div className="container orders-content">
        {orders.length === 0 ? (
          <div className="orders-empty">
            <div className="empty-icon-wrap">📦</div>
            <h2>No orders yet</h2>
            <p>Looks like you haven't placed any orders. Start exploring our collection!</p>
            <Link to="/products" className="btn-shop-now">Browse Collection</Link>
          </div>
        ) : (
          <div className="orders-list">
            <p className="orders-summary">{orders.length} order{orders.length > 1 ? 's' : ''} found</p>
            {orders.map(order => {
              const imgSrc = order.first_image_url
                ? `${order.first_image_url}`
                : null;

              return (
                <div key={order.id} className="order-card">
                  <div className="order-card-left">
                    <div className="order-img-wrap">
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={`Order #${order.id}`}
                          className="order-img"
                          onError={e => {
                            e.target.style.display = 'none';
                            e.target.parentNode.querySelector('.order-img-fallback').style.display = 'flex';
                          }}
                        />
                      ) : null}
                      <div className="order-img-fallback" style={{ display: imgSrc ? 'none' : 'flex' }}>
                        🛋️
                      </div>
                    </div>

                    <div className="order-info">
                      <h3>Order #{order.id}</h3>
                      <p className="order-date">📅 {new Date(order.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                      <p className="order-items">🛍️ {order.item_count} item{order.item_count > 1 ? 's' : ''}</p>
                    </div>
                  </div>

                  <div className="order-card-right">
                    <span className="order-status-badge" style={{ color: statusColor[order.status] || '#555', background: statusBg[order.status] || '#f5f5f5' }}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                    <p className="order-total">Rs. {parseFloat(order.total_amount).toLocaleString()}</p>
                    <span className={`payment-pill ${order.payment_status}`}>{order.payment_status === 'paid' ? '✓ Paid' : '⏳ Pending'}</span>
                    <Link to={`/orders/${order.id}`} className="order-detail-btn">View Details →</Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
*/
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Orders.css';

const statusColor = { pending: '#F59E0B', processing: '#3B82F6', shipped: '#8B5CF6', delivered: '#10B981', cancelled: '#EF4444' };
const statusBg = { pending: '#FEF3C7', processing: '#DBEAFE', shipped: '#EDE9FE', delivered: '#D1FAE5', cancelled: '#FEE2E2' };

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/orders/my').then(r => { setOrders(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading"><div className="spinner"></div></div>;

  return (
    <div className="orders-page">
      <div className="page-header">
        <div className="container">        {/* ← ADDED this line */}
          <h1>My Orders</h1>
          <p>Track and manage your furniture orders</p>
        </div>                             {/* ← ADDED this line */}
      </div>

      <div className="container orders-content">
        {orders.length === 0 ? (
          <div className="orders-empty">
            <div className="empty-icon-wrap">📦</div>
            <h2>No orders yet</h2>
            <p>Looks like you haven't placed any orders. Start exploring our collection!</p>
            <Link to="/products" className="btn-shop-now">Browse Collection</Link>
          </div>
        ) : (
          <div className="orders-list">
            <p className="orders-summary">{orders.length} order{orders.length > 1 ? 's' : ''} found</p>
            {orders.map(order => {
              const imgSrc = order.first_image_url
                ? `${order.first_image_url}`
                : null;

              return (
                <div key={order.id} className="order-card">
                  <div className="order-card-left">
                    <div className="order-img-wrap">
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={`Order #${order.id}`}
                          className="order-img"
                          onError={e => {
                            e.target.style.display = 'none';
                            e.target.parentNode.querySelector('.order-img-fallback').style.display = 'flex';
                          }}
                        />
                      ) : null}
                      <div className="order-img-fallback" style={{ display: imgSrc ? 'none' : 'flex' }}>
                        🛋️
                      </div>
                    </div>

                    <div className="order-info">
                      <h3>Order #{order.id}</h3>
                      <p className="order-date">📅 {new Date(order.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                      <p className="order-items">🛍️ {order.item_count} item{order.item_count > 1 ? 's' : ''}</p>
                    </div>
                  </div>

                  <div className="order-card-right">
                    <span className="order-status-badge" style={{ color: statusColor[order.status] || '#555', background: statusBg[order.status] || '#f5f5f5' }}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                    <p className="order-total">Rs. {parseFloat(order.total_amount).toLocaleString()}</p>
                    <span className={`payment-pill ${order.payment_status}`}>{order.payment_status === 'paid' ? '✓ Paid' : '⏳ Pending'}</span>
                    <Link to={`/orders/${order.id}`} className="order-detail-btn">View Details →</Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;