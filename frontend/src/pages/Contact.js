import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = e => { e.preventDefault(); setSubmitted(true); };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container contact-hero-content">
          <p className="contact-eyebrow">GET IN TOUCH</p>
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>
      </section>

      <section className="contact-body">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>Our Information</h2>
            <p className="contact-info-sub">Visit us, call us, or send us an email — we're always here to help.</p>
            <div className="contact-cards">
              {[
                { icon: '📍', title: 'Our Location', lines: ['Itahari-5, Sunsari', 'Koshi Province, Nepal'] },
                { icon: '📞', title: 'Phone Number', lines: ['+977-999-000-111', '+977-025-123-456'] },
                { icon: '✉️', title: 'Email Address', lines: ['info@furnishco.com', 'support@furnishco.com'] },
                { icon: '🕐', title: 'Working Hours', lines: ['Monday – Saturday', '9:00 AM – 6:00 PM'] },
              ].map((c, i) => (
                <div key={i} className="contact-card">
                  <div className="contact-card-icon">{c.icon}</div>
                  <div><h4>{c.title}</h4>{c.lines.map((l, j) => <p key={j}>{l}</p>)}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-form-wrap">
            {submitted ? (
              <div className="contact-success">
                <div className="contact-success-icon">🎉</div>
                <h3>Message Sent!</h3>
                <p>Thank you for contacting us. We'll get back to you within 24 hours.</p>
                <button className="contact-submit-btn" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}>Send Another Message</button>
              </div>
            ) : (
              <>
                <h2>Send a Message</h2>
                <p className="contact-form-sub">Fill in the form below and our team will get back to you shortly.</p>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-form-row">
                    <div className="contact-field">
                      <label>Full Name *</label>
                      <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required />
                    </div>
                    <div className="contact-field">
                      <label>Email Address *</label>
                      <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
                    </div>
                  </div>
                  <div className="contact-field">
                    <label>Subject *</label>
                    <select name="subject" value={form.subject} onChange={handleChange} required>
                      <option value="">Select a subject</option>
                      <option>Product Inquiry</option>
                      <option>Custom Design Request</option>
                      <option>Order Support</option>
                      <option>Delivery Query</option>
                      <option>Return & Refund</option>
                      <option>General Question</option>
                    </select>
                  </div>
                  <div className="contact-field">
                    <label>Message *</label>
                    <textarea name="message" value={form.message} onChange={handleChange} placeholder="Write your message here..." rows={5} required />
                  </div>
                  <button type="submit" className="contact-submit-btn">✉️ Send Message</button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
