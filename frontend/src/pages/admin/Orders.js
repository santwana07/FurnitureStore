import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import AdminLayout from './AdminLayout';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchOrders = () => axios.get('/api/orders').then(r => { setOrders(r.data); setLoading(false); }).catch(() => setLoading(false));
  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`/api/orders/${id}/status`, { status });
      toast.success('Order status updated!');
      fetchOrders();
    } catch { toast.error('Failed to update status'); }
  };

  const filtered = filter ? orders.filter(o => o.status === filter) : orders;

  return (
    <AdminLayout title="Order Management">
      <div className="admin-table-wrapper">
        <div className="admin-table-header">
          <h3>All Orders ({filtered.length})</h3>
          <select className="form-control" style={{ width: 200 }} value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="">All Statuses</option>
            {['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
          </select>
        </div>
        {loading ? <div className="loading"><div className="spinner"></div></div> : (
          <div className="table-container">
            <table>
              <thead><tr><th>ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th><th>Date</th><th>Update Status</th></tr></thead>
              <tbody>
                {filtered.map(o => (
                  <tr key={o.id}>
                    <td>#{o.id}</td>
                    <td><strong>{o.customer_name}</strong><br /><small style={{ color: 'var(--text-light)' }}>{o.customer_email}</small></td>
                    <td>{o.item_count}</td>
                    <td>${parseFloat(o.total_amount).toFixed(2)}</td>
                    <td><span className={`badge badge-${o.payment_status}`}>{o.payment_status}</span></td>
                    <td><span className={`badge badge-${o.status}`}>{o.status}</span></td>
                    <td>{new Date(o.created_at).toLocaleDateString()}</td>
                    <td>
                      <select className="form-control" style={{ fontSize: 12, padding: '4px 8px' }} value={o.status} onChange={e => updateStatus(o.id, e.target.value)}>
                        {['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminOrders;
