import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import AdminLayout from './AdminLayout';

const emptyForm = { name: '', description: '', price: '', stock: '', category_id: '', material: '', dimensions: '', color: '', weight: '', is_active: 1 };

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchProducts = () => axios.get('/api/products').then(r => setProducts(r.data)).catch(() => {});

  useEffect(() => {
    fetchProducts();
    axios.get('/api/products/meta/categories').then(r => setCategories(r.data)).catch(() => {});
  }, []);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (imageFile) fd.append('image', imageFile);
      if (editId) {
        await axios.put(`/api/products/${editId}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Product updated!');
      } else {
        await axios.post('/api/products', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Product created!');
      }
      fetchProducts();
      setShowForm(false); setForm(emptyForm); setEditId(null); setImageFile(null);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving product');
    }
    setLoading(false);
  };

  const handleEdit = p => { setForm({ name: p.name, description: p.description || '', price: p.price, stock: p.stock, category_id: p.category_id || '', material: p.material || '', dimensions: p.dimensions || '', color: p.color || '', weight: p.weight || '', is_active: p.is_active }); setEditId(p.id); setShowForm(true); };

  const handleDelete = async id => {
    if (!window.confirm('Delete this product?')) return;
    await axios.delete(`/api/products/${id}`);
    toast.success('Product deleted'); fetchProducts();
  };

  return (
    <AdminLayout title="Product Management">
      <div className="admin-table-wrapper">
        <div className="admin-table-header">
          <h3>All Products ({products.length})</h3>
          <button className="btn btn-primary" onClick={() => { setShowForm(!showForm); setForm(emptyForm); setEditId(null); }}>
            {showForm ? 'Cancel' : '+ Add Product'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} style={{ padding: 24, background: 'var(--bg-light)', borderBottom: '1px solid var(--border)' }}>
            <h4 style={{ marginBottom: 20, color: 'var(--primary)' }}>{editId ? 'Edit Product' : 'Add New Product'}</h4>
            <div className="form-row">
              <div className="form-group"><label>Product Name *</label><input className="form-control" name="name" value={form.name} onChange={handleChange} required /></div>
              <div className="form-group"><label>Category</label>
                <select className="form-control" name="category_id" value={form.category_id} onChange={handleChange}>
                  <option value="">Select Category</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group"><label>Description</label><textarea className="form-control" name="description" rows={3} value={form.description} onChange={handleChange} /></div>
            <div className="form-row">
              <div className="form-group"><label>Price ($) *</label><input className="form-control" type="number" step="0.01" name="price" value={form.price} onChange={handleChange} required /></div>
              <div className="form-group"><label>Stock *</label><input className="form-control" type="number" name="stock" value={form.stock} onChange={handleChange} required /></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label>Material</label><input className="form-control" name="material" value={form.material} onChange={handleChange} /></div>
              <div className="form-group"><label>Color</label><input className="form-control" name="color" value={form.color} onChange={handleChange} /></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label>Dimensions</label><input className="form-control" name="dimensions" value={form.dimensions} onChange={handleChange} /></div>
              <div className="form-group"><label>Weight (kg)</label><input className="form-control" type="number" step="0.1" name="weight" value={form.weight} onChange={handleChange} /></div>
            </div>
            <div className="form-group"><label>Product Image</label><input type="file" className="form-control" accept="image/*" onChange={e => setImageFile(e.target.files[0])} /></div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : editId ? 'Update Product' : 'Add Product'}</button>
              <button type="button" className="btn btn-secondary" onClick={() => { setShowForm(false); setEditId(null); }}>Cancel</button>
            </div>
          </form>
        )}

        <div className="table-container">
          <table>
            <thead><tr><th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}>
                  <td>#{p.id}</td>
                  <td><strong>{p.name}</strong></td>
                  <td>{p.category_name || '-'}</td>
                  <td>${parseFloat(p.price).toFixed(2)}</td>
                  <td><span style={{ color: p.stock < 5 ? 'var(--danger)' : 'var(--success)', fontWeight: 700 }}>{p.stock}</span></td>
                  <td><span className={`badge badge-${p.is_active ? 'delivered' : 'cancelled'}`}>{p.is_active ? 'Active' : 'Inactive'}</span></td>
                  <td style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(p)}>✏️ Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminProducts;
