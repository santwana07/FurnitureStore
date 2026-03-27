import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import './Home.css';

const staticProducts = [
  { name: 'Modern Sofa', cat: 'Living Room', price: '$799.99', tag: 'New', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80' },
  { name: 'Lounge Chair', cat: 'Living Room', price: '$299.99', tag: 'Bestseller', img: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80' },
  { name: 'Dining Table', cat: 'Dining Room', price: '$1099.99', tag: 'Popular', img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&q=80' },
  { name: 'Linen Sofa', cat: 'Living Room', price: '$899.99', tag: 'Limited', img: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&q=80' },
  { name: 'King Bed', cat: 'Bedroom', price: '$899.99', tag: 'New', img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80' },
  { name: 'Bookshelf', cat: 'Office', price: '$199.99', tag: 'Sale', img: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=600&q=80' },
  { name: 'Coffee Table', cat: 'Living Room', price: '$249.99', tag: 'New', img: 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=600&q=80' },
  { name: 'Wardrobe', cat: 'Bedroom', price: '$649.99', tag: 'Popular', img: 'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=600&q=80' },
];

const categoryImages = [
  'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=800&q=80',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
  'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
  'https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?w=800&q=80',
  'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&q=80',
];

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get('/api/products').catch(() => ({ data: [] })),
      axios.get('/api/products/meta/categories').catch(() => ({ data: [] })),
    ]).then(([prodRes, catRes]) => {
      setFeatured(prodRes.data.slice(0, 8));
      setCategories(catRes.data.slice(0, 3));
      setLoading(false);
    });
  }, []);

  return (
    <div className="home">

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg">
          <img src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1600&q=90" alt="hero furniture" />
          <div className="hero-overlay" />
        </div>
        <div className="container hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Our<br />
              <span className="hero-highlight">Furniture</span>
            </h1>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-hero">Shop Collection</Link>
              <Link to="/custom-design" className="btn btn-hero-outline">Custom Design</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── COLLECTIONS ── */}
      <section className="section-collections">
        <div className="container">
          <div className="collections-header">
            <p className="collections-eyebrow">COLLECTIONS</p>
            <h2 className="collections-title">Curated for Every Room</h2>
          </div>
          <div className="collections-grid">
            {categories.length > 0 ? categories.map((cat, i) => (
              <Link to={`/products?category=${cat.id}`} key={cat.id} className="collection-card">
                <img
                  src={categoryImages[i] || categoryImages[0]}
                  alt={cat.name}
                  onError={e => { e.target.src = categoryImages[0]; }}
                />
                <div className="collection-overlay">
                  <h3>{cat.name}</h3>
                  <span>Explore →</span>
                </div>
              </Link>
            )) : [
              { name: 'Living Room', img: categoryImages[0] },
              { name: 'Bedroom', img: categoryImages[1] },
              { name: 'Dining Room', img: categoryImages[2] },
            ].map((c, i) => (
              <Link to="/products" key={i} className="collection-card">
                <img src={c.img} alt={c.name} />
                <div className="collection-overlay">
                  <h3>{c.name}</h3>
                  <span>Explore →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED / SELECTED PIECES ── */}
      <section className="section-selected">
        <div className="container">
          <div className="selected-header">
            <div className="selected-header-left">
              <p className="selected-eyebrow">FEATURED</p>
              <h2 className="selected-title">Selected Pieces</h2>
            </div>
            <Link to="/products" className="view-all-link">View All Products →</Link>
          </div>

          {loading ? (
            <div className="loading"><div className="spinner" /><span>Loading...</span></div>
          ) : featured.length > 0 ? (
            <div className="selected-grid">
              {featured.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="selected-grid">
              {staticProducts.map((p, i) => (
                <Link to="/products" key={i} className="static-product-card">
                  <div className="static-product-img">
                    <img src={p.img} alt={p.name} />
                    <span className="static-tag">{p.tag}</span>
                  </div>
                  <div className="static-product-info">
                    <p className="static-product-cat">{p.cat}</p>
                    <h3 className="static-product-name">{p.name}</h3>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── CUSTOM DESIGN BANNER ── */}
      <section className="section-banner">
        <div className="container">
          <div className="banner-card">
            <div className="banner-img">
              <img src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" alt="custom design" />
            </div>
            <div className="banner-content">
              <p className="banner-eyebrow">Our SERVICE</p>
              <h2>Furniture for your beautiful space </h2>
              <p>Work with our craftsmen to create furniture uniquely yours. Choose your materials, dimensions, and style.</p>
              <ul className="banner-list">
                <li>Free design consultation</li>
                <li>Custom dimensions & materials</li>
                <li>Delivered to your doorstep</li>
              </ul>
              <Link to="/custom-design" className="btn btn-hero">Request Custom Design</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="section-reviews">
        <div className="container">
          <div className="reviews-header">
            <p className="reviews-eyebrow">TESTIMONIALS</p>
            <h2 className="reviews-title">What Our Customers Say</h2>
            <p className="reviews-sub">Real reviews from real customers across Nepal</p>
          </div>

          <div className="reviews-grid">
            {[
              { name: 'Priya Sharma', loc: 'Kathmandu', avatar: 'P', rating: 5, date: 'March 2025', product: 'Modern Sofa', text: 'Absolutely love my new sofa! The quality is outstanding and delivery was super fast. The material is premium and exactly as shown. Highly recommend FurnishCo to everyone!' },
              { name: 'Ramesh Thapa', loc: 'Biratnagar', avatar: 'R', rating: 5, date: 'February 2025', product: 'Dining Table Set', text: 'Ordered a custom dining table and it came out absolutely perfect. The team was very helpful throughout the process and professional. Will definitely order again!' },
              { name: 'Sita Rai', loc: 'Itahari', avatar: 'S', rating: 5, date: 'January 2025', product: 'King Size Bed', text: 'Beautiful bedroom set at a very reasonable price. The bed frame is solid and sturdy. Setup was easy and the delivery team was very careful and polite.' },
              { name: 'Hari Karki', loc: 'Pokhara', avatar: 'H', rating: 4, date: 'March 2025', product: 'Office Desk', text: 'Great office desk with plenty of storage. Very solid build quality and looks exactly like the photo. Customer support was responsive and helpful throughout.' },
              { name: 'Anita Gurung', loc: 'Butwal', avatar: 'A', rating: 5, date: 'April 2025', product: 'Wardrobe', text: 'The wardrobe is spacious and well built. Mirrors are clear and the finish is smooth. Delivery was on time and the installation team was professional.' },
              { name: 'Bikash Pandey', loc: 'Dharan', avatar: 'B', rating: 5, date: 'February 2025', product: 'L-Shape Sofa', text: 'Perfect sofa for our living room! The color matches perfectly with our interior. Very comfortable and the fabric quality is excellent. Worth every penny!' },
            ].map((r, i) => (
              <div key={i} className="review-card">
                <div className="review-top">
                  <div className="review-stars">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
                  <span className="review-date">{r.date}</span>
                </div>
                <p className="review-text">"{r.text}"</p>
                <div className="review-product">🛋️ {r.product}</div>
                <div className="review-author">
                  <div className="review-avatar">{r.avatar}</div>
                  <div>
                    <p className="review-name">{r.name}</p>
                    <p className="review-loc">📍 {r.loc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ── STATS BAR ── */}
          <div className="reviews-stats">
            {[
              { num: '500+', label: 'Happy Customers' },
              { num: '4.9★', label: 'Average Rating' },
              { num: '98%', label: 'Satisfaction Rate' },
              { num: '200+', label: 'Reviews Given' },
            ].map((s, i) => (
              <div key={i} className="reviews-stat">
                <h3>{s.num}</h3>
                <p>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
