import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  return (
    <div className="about-page">

      {/* ── HERO ── */}
      <section className="about-hero">
        <div className="about-hero-overlay" />
        <div className="container about-hero-content">
          <p className="about-eyebrow">WHO WE ARE</p>
          <h1>Crafting Comfort,<br />Defining Spaces</h1>
          <p className="about-hero-sub">Premium handcrafted furniture for every home in Nepal</p>
        </div>
      </section>

      {/* ── STORY ── */}
      <section className="about-story">
        <div className="container about-story-grid">
          <div className="about-story-img">
            <img src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=700&q=80" alt="Our workshop" />
          </div>
          <div className="about-story-text">
            <p className="about-eyebrow-dark">OUR STORY</p>
            <h2>Built with Passion, Delivered with Care</h2>
            <p>FurnishCo was founded with a simple belief — every home deserves beautiful, quality furniture. We work with skilled craftsmen across Nepal to bring you pieces that are not just functional, but timeless.</p>
            <p>From our workshop to your doorstep, every piece is crafted with attention to detail, using the finest materials sourced locally and internationally.</p>
            <div className="about-stats">
              <div className="about-stat">
                <h3>500+</h3>
                <p>Happy Customers</p>
              </div>
              <div className="about-stat">
                <h3>10+</h3>
                <p>Years Experience</p>
              </div>
              <div className="about-stat">
                <h3>100+</h3>
                <p>Unique Designs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="about-values">
        <div className="container">
          <div className="about-section-header">
            <p className="about-eyebrow">WHY CHOOSE US</p>
            <h2>Our Core Values</h2>
          </div>
          <div className="values-grid">
            {[
              { icon: '🪵', title: 'Quality Materials', desc: 'We use only the finest wood, fabric, and metals to ensure every piece lasts a lifetime.' },
              { icon: '🤝', title: 'Customer First', desc: 'Your satisfaction is our priority. We offer after-sales support and easy returns.' },
              { icon: '✂️', title: 'Custom Made', desc: 'Can\'t find what you need? We build custom furniture tailored to your exact specifications.' },
              { icon: '🚚', title: 'Fast Delivery', desc: 'Free delivery across Nepal on orders above Rs. 5000. Safe and secure packaging guaranteed.' },
            ].map((v, i) => (
              <div key={i} className="value-card">
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="about-team">
        <div className="container">
          <div className="about-section-header">
            <p className="about-eyebrow">THE TEAM</p>
            <h2>Meet Our Developers</h2>
          </div>
          <div className="team-grid">
            {[
              { name: 'Sujan Siwakoti', id: '24058944', role: 'Frontend Developer' },
              { name: 'Asmita Shahi', id: '24058960', role: 'UI/UX Designer' },
              { name: 'Santwana Thapa', id: '24058949', role: 'Backend Developer' },
              { name: 'Tushar Koirala', id: '24058923', role: 'Database Admin' },
            ].map((m, i) => (
              <div key={i} className="team-card">
                <div className="team-avatar">{m.name[0]}</div>
                <h3>{m.name}</h3>
                <p className="team-id">ID: {m.id}</p>
                <p className="team-role">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="about-cta">
        <div className="container">
          <h2>Ready to Transform Your Home?</h2>
          <p>Explore our collection or request a custom design today.</p>
          <div className="about-cta-btns">
            <Link to="/products" className="cta-btn-primary">Browse Collection</Link>
            <Link to="/custom-design" className="cta-btn-outline">Custom Design</Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
