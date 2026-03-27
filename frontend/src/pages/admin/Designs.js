import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import AdminLayout from './AdminLayout';

const AdminDesigns = () => {
  const [designs, setDesigns] = useState([]);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ status: '', admin_notes: '', estimated_price: '' });

  const fetchDesigns = () => axios.get('/api/designs').then(r => setDesigns(r.data)).catch(() => {});
  useEffect(() => { fetchDesigns(); }, []);

  const handleSelect = d => { setSelected(d); setForm({ status: d.status, admin_notes: d.admin_notes || '', estimated_price: d.estimated_price || '' }); };

  const handleUpdate = async () => {
    try {
      await axios.put(`/api/designs/${selected.id}`, form);
      toast.success('Design request updated!');
      fetchDesigns(); setSelected(null);
    } catch { toast.error('Failed to update'); }
  };

  const statusBadge = { pending: 'pending', reviewed: 'processing', approved: 'confirmed', in_progress: 'shipped', completed: 'delivered', rejected: 'cancelled' };

  return (
    <AdminLayout title="Custom Design Requests">
      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 360px' : '1fr', gap: 24 }}>
        <div className="admin-table-wrapper">
          <div className="admin-table-header"><h3>Design Requests ({designs.length})</h3></div>
          <div className="table-container">
            <table>
              <thead><tr><th>ID</th><th>Customer</th><th>Title</th><th>Budget</th><th>Status</th><th>Date</th><th></th></tr></thead>
              <tbody>
                {designs.map(d => (
                  <tr key={d.id} style={{ cursor: 'pointer', background: selected?.id === d.id ? '#FFF8F4' : '' }}>
                    <td>#{d.id}</td>
                    <td>{d.customer_name}</td>
                    <td>{d.title}</td>
                    <td>{d.budget ? `$${d.budget}` : '-'}</td>
                    <td><span className={`badge badge-${statusBadge[d.status]}`}>{d.status.replace(/_/g, ' ')}</span></td>
                    <td>{new Date(d.created_at).toLocaleDateString()}</td>
                    <td><button className="btn btn-secondary btn-sm" onClick={() => handleSelect(d)}>Review</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {selected && (
          <div className="card">
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
              Review Request <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18 }} onClick={() => setSelected(null)}>✕</button>
            </div>
            <div className="card-body">
              <h4>{selected.title}</h4>
              <p style={{ color: 'var(--text-medium)', fontSize: 14, margin: '8px 0 16px' }}>{selected.description}</p>
              {selected.material_preference && <p style={{ fontSize: 13, marginBottom: 6 }}><strong>Material:</strong> {selected.material_preference}</p>}
              {selected.color_preference && <p style={{ fontSize: 13, marginBottom: 6 }}><strong>Color:</strong> {selected.color_preference}</p>}
              {selected.dimensions && <p style={{ fontSize: 13, marginBottom: 6 }}><strong>Dimensions:</strong> {selected.dimensions}</p>}
              {selected.budget && <p style={{ fontSize: 13, marginBottom: 16 }}><strong>Budget:</strong> ${selected.budget}</p>}
              {selected.reference_image && <img src={`http://localhost:5000${selected.reference_image}`} alt="Reference" style={{ width: '100%', borderRadius: 8, marginBottom: 16 }} />}

              <div className="form-group">
                <label>Update Status</label>
                <select className="form-control" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                  {['pending', 'reviewed', 'approved', 'in_progress', 'completed', 'rejected'].map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Estimated Price ($)</label>
                <input className="form-control" type="number" value={form.estimated_price} onChange={e => setForm(f => ({ ...f, estimated_price: e.target.value }))} />
              </div>
              <div className="form-group">
                <label>Admin Notes</label>
                <textarea className="form-control" rows={3} value={form.admin_notes} onChange={e => setForm(f => ({ ...f, admin_notes: e.target.value }))} placeholder="Notes for the customer..." />
              </div>
              <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleUpdate}>Update Request</button>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminDesigns;
