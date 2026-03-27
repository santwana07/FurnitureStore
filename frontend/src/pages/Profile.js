import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import './Profile.css';

const Profile = () => {
  const { user, login } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', phone: '', address: '' });
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('info');

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.put('/api/auth/profile', form);
      toast.success('Profile updated successfully!');
      login({ ...user, name: form.name }, localStorage.getItem('token'));
    } catch {
      toast.error('Failed to update profile');
    }
    setLoading(false);
  };

  const initials = user?.name?.[0]?.toUpperCase() || '?';
  const isAdmin = user?.role === 'admin';

  return (
    <div className="profile-page">
      <div className="profile-bg" />

      <div className="profile-wrapper">

        {/* ══ LEFT PANEL ══ */}
        <div className="profile-left">

          {/* Avatar Card */}
          <div className="avatar-card">
            <div className="avatar-banner">
              <div className="banner-pattern" />
            </div>
            <div className="avatar-ring-wrapper">
              <div className="avatar-ring-outer">
                <div className="avatar-circle">{initials}</div>
              </div>
              <div className="avatar-status-dot" />
            </div>
            <h2 className="avatar-name">{user?.name}</h2>
            <p className="avatar-email">{user?.email}</p>
            <div className="avatar-divider" />
            <div className={`avatar-role ${isAdmin ? 'admin' : 'customer'}`}>
              {isAdmin ? '⭐ Administrator' : '✦ Customer'}
            </div>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            <div className="stat-box">
              <span className="stat-num">2026</span>
              <span className="stat-lbl">Member Since</span>
            </div>
            <div className="stat-box">
              <span className="stat-num">—</span>
              <span className="stat-lbl">Orders</span>
            </div>
            <div className="stat-box">
              <span className="stat-num">—</span>
              <span className="stat-lbl">Designs</span>
            </div>
          </div>

          {/* Side Nav */}
          <nav className="side-nav">
            <p className="side-nav-title">Navigate</p>
            {[
              { icon: '📦', label: 'My Orders',      href: '/orders' },
              { icon: '🎨', label: 'My Designs',     href: '/my-designs' },
              { icon: '🛋️', label: 'Browse Products', href: '/products' },
              { icon: '✏️', label: 'Custom Design',  href: '/custom-design' },
            ].map(link => (
              <a key={link.href} href={link.href} className="side-nav-link">
                <span className="nav-icon">{link.icon}</span>
                <span>{link.label}</span>
                <span className="nav-arrow">›</span>
              </a>
            ))}
          </nav>
        </div>

        {/* ══ RIGHT PANEL ══ */}
        <div className="profile-right">

          <div className="form-card">
            <div className="form-card-header">
              <div className="form-card-title">
                <span className="form-card-icon">👤</span>
                <div>
                  <h3>Edit Profile</h3>
                  <p>Keep your information up to date</p>
                </div>
              </div>

              <div className="tab-pills">
                <button
                  className={`tab-pill ${activeTab === 'info' ? 'active' : ''}`}
                  onClick={() => setActiveTab('info')}
                >
                  Personal
                </button>
                <button
                  className={`tab-pill ${activeTab === 'address' ? 'active' : ''}`}
                  onClick={() => setActiveTab('address')}
                >
                  Contact
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="pf-form">

              {activeTab === 'info' && (
                <div className="pf-fields">
                  <div className="pf-field">
                    <label>Full Name</label>
                    <div className="pf-input-box">
                      <span>✦</span>
                      <input
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                  <div className="pf-field">
                    <label>Email Address <em>(read only)</em></label>
                    <div className="pf-input-box locked">
                      <span>@</span>
                      <input value={user?.email} disabled />
                      <span className="lock-icon">🔒</span>
                    </div>
                  </div>

                  <div className="pf-field">
                    <label>Account Role</label>
                    <div className={`role-pill ${isAdmin ? 'admin' : 'customer'}`}>
                      {isAdmin ? '⭐ Administrator — Full Access' : '✦ Customer — Standard Access'}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'address' && (
                <div className="pf-fields">
                  <div className="pf-field">
                    <label>Phone Number</label>
                    <div className="pf-input-box">
                      <span>📞</span>
                      <input
                        value={form.phone}
                        onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                        placeholder="+977-98XXXXXXXX"
                      />
                    </div>
                  </div>

                  <div className="pf-field">
                    <label>Delivery Address</label>
                    <div className="pf-input-box pf-textarea-box">
                      <span className="ta-icon">📍</span>
                      <textarea
                        rows={4}
                        value={form.address}
                        onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                        placeholder="Street, City, Province, Nepal..."
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="pf-footer">
                <span className="pf-hint">Changes are saved to your account immediately</span>
                <button type="submit" className="pf-save-btn" disabled={loading}>
                  {loading
                    ? <><span className="pf-spinner" /> Saving...</>
                    : <><span className="save-check">✓</span> Save Changes</>
                  }
                </button>
              </div>

            </form>
          </div>

          {/* Status Strip */}
          <div className="profile-strip">
            <div className="strip-item">
              <span className="strip-dot green" />
              Account Active
            </div>
            <div className="strip-item">
              <span className="strip-dot gold" />
              Verified Email
            </div>
            <div className="strip-item">
              <span className="strip-dot blue" />
              Nepal Region
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
