/*import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/orders/${id}`).then(r => { setOrder(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading"><div className="spinner"></div></div>;
  if (!order) return <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}><h2>Order not found</h2><Link to="/orders" className="btn btn-primary" style={{ marginTop: 16 }}>Back to Orders</Link></div>;

  return (
    <div>
      <div className="page-header"><h1>Order #{order.id}</h1></div>
      <div className="container" style={{ padding: '32px 20px 60px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, alignItems: 'start' }}>
          <div>
            <div className="card" style={{ marginBottom: 24 }}>
              <div className="card-header">Order Items</div>
              <div className="card-body">
                {order.items?.map(item => {
                  const img = item.image_url ? `http://localhost:5000${item.image_url}` : `https://via.placeholder.com/80x80/D2691E/white?text=Furniture`;
                  return (
                    <div key={item.id} style={{ display: 'flex', gap: 16, alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                      <img src={img} alt={item.name} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8 }} onError={e => { e.target.src = 'https://via.placeholder.com/80x80/D2691E/white?text=Furniture'; }} />
                      <div style={{ flex: 1 }}>
                        <h4 style={{ marginBottom: 4 }}>{item.name}</h4>
                        <p style={{ color: 'var(--text-light)', fontSize: 14 }}>Qty: {item.quantity} × ${parseFloat(item.price).toFixed(2)}</p>
                      </div>
                      <strong style={{ color: 'var(--primary)' }}>${(item.quantity * item.price).toFixed(2)}</strong>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="card">
              <div className="card-header">Shipping Information</div>
              <div className="card-body">
                <p><strong>Address:</strong> {order.shipping_address}</p>
                {order.notes && <p style={{ marginTop: 10 }}><strong>Notes:</strong> {order.notes}</p>}
              </div>
            </div>
          </div>

          <div>
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="card-header">Order Status</div>
              <div className="card-body">
                <p style={{ marginBottom: 8 }}>Status: <span className={`badge badge-${order.status}`}>{order.status.toUpperCase()}</span></p>
                <p>Payment: <span className={`badge badge-${order.payment_status}`}>{order.payment_status.toUpperCase()}</span></p>
                <p style={{ marginTop: 8, color: 'var(--text-light)', fontSize: 13 }}>
                  Placed: {new Date(order.created_at).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="card">
              <div className="card-header">Price Summary</div>
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span>Total Amount</span><strong>${parseFloat(order.total_amount).toFixed(2)}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Payment Method</span><strong style={{ textTransform: 'capitalize' }}>{order.payment_method?.replace(/_/g, ' ')}</strong>
                </div>
              </div>
            </div>

            <Link to="/orders" className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', marginTop: 16 }}>
              ← Back to Orders
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
*/
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/orders/${id}`).then(r => { setOrder(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading"><div className="spinner"></div></div>;
  if (!order) return <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}><h2>Order not found</h2><Link to="/orders" className="btn btn-primary" style={{ marginTop: 16 }}>Back to Orders</Link></div>;

  return (
    <div>
      <div className="page-header"><h1>Order #{order.id}</h1></div>
      <div className="container" style={{ padding: '32px 20px 60px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, alignItems: 'start' }}>
          <div>
            <div className="card" style={{ marginBottom: 24 }}>
              <div className="card-header">Order Items</div>
              <div className="card-body">
                {order.items?.map(item => {
                  const img = item.image_url ? `${item.image_url}` : `https://via.placeholder.com/80x80/D2691E/white?text=Furniture`;
                  return (
                    <div key={item.id} style={{ display: 'flex', gap: 16, alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                      <img src={img} alt={item.name} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8 }} onError={e => { e.target.src = 'https://via.placeholder.com/80x80/D2691E/white?text=Furniture'; }} />
                      <div style={{ flex: 1 }}>
                        <h4 style={{ marginBottom: 4 }}>{item.name}</h4>
                        <p style={{ color: 'var(--text-light)', fontSize: 14 }}>Qty: {item.quantity} × ${parseFloat(item.price).toFixed(2)}</p>
                      </div>
                      <strong style={{ color: 'var(--primary)' }}>${(item.quantity * item.price).toFixed(2)}</strong>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="card">
              <div className="card-header">Shipping Information</div>
              <div className="card-body">
                <p><strong>Address:</strong> {order.shipping_address}</p>
                {order.notes && <p style={{ marginTop: 10 }}><strong>Notes:</strong> {order.notes}</p>}
              </div>
            </div>
          </div>

          <div>
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="card-header">Order Status</div>
              <div className="card-body">
                <p style={{ marginBottom: 8 }}>Status: <span className={`badge badge-${order.status}`}>{order.status.toUpperCase()}</span></p>
                <p>Payment: <span className={`badge badge-${order.payment_status}`}>{order.payment_status.toUpperCase()}</span></p>
                <p style={{ marginTop: 8, color: 'var(--text-light)', fontSize: 13 }}>
                  Placed: {new Date(order.created_at).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="card">
              <div className="card-header">Price Summary</div>
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span>Total Amount</span><strong>${parseFloat(order.total_amount).toFixed(2)}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Payment Method</span><strong style={{ textTransform: 'capitalize' }}>{order.payment_method?.replace(/_/g, ' ')}</strong>
                </div>
              </div>
            </div>

            <Link to="/orders" className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', marginTop: 16 }}>
              ← Back to Orders
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;