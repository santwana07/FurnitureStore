/*import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import './CustomDesign.css';

const CustomDesign = () => {
  const [form, setForm] = useState({ title: '', description: '', material_preference: '', color_preference: '', dimensions: '', budget: '' });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (file) fd.append('reference_image', file);
      await axios.post('/api/designs', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Design request submitted!');
      setSubmitted(true);
    } catch {
      toast.error('Failed to submit request');
    }
    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="custom-design-page-wrap">
        <div className="page-header">
          <div className="container"><h1>Custom Design Request</h1><p>Tell us about your dream furniture piece</p></div>
        </div>
        <div className="container" style={{ padding: '48px 0 80px' }}>
          <div className="design-success">
            <div className="success-icon">🎉</div>
            <h2>Request Submitted!</h2>
            <p>Our team will review your request and get back to you within 24–48 hours with pricing and a timeline.</p>
            <div className="success-actions">
              <Link to="/my-designs" className="btn-primary-gold">View My Designs</Link>
              <button className="btn-outline-gold" onClick={() => setSubmitted(false)}>Submit Another</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="custom-design-page-wrap">
      <div className="page-header">
        <div className="container">
          <h1>Custom Design Request</h1>
          <p>Tell us about your dream furniture piece and we'll make it a reality</p>
        </div>
      </div>

      <div className="container custom-design-body">

        {/* ── HOW IT WORKS ── }
        <div className="design-info-panel">
          <div className="design-info-header">
            <h3>How It Works</h3>
            <p>Simple 4-step process to your dream furniture</p>
          </div>
          <div className="design-steps">
            {[
              { icon: '📝', title: 'Submit Request', desc: 'Fill in your requirements, dimensions, materials and budget' },
              { icon: '👨‍🎨', title: 'Design Review', desc: 'Our experts review and provide a custom quote' },
              { icon: '✅', title: 'Approval', desc: 'Approve the design and estimated price' },
              { icon: '🚚', title: 'Delivery', desc: 'Your custom piece is crafted and delivered' },
            ].map(step => (
              <div key={step.title} className="how-step">
                <div className="step-num">{step.icon}</div>
                <div className="step-text">
                  <strong>{step.title}</strong>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── FORM ── }
        <div className="design-form-card">
          <div className="design-form-header">
            <h3>Design Details</h3>
            <p>Fill in the details below and our team will reach out to you</p>
          </div>
          <form className="design-form-body" onSubmit={handleSubmit}>
            <div className="form-field">
              <label>Design Title *</label>
              <input name="title" value={form.title} onChange={handleChange} placeholder="e.g., Custom L-Shaped Sofa" required />
            </div>
            <div className="form-field">
              <label>Description *</label>
              <textarea name="description" value={form.description} onChange={handleChange} placeholder="Describe your ideal furniture piece in detail — style, usage, special requirements..." required />
            </div>
            <div className="form-row-2">
              <div className="form-field">
                <label>Material Preference</label>
                <select name="material_preference" value={form.material_preference} onChange={handleChange}>
                  <option value="">Any material</option>
                  <option>Solid Wood</option>
                  <option>Teak Wood</option>
                  <option>MDF / Plywood</option>
                  <option>Metal Frame</option>
                  <option>Fabric Upholstery</option>
                  <option>Leather</option>
                </select>
              </div>
              <div className="form-field">
                <label>Color Preference</label>
                <input name="color_preference" value={form.color_preference} onChange={handleChange} placeholder="e.g., Walnut Brown, Off-White" />
              </div>
            </div>
            <div className="form-row-2">
              <div className="form-field">
                <label>Dimensions (cm)</label>
                <input name="dimensions" value={form.dimensions} onChange={handleChange} placeholder="e.g., 200W × 90D × 75H" />
              </div>
              <div className="form-field">
                <label>Budget (Rs.)</label>
                <input name="budget" value={form.budget} onChange={handleChange} placeholder="e.g., Rs. 25,000 – 50,000" />
              </div>
            </div>
            <div className="form-field">
              <label>Reference Image (Optional)</label>
              <label className="file-upload-area">
                <input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} />
                <div className="file-upload-icon">🖼️</div>
                <p>Click to upload a reference image</p>
                {file && <p className="file-name">✓ {file.name}</p>}
              </label>
            </div>
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? '⏳ Submitting...' : '✨ Submit Design Request'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default CustomDesign;
*/
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import './CustomDesign.css';

const CustomDesign = () => {
  const [form, setForm] = useState({ title: '', description: '', material_preference: '', color_preference: '', dimensions: '', budget: '' });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  
    // Real-time validation for all fields
    switch (name) {
      case 'title':
        if (!value.trim())
          setErrors(prev => ({ ...prev, title: 'Design title is required.' }));
        else if (value.trim().length < 3)
          setErrors(prev => ({ ...prev, title: 'Title must be at least 3 characters.' }));
        else
          setErrors(prev => ({ ...prev, title: '' }));
        break;
  
        case 'description':
          if (!value.trim())
            setErrors(prev => ({ ...prev, description: 'Description is required.' }));
          else
            setErrors(prev => ({ ...prev, description: '' }));
          break;
  
      case 'material_preference':
        if (!value)
          setErrors(prev => ({ ...prev, material_preference: 'Please select a material preference.' }));
        else
          setErrors(prev => ({ ...prev, material_preference: '' }));
        break;
  
      case 'color_preference':
        if (!value.trim())
          setErrors(prev => ({ ...prev, color_preference: 'Color preference is required.' }));
        else if (!/[a-zA-Z]/.test(value))
          setErrors(prev => ({ ...prev, color_preference: 'Color must contain letters, not just numbers (e.g., Walnut Brown).' }));
        else
          setErrors(prev => ({ ...prev, color_preference: '' }));
        break;
  
      case 'dimensions':
        if (!value.trim())
          setErrors(prev => ({ ...prev, dimensions: 'Dimensions are required.' }));
        else if (!/\d/.test(value))
          setErrors(prev => ({ ...prev, dimensions: 'Please enter valid dimensions (e.g., 200W × 90D × 75H).' }));
        else
          setErrors(prev => ({ ...prev, dimensions: '' }));
        break;
  
      case 'budget':
        if (!value.trim())
          setErrors(prev => ({ ...prev, budget: 'Budget is required.' }));
        else if (!/\d/.test(value))
          setErrors(prev => ({ ...prev, budget: 'Please enter a valid budget (e.g., Rs. 25,000 – 50,000).' }));
        else
          setErrors(prev => ({ ...prev, budget: '' }));
        break;
  
      default:
        break;
    }
  };

  const validate = () => {
    const newErrors = {};

    // Title — required, no numbers only
    if (!form.title.trim()) {
      newErrors.title = 'Design title is required.';
    } else if (form.title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters.';
    }

    // Description — required, meaningful length
    if (!form.description.trim()) {
      newErrors.description = 'Description is required.';
    } else if (form.description.trim().length < 20) {
      newErrors.description = 'Please provide a more detailed description (at least 20 characters).';
    }

    // Material — required
    if (!form.material_preference) {
      newErrors.material_preference = 'Please select a material preference.';
    }

    // Color — required, must not be numbers only
    if (!form.color_preference.trim()) {
      newErrors.color_preference = 'Color preference is required.';
    } else if (/^\d+$/.test(form.color_preference.trim())) {
      newErrors.color_preference = 'Please enter a valid color (e.g., Walnut Brown, Off-White).';
    } else if (!/[a-zA-Z]/.test(form.color_preference)) {
      newErrors.color_preference = 'Color preference must contain letters, not just numbers.';
    }

    // Dimensions — required, must match pattern like numbers x numbers
    if (!form.dimensions.trim()) {
      newErrors.dimensions = 'Dimensions are required.';
    } else if (!/\d/.test(form.dimensions)) {
      newErrors.dimensions = 'Please enter valid dimensions (e.g., 200W × 90D × 75H).';
    }

    // Budget — required, must contain a number
    if (!form.budget.trim()) {
      newErrors.budget = 'Budget is required.';
    } else if (!/\d/.test(form.budget)) {
      newErrors.budget = 'Please enter a valid budget (e.g., Rs. 25,000 – 50,000).';
    }

    // Reference image — required
    if (!file) {
      newErrors.file = 'Please upload a reference image.';
    }

    return newErrors;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error('Please fix the errors before submitting.');
      return;
    }

    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (file) fd.append('reference_image', file);
      await axios.post('/api/designs', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Design request submitted!');
      setSubmitted(true);
    } catch {
      toast.error('Failed to submit request');
    }
    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="custom-design-page-wrap">
        <div className="page-header">
          <div className="container"><h1>Custom Design Request</h1><p>Tell us about your dream furniture piece</p></div>
        </div>
        <div className="container" style={{ padding: '48px 0 80px' }}>
          <div className="design-success">
            <div className="success-icon">🎉</div>
            <h2>Request Submitted!</h2>
            <p>Our team will review your request and get back to you within 24–48 hours with pricing and a timeline.</p>
            <div className="success-actions">
              <Link to="/my-designs" className="btn-primary-gold">View My Designs</Link>
              <button className="btn-outline-gold" onClick={() => { setSubmitted(false); setErrors({}); setFile(null); setForm({ title: '', description: '', material_preference: '', color_preference: '', dimensions: '', budget: '' }); }}>Submit Another</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="custom-design-page-wrap">
      <div className="page-header">
        <div className="container">
          <h1>Custom Design Request</h1>
          <p>Tell us about your dream furniture piece and we'll make it a reality</p>
        </div>
      </div>

      <div className="container custom-design-body">

        {/* ── HOW IT WORKS ── */}
        <div className="design-info-panel">
          <div className="design-info-header">
            <h3>How It Works</h3>
            <p>Simple 4-step process to your dream furniture</p>
          </div>
          <div className="design-steps">
            {[
              { icon: '📝', title: 'Submit Request', desc: 'Fill in your requirements, dimensions, materials and budget' },
              { icon: '👨‍🎨', title: 'Design Review', desc: 'Our experts review and provide a custom quote' },
              { icon: '✅', title: 'Approval', desc: 'Approve the design and estimated price' },
              { icon: '🚚', title: 'Delivery', desc: 'Your custom piece is crafted and delivered' },
            ].map(step => (
              <div key={step.title} className="how-step">
                <div className="step-num">{step.icon}</div>
                <div className="step-text">
                  <strong>{step.title}</strong>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── FORM ── */}
        <div className="design-form-card">
          <div className="design-form-header">
            <h3>Design Details</h3>
            <p>Fill in the details below and our team will reach out to you</p>
          </div>
          <form className="design-form-body" onSubmit={handleSubmit} noValidate>

            <div className="form-field">
              <label>Design Title *</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g., Custom L-Shaped Sofa"
                className={errors.title ? 'input-error' : ''}
              />
              {errors.title && <span className="field-error">⚠ {errors.title}</span>}
            </div>

            <div className="form-field">
              <label>Description *</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe your ideal furniture piece in detail — style, usage, special requirements..."
                className={errors.description ? 'input-error' : ''}
              />
              {errors.description && <span className="field-error">⚠ {errors.description}</span>}
            </div>

            <div className="form-row-2">
              <div className="form-field">
                <label>Material Preference *</label>
                <select
                  name="material_preference"
                  value={form.material_preference}
                  onChange={handleChange}
                  className={errors.material_preference ? 'input-error' : ''}
                >
                  <option value="">Select a material</option>
                  <option>Solid Wood</option>
                  <option>Teak Wood</option>
                  <option>MDF / Plywood</option>
                  <option>Metal Frame</option>
                  <option>Fabric Upholstery</option>
                  <option>Leather</option>
                </select>
                {errors.material_preference && <span className="field-error">⚠ {errors.material_preference}</span>}
              </div>

              <div className="form-field">
                <label>Color Preference *</label>
                <input
                  name="color_preference"
                  value={form.color_preference}
                  onChange={handleChange}
                  placeholder="e.g., Walnut Brown, Off-White"
                  className={errors.color_preference ? 'input-error' : ''}
                />
                {errors.color_preference && <span className="field-error">⚠ {errors.color_preference}</span>}
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-field">
                <label>Dimensions (cm) *</label>
                <input
                  name="dimensions"
                  value={form.dimensions}
                  onChange={handleChange}
                  placeholder="e.g., 200W × 90D × 75H"
                  className={errors.dimensions ? 'input-error' : ''}
                />
                {errors.dimensions && <span className="field-error">⚠ {errors.dimensions}</span>}
              </div>

              <div className="form-field">
                <label>Budget (Rs.) *</label>
                <input
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  placeholder="e.g., Rs. 25,000 – 50,000"
                  className={errors.budget ? 'input-error' : ''}
                />
                {errors.budget && <span className="field-error">⚠ {errors.budget}</span>}
              </div>
            </div>

            <div className="form-field">
              <label>Reference Image *</label>
              <label className={`file-upload-area ${errors.file ? 'input-error' : ''}`}>
                <input type="file" accept="image/*" onChange={e => { setFile(e.target.files[0]); if (errors.file) setErrors(prev => ({ ...prev, file: '' })); }} />
                <div className="file-upload-icon">🖼️</div>
                <p>Click to upload a reference image</p>
                {file && <p className="file-name">✓ {file.name}</p>}
              </label>
              {errors.file && <span className="field-error">⚠ {errors.file}</span>}
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? '⏳ Submitting...' : '✨ Submit Design Request'}
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default CustomDesign;
