import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import AdminLayout from './AdminLayout';
import './Admin.css';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/admin/stats').then(r => { setStats(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <AdminLayout title="Dashboard"><div className="loading"><div className="spinner"></div></div></AdminLayout>;
  if (!stats) return <AdminLayout title="Dashboard"><p>Failed to load stats</p></AdminLayout>;

  return (
    <AdminLayout title="Dashboard">
      {/* Stat Cards */}
      <div className="stats-grid">
        {[
          { label: 'Total Revenue', value: `$${parseFloat(stats.totalSales || 0).toLocaleString()}`, icon: '💰', color: '#27ae60' },
          { label: 'Total Orders', value: stats.totalOrders, icon: '📦', color: '#3498db' },
          { label: 'Products', value: stats.totalProducts, icon: '🪑', color: '#9b59b6' },
          { label: 'Customers', value: stats.totalCustomers, icon: '👥', color: '#e67e22' },
          { label: 'Pending Orders', value: stats.pendingOrders, icon: '⏳', color: '#f39c12' },
          { label: 'Low Stock Items', value: stats.lowStock, icon: '⚠️', color: '#e74c3c' },
        ].map(s => (
          <div key={s.label} className="stat-card" style={{ borderLeftColor: s.color }}>
            <span className="stat-icon">{s.icon}</span>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 28 }}>
        <div className="card">
          <div className="card-header">Monthly Sales Trend</div>
          <div className="card-body">
            {stats.monthlySales?.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={stats.monthlySales}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip formatter={v => [`$${parseFloat(v).toFixed(2)}`, 'Sales']} />
                  <Line type="monotone" dataKey="sales" stroke="#8B4513" strokeWidth={2} dot={{ fill: '#8B4513' }} />
                </LineChart>
              </ResponsiveContainer>
            ) : <p style={{ color: 'var(--text-light)', textAlign: 'center', padding: 40 }}>No sales data yet</p>}
          </div>
        </div>

        <div className="card">
          <div className="card-header">Top Products</div>
          <div className="card-body">
            {stats.topProducts?.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={stats.topProducts}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="sold" fill="#D2691E" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : <p style={{ color: 'var(--text-light)', textAlign: 'center', padding: 40 }}>No sales data yet</p>}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="admin-table-wrapper">
        <div className="admin-table-header"><h3>Recent Orders</h3></div>
        <div className="table-container">
          <table>
            <thead><tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {stats.recentOrders?.map(o => (
                <tr key={o.id}>
                  <td>#{o.id}</td>
                  <td>{o.customer_name}</td>
                  <td>${parseFloat(o.total_amount).toFixed(2)}</td>
                  <td><span className={`badge badge-${o.status}`}>{o.status}</span></td>
                  <td>{new Date(o.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
