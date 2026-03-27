import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const statusColors = { pending: 'pending', reviewed: 'processing', approved: 'confirmed', in_progress: 'shipped', completed: 'delivered', rejected: 'cancelled' };

const MyDesigns = () => {
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/designs/my').then(r => { setDesigns(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading"><div className="spinner"></div></div>;

  return (
    <div>
      <div className="page-header"><h1>My Design Requests</h1></div>
      <div className="container" style={{ padding: '32px 20px 60px' }}>
        <div style={{ marginBottom: 20 }}>
          <Link to="/custom-design" className="btn btn-primary">+ New Design Request</Link>
        </div>
        {designs.length === 0 ? (
          <div className="empty-state" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ fontSize: 64 }}>🎨</p>
            <h2>No design requests yet</h2>
            <Link to="/custom-design" className="btn btn-primary" style={{ marginTop: 16 }}>Request Custom Design</Link>
          </div>
        ) : (
          designs.map(d => (
            <div key={d.id} className="card" style={{ marginBottom: 16 }}>
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div>
                    <h3 style={{ marginBottom: 4 }}>{d.title}</h3>
                    <p style={{ color: 'var(--text-light)', fontSize: 13 }}>Submitted: {new Date(d.created_at).toLocaleDateString()}</p>
                  </div>
                  <span className={`badge badge-${statusColors[d.status]}`}>{d.status.replace(/_/g, ' ').toUpperCase()}</span>
                </div>
                <p style={{ color: 'var(--text-medium)', fontSize: 14, marginBottom: 12 }}>{d.description}</p>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 13, color: 'var(--text-light)' }}>
                  {d.material_preference && <span>Material: {d.material_preference}</span>}
                  {d.color_preference && <span>Color: {d.color_preference}</span>}
                  {d.dimensions && <span>Size: {d.dimensions}</span>}
                  {d.budget && <span>Budget: ${d.budget}</span>}
                </div>
                {d.admin_notes && (
                  <div style={{ background: '#EBF5FB', borderRadius: 8, padding: '12px 16px', marginTop: 16, fontSize: 14 }}>
                    <strong>Admin Response:</strong> {d.admin_notes}
                    {d.estimated_price && <span style={{ color: 'var(--primary)', fontWeight: 700, marginLeft: 8 }}>Est. Price: ${d.estimated_price}</span>}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyDesigns;
