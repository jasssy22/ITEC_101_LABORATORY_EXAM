import { useState } from 'react';
import { FiUpload, FiCheck } from 'react-icons/fi';
import './SellPage.css';

const SellPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [photos, setPhotos] = useState([]);
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    carBrand: '', carModel: '', carYear: '',
    mileage: '', transmission: '', price: '',
    description: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    setUploading(true);
    const newPhotos = [...photos];

    for (let i = 0; i < files.length; i++) {
      const formDataObj = new FormData();
      formDataObj.append('image', files[i]);

      try {
        const res = await fetch('/backend/api/upload.php', {
          method: 'POST',
          body: formDataObj
        });
        const data = await res.json();
        if (data.status === 'success') {
          newPhotos.push(data.url);
        } else {
          alert('Failed to upload image: ' + data.message);
        }
      } catch (err) {
        console.error(err);
      }
    }
    
    setPhotos(newPhotos);
    setUploading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (uploading || submitted || isSubmitting) return;

    setIsSubmitting(true);
    // Format the data as a message
    const subject = `Sell/Trade-In Inquiry: ${form.carYear} ${form.carBrand} ${form.carModel}`;
    let messageBody = `Asking Price: ${form.price}\nMileage: ${form.mileage}\nTransmission: ${form.transmission}\n\nDescription: ${form.description}`;
    
    if (photos.length > 0) {
      messageBody += `\n\nPhotos:\n` + photos.join('\n');
    }

    const payload = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      subject: subject,
      message: messageBody
    };

    try {
      const res = await fetch('/backend/api/messages.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success || data.status === 'success') {
        setSubmitted(true);
      } else {
        alert('Failed to submit form: ' + (data.error || data.message || 'Unknown error'));
        setIsSubmitting(false);
      }
    } catch (err) {
      console.error(err);
      alert('Network error.');
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="sell-page">
        <div className="page-banner">
          <h1>Sell / <span style={{ color: 'var(--accent)' }}>Trade-In</span></h1>
        </div>
        <div className="container section">
          <div className="sell-success glass-card animate-in">
            <div className="sell-success__icon"><FiCheck /></div>
            <h2>Submission Received!</h2>
            <p>Thank you for your interest. Our team will review your listing and contact you within 24-48 hours.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="sell-page">
      <div className="page-banner">
        <h1>Sell / <span style={{ color: 'var(--accent)' }}>Trade-In</span></h1>
        <p>Submit your vehicle details and we'll get back to you with an offer</p>
      </div>

      <div className="container section">
        <div className="sell-layout">
          {/* Left: Info */}
          <div className="sell-info">
            <h2 className="sell-info__title">Why Sell With Us?</h2>
            <div className="sell-features">
              {[
                { icon: '💰', title: 'Best Price Guarantee', desc: 'We offer competitive prices based on market value.' },
                { icon: '⚡', title: 'Fast Process', desc: 'Get an offer within 24-48 hours of submission.' },
                { icon: '📋', title: 'Hassle-Free', desc: 'We handle all paperwork and documentation.' },
                { icon: '🤝', title: 'Trade-In Welcome', desc: 'Trade your old car for a newer model from our lot.' },
              ].map((f, i) => (
                <div key={i} className="sell-feature glass-card">
                  <span className="sell-feature__icon">{f.icon}</span>
                  <div>
                    <h4 className="sell-feature__title">{f.title}</h4>
                    <p className="sell-feature__desc">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <form className="sell-form glass-card" onSubmit={handleSubmit}>
            <h3 className="sell-form__title">Vehicle Details</h3>

            <div className="sell-form__grid">
              <div className="form-group">
                <label className="form-label">Your Name *</label>
                <input className="form-input" name="name" value={form.name} onChange={handleChange} required placeholder="Full name" />
              </div>
              <div className="form-group">
                <label className="form-label">Email *</label>
                <input className="form-input" name="email" type="email" value={form.email} onChange={handleChange} required placeholder="email@example.com" />
              </div>
              <div className="form-group">
                <label className="form-label">Phone *</label>
                <input className="form-input" name="phone" value={form.phone} onChange={handleChange} required placeholder="09xxxxxxxxx" maxLength="11" />
              </div>
              <div className="form-group">
                <label className="form-label">Car Brand *</label>
                <input className="form-input" name="carBrand" value={form.carBrand} onChange={handleChange} required placeholder="e.g. Toyota" />
              </div>
              <div className="form-group">
                <label className="form-label">Car Model *</label>
                <input className="form-input" name="carModel" value={form.carModel} onChange={handleChange} required placeholder="e.g. Vios 1.3 E" />
              </div>
              <div className="form-group">
                <label className="form-label">Year *</label>
                <input className="form-input" name="carYear" value={form.carYear} onChange={handleChange} required placeholder="e.g. 2021" />
              </div>
              <div className="form-group">
                <label className="form-label">Mileage</label>
                <input className="form-input" name="mileage" value={form.mileage} onChange={handleChange} placeholder="e.g. 30,000 km" />
              </div>
              <div className="form-group">
                <label className="form-label">Transmission</label>
                <select className="form-select" name="transmission" value={form.transmission} onChange={handleChange}>
                  <option value="">Select</option>
                  <option value="Automatic">Automatic</option>
                  <option value="Manual">Manual</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Asking Price</label>
                <input className="form-input" name="price" value={form.price} onChange={handleChange} placeholder="e.g. ₱500,000" />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Additional Details</label>
              <textarea className="form-textarea" name="description" value={form.description} onChange={handleChange} placeholder="Describe the condition, modifications, etc." />
            </div>

            <div className="form-group full-width" style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Upload Car Photos (Max 5MB per photo)</label>
              <div className="image-upload-wrapper" style={{ padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px dashed var(--border)' }}>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="form-input"
                  disabled={uploading}
                  style={{ background: 'transparent', border: 'none', padding: 0 }}
                />
                {uploading && <div style={{ marginTop: '10px', color: 'var(--accent)' }}>Uploading photos... Please wait.</div>}
              </div>
              
              {photos.length > 0 && (
                <div style={{ display: 'flex', gap: '10px', marginTop: '16px', flexWrap: 'wrap' }}>
                  {photos.map((url, i) => (
                    <img key={i} src={url} alt="Uploaded car" style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', border: '1px solid var(--border)' }} />
                  ))}
                </div>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-lg sell-form__submit" id="submit-sell" disabled={uploading || isSubmitting}>
              {uploading ? 'Uploading Photos...' : (isSubmitting ? 'Submitting...' : 'Submit Vehicle')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SellPage;
