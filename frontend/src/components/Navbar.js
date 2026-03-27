import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); setMobileOpen(false); };
  const close = () => setMobileOpen(false);
  const handleSearch = e => {
    e.preventDefault();
    if (search.trim()) { navigate(`/products?search=${search.trim()}`); setSearch(''); }
  };

  if (isAdmin) {
    return (
      <nav className="navbar navbar-admin">
        <div className="nav-container">
          <Link to="/admin" className="nav-logo" onClick={close}>
            <div className="logo-icon">🛋️</div>
            <span className="logo-text">Furniture</span>
            <span className="logo-badge">Admin</span>
          </Link>
          <div className="admin-nav-links">
            <NavLink to="/admin" end className={({isActive}) => isActive ? 'admin-nav-link active' : 'admin-nav-link'}><span className="nav-icon">📊</span> Dashboard</NavLink>
            <NavLink to="/admin/products" className={({isActive}) => isActive ? 'admin-nav-link active' : 'admin-nav-link'}><span className="nav-icon">🪑</span> Products</NavLink>
            <NavLink to="/admin/orders" className={({isActive}) => isActive ? 'admin-nav-link active' : 'admin-nav-link'}><span className="nav-icon">📦</span> Orders</NavLink>
            <NavLink to="/admin/inventory" className={({isActive}) => isActive ? 'admin-nav-link active' : 'admin-nav-link'}><span className="nav-icon">📋</span> Inventory</NavLink>
            <NavLink to="/admin/designs" className={({isActive}) => isActive ? 'admin-nav-link active' : 'admin-nav-link'}><span className="nav-icon">📈</span> Reports</NavLink>
          </div>
          <div className="nav-right">
            <Link to="/" className="btn-view-store">🏠 View Store</Link>
            <button className="btn-logout" onClick={handleLogout}><span>Logout</span> →</button>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">

        {/* Logo */}
        <Link to="/" className="nav-logo" onClick={close}>
          <div className="logo-icon">🛋️</div>
          <span className="logo-text">Furniture</span>
        </Link>

        {/* Center Nav Links */}
        <div className={`nav-links ${mobileOpen ? 'open' : ''}`}>
          <NavLink to="/" end className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} onClick={close}>Home</NavLink>
          <NavLink to="/products" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} onClick={close}>Products</NavLink>
          <NavLink to="/custom-design" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} onClick={close}>Custom Design</NavLink>
          {user ? (
            <NavLink to="/orders" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} onClick={close}>Orders</NavLink>
          ) : (
            <>
              <NavLink to="/about" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} onClick={close}>About</NavLink>
              <NavLink to="/contact" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} onClick={close}>Contact</NavLink>
            </>
          )}
        </div>

        {/* Right Side — Search + Cart + Auth */}
        <div className="nav-right">

          {/* Search Bar */}
          <form className="navbar-search-form" onSubmit={handleSearch}>
            <span className="navbar-search-icon">🔍</span>
            <input
              className="navbar-search-input"
              type="text"
              placeholder="Search..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button type="submit" className="navbar-search-btn">Go</button>
          </form>

          {/* Cart */}
          {user && (
            <Link to="/cart" className="nav-cart" onClick={close}>
              <span className="cart-emoji">🛒</span>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          )}

          {/* Auth */}
          {user ? (
            <div className="profile-menu">
              <button className="profile-btn">
                <div className="profile-avatar">{user.name[0].toUpperCase()}</div>
                <span className="profile-name">{user.name.split(' ')[0]}</span>
                <span className="profile-arrow">▾</span>
              </button>
              <div className="profile-dropdown">
                <div className="dropdown-header">
                  <div className="dh-avatar">{user.name[0].toUpperCase()}</div>
                  <div>
                    <p className="dh-name">{user.name}</p>
                    <p className="dh-email">{user.email}</p>
                  </div>
                </div>
                <div className="dropdown-divider" />
                <Link to="/profile" onClick={close} className="dropdown-item">👤 My Profile</Link>
                <Link to="/orders" onClick={close} className="dropdown-item">📦 My Orders</Link>
                <Link to="/my-designs" onClick={close} className="dropdown-item">🎨 My Designs</Link>
                <div className="dropdown-divider" />
                <button onClick={handleLogout} className="dropdown-item dropdown-logout">🚪 Logout</button>
              </div>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn-login">Login</Link>
              <Link to="/register" className="btn-register">Register</Link>
            </div>
          )}

          <button className={`hamburger ${mobileOpen ? 'open' : ''}`} onClick={() => setMobileOpen(!mobileOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
