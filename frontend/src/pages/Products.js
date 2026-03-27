import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    minPrice: '', maxPrice: '',
    sort: 'newest',
  });

  /*useEffect(() => {
    axios.get('/api/products/meta/categories').then(r => setCategories(r.data)).catch(() => {});
  }, []);*/
  useEffect(() => {
    axios.get('/api/products/meta/categories').then(r => {
      const unique = r.data.filter((cat, index, self) =>
        index === self.findIndex(c => c.name === cat.name)
      );
      setCategories(unique);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filters.search) params.set('search', filters.search);
    if (filters.category) params.set('category', filters.category);
    if (filters.minPrice) params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
    if (filters.sort) params.set('sort', filters.sort);

    axios.get(`/api/products?${params}`).then(r => {
      setProducts(r.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [filters]);

  const updateFilter = (key, val) => setFilters(f => ({ ...f, [key]: val }));
  const clearFilters = () => setFilters({ search: '', category: '', minPrice: '', maxPrice: '', sort: 'newest' });

  return (
    <div className="products-page">
      <div className="page-header">
        <div className="container">
          <h1>Our Collection</h1>
          <p>Discover handcrafted furniture for every room</p>
        </div>
      </div>

      <div className="container products-layout">

        {/* ── SIDEBAR FILTERS ── */}
        <aside className="filters-sidebar">
          <div className="filters-header">
            <h3>🔍 Filters</h3>
            <button onClick={clearFilters} className="clear-btn">Clear All</button>
          </div>

          {/* Search */}
          <div className="filter-section">
            <label>Search</label>
            <div className="search-input-wrap">
              <span className="search-icon">🔍</span>
              <input
                type="text" placeholder="Search furniture..."
                value={filters.search}
                onChange={e => updateFilter('search', e.target.value)}
                className="filter-input"
              />
            </div>
          </div>

          {/* Category */}
          <div className="filter-section">
            <label>Category</label>
            <div className="cat-filter-list">
              <button
                className={`cat-filter-btn ${!filters.category ? 'active' : ''}`}
                onClick={() => updateFilter('category', '')}
              >All Categories</button>
              {categories.map(c => (
                <button
                  key={c.id}
                  className={`cat-filter-btn ${filters.category == c.id ? 'active' : ''}`}
                  onClick={() => updateFilter('category', c.id)}
                >{c.name}</button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="filter-section">
            <label>Price Range</label>
            <div className="price-inputs">
              <input type="number" placeholder="Min $" value={filters.minPrice}
                onChange={e => updateFilter('minPrice', e.target.value)} className="filter-input price-input" />
              <span className="price-dash">–</span>
              <input type="number" placeholder="Max $" value={filters.maxPrice}
                onChange={e => updateFilter('maxPrice', e.target.value)} className="filter-input price-input" />
            </div>
          </div>

          {/* Sort */}
          <div className="filter-section">
            <label>Sort By</label>
            <select value={filters.sort} onChange={e => updateFilter('sort', e.target.value)} className="filter-select">
              <option value="newest">Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="name_asc">Name A–Z</option>
            </select>
          </div>
        </aside>

        {/* ── PRODUCTS AREA ── */}
        <div className="products-area">
          <div className="products-topbar">
            <p className="products-count">
              {loading ? 'Loading...' : `${products.length} products found`}
            </p>
          </div>

          {loading ? (
            <div className="loading"><div className="spinner" /><span>Loading products...</span></div>
          ) : products.length > 0 ? (
            <div className="products-grid">
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">🪑</div>
              <h3>No Products Found</h3>
              <p>Try adjusting your filters or search terms.</p>
              <button onClick={clearFilters} className="btn btn-primary btn-sm" style={{marginTop: '16px'}}>Clear Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
