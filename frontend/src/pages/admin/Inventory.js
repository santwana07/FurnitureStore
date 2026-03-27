import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AdminLayout from './AdminLayout';

const AdminInventory = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/admin/inventory').then(r => { setProducts(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const lowStock = products.filter(p => p.stock < 5);
  const outOfStock = products.filter(p => p.stock === 0);

  return (
    <AdminLayout title="Inventory Report">
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="stat-card"><span className="stat-icon">📦</span><div className="stat-value">{products.length}</div><div className="stat-label">Total Products</div></div>
        <div className="stat-card" style={{ borderLeftColor: 'var(--warning)' }}><span className="stat-icon">⚠️</span><div className="stat-value" style={{ color: 'var(--warning)' }}>{lowStock.length}</div><div className="stat-label">Low Stock (&lt;5)</div></div>
        <div className="stat-card" style={{ borderLeftColor: 'var(--danger)' }}><span className="stat-icon">❌</span><div className="stat-value" style={{ color: 'var(--danger)' }}>{outOfStock.length}</div><div className="stat-label">Out of Stock</div></div>
      </div>

      {loading ? <div className="loading"><div className="spinner"></div></div> : (
        <div className="admin-table-wrapper">
          <div className="admin-table-header"><h3>Stock Levels</h3></div>
          <div className="table-container">
            <table>
              <thead><tr><th>ID</th><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th></tr></thead>
              <tbody>
                {products.map(p => {
                  const stockStatus = p.stock === 0 ? { label: 'Out of Stock', color: 'var(--danger)' }
                    : p.stock < 5 ? { label: 'Low Stock', color: 'var(--warning)' }
                    : { label: 'In Stock', color: 'var(--success)' };
                  return (
                    <tr key={p.id}>
                      <td>#{p.id}</td>
                      <td><strong>{p.name}</strong></td>
                      <td>{p.category_name || '-'}</td>
                      <td>${parseFloat(p.price).toFixed(2)}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 80, height: 8, background: '#eee', borderRadius: 4, overflow: 'hidden' }}>
                            <div style={{ width: `${Math.min(100, (p.stock / 30) * 100)}%`, height: '100%', background: stockStatus.color, transition: 'width 0.3s' }} />
                          </div>
                          <strong style={{ color: stockStatus.color }}>{p.stock}</strong>
                        </div>
                      </td>
                      <td><span style={{ color: stockStatus.color, fontWeight: 600, fontSize: 13 }}>{stockStatus.label}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminInventory;
