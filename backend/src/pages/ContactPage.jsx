import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin, FiClock, FiSend, FiCheck } from 'react-icons/fi';
import { useCars } from '../hooks/useCars';
import './ContactPage.css';

const ContactPage = () => {
  const { cars } = useCars();
  const location = useLocation();
  const carInquiry = location.state?.carName;
  const [submitted, setSubmitted] = useState(false);
  const [isMakingOffer, setIsMakingOffer] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: carInquiry ? `Inquiry for ${carInquiry}` : '',
    message: carInquiry ? `I am interested in purchasing the ${carInquiry}. Please contact me.` : '',
    relatedVehicle: '',
    offerPrice: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Auto-fill dummy email if this is a quick car inquiry and email is empty
    const submissionData = { ...formData };
    
    if (isMakingOffer && submissionData.offerPrice) {
      if (carInquiry) {
        submissionData.subject = `[OFFER] ${carInquiry}`;
        submissionData.message = `I am interested in purchasing the ${carInquiry}.\n\nMy Offer: ₱${Number(submissionData.offerPrice).toLocaleString()}\n\nPlease contact me.`;
        if (!submissionData.email) submissionData.email = 'no-email@offer.com';
      } else if (submissionData.relatedVehicle) {
        submissionData.subject = `[OFFER] ${submissionData.relatedVehicle}`;
        submissionData.message += `\n\nMy Offer: ₱${Number(submissionData.offerPrice).toLocaleString()}`;
      } else {
        submissionData.subject = `[OFFER] ${submissionData.subject || 'General'}`;
        submissionData.message += `\n\nMy Offer: ₱${Number(submissionData.offerPrice).toLocaleString()}`;
      }
    } else {
      if (carInquiry && !submissionData.email) {
        submissionData.email = 'no-email@inquiry.com';
      } else if (submissionData.relatedVehicle) {
        submissionData.subject = submissionData.subject 
          ? `[${submissionData.relatedVehicle}] ${submissionData.subject}`
          : `Inquiry about ${submissionData.relatedVehicle}`;
      }
    }

    try {
      const response = await fetch('/backend/api/messages.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submissionData)
      });
      if (response.ok) {
        setSubmitted(true);
      } else {
        alert("Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error('Failed to send message', err);
      alert("Network error. Please try again.");
    }
  };

  return (
    <div className="contact-page">
      <div className="page-banner">
        <h1>Contact <span style={{ color: 'var(--accent)' }}>Us</span></h1>
        <p>Get in touch — we'd love to hear from you</p>
      </div>

      <div className="container section">
        <div className="contact-layout">
          {/* Contact Info */}
          <div className="contact-info">
            <h2 className="contact-info__title">Get In Touch</h2>
            <p className="contact-info__desc">
              Have questions about a vehicle? Want to schedule a visit?
              Reach out to us through any of the channels below.
            </p>

            <div className="contact-cards">
              <div className="contact-card glass-card">
                <FiPhone className="contact-card__icon" />
                <h4>Phone</h4>
                <p>+63 981 470 6628</p>
              </div>
              <div className="contact-card glass-card">
                <FiMail className="contact-card__icon" />
                <h4>Email</h4>
                <p>victoriapanganiban8@gmail.com</p>
              </div>
              <div className="contact-card glass-card">
                <FiMapPin className="contact-card__icon" />
                <h4>Location</h4>
                <p>Cavite, Philippines</p>
              </div>
              <div className="contact-card glass-card">
                <FiClock className="contact-card__icon" />
                <h4>Hours</h4>
                <p>Mon - Sat: 9AM - 6PM</p>
                <p>Sunday: By Appointment</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap glass-card">
            {submitted ? (
              <div className="contact-success animate-in">
                <div className="contact-success__icon"><FiCheck /></div>
                <h3>Message Sent!</h3>
                <p>We'll get back to you as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className="contact-form__title">
                  {carInquiry ? `Inquire about ${carInquiry}` : 'Send a Message'}
                </h3>
                
                {carInquiry ? (
                  <div className="contact-form__grid" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div className="form-group">
                      <label className="form-label">Name *</label>
                      <input className="form-input" name="name" value={formData.name} onChange={handleChange} required placeholder="Your full name" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone *</label>
                      <input className="form-input" name="phone" value={formData.phone} onChange={handleChange} required placeholder="09xxxxxxxxx" maxLength="11" />
                    </div>
                    
                    <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                      <input type="checkbox" id="makeOffer" checked={isMakingOffer} onChange={(e) => setIsMakingOffer(e.target.checked)} style={{ width: '18px', height: '18px', accentColor: 'var(--accent)', cursor: 'pointer' }} />
                      <label htmlFor="makeOffer" style={{ cursor: 'pointer', color: 'var(--text-light)', fontWeight: 500 }}>I want to make an offer</label>
                    </div>
                    
                    {isMakingOffer && (
                      <div className="form-group animate-in">
                        <label className="form-label">Your Offer Price (₱) *</label>
                        <input className="form-input offer-price-input" name="offerPrice" value={formData.offerPrice} onChange={handleChange} required={isMakingOffer} type="number" min="1" placeholder="e.g. 950000" style={{ borderColor: 'var(--accent)', borderWidth: '2px' }} />
                      </div>
                    )}
                    
                    <div className="form-group">
                      <label className="form-label">Message (Optional)</label>
                      <textarea className="form-textarea" name="message" value={formData.message} onChange={handleChange} placeholder="Tell us more or ask a question..." />
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="contact-form__grid">
                      <div className="form-group">
                        <label className="form-label">Name *</label>
                        <input className="form-input" name="name" value={formData.name} onChange={handleChange} required placeholder="Your full name" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email *</label>
                        <input className="form-input" name="email" value={formData.email} onChange={handleChange} type="email" required placeholder="email@example.com" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone</label>
                        <input className="form-input" name="phone" value={formData.phone} onChange={handleChange} placeholder="09xxxxxxxxx" maxLength="11" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Subject</label>
                        <input className="form-input" name="subject" value={formData.subject} onChange={handleChange} placeholder="What's this about?" />
                      </div>
                      <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                        <label className="form-label">Related Vehicle (Optional)</label>
                        <select 
                          className="form-input" 
                          name="relatedVehicle" 
                          value={formData.relatedVehicle} 
                          onChange={handleChange} 
                          style={{ appearance: 'auto' }}
                        >
                          <option value="">-- Select a vehicle you are interested in --</option>
                          {cars.filter(c => c.soldStatus !== 1).map(c => (
                            <option key={c.id} value={`${c.year} ${c.brand} ${c.name}`}>
                              {c.year} {c.brand} {c.name} - ₱{parseFloat(c.salePrice || c.price).toLocaleString()}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Message (Optional)</label>
                      <textarea className="form-textarea" name="message" value={formData.message} onChange={handleChange} placeholder="Tell us how we can help..." />
                    </div>
                    
                    <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                      <input type="checkbox" id="makeOfferGen" checked={isMakingOffer} onChange={(e) => setIsMakingOffer(e.target.checked)} style={{ width: '18px', height: '18px', accentColor: 'var(--accent)', cursor: 'pointer' }} />
                      <label htmlFor="makeOfferGen" style={{ cursor: 'pointer', color: 'var(--text-light)', fontWeight: 500 }}>I want to make an offer</label>
                    </div>
                    
                    {isMakingOffer && (
                      <div className="form-group animate-in">
                        <label className="form-label">Your Offer Price (₱) *</label>
                        <input className="form-input offer-price-input" name="offerPrice" value={formData.offerPrice} onChange={handleChange} required={isMakingOffer} type="number" min="1" placeholder="e.g. 950000" style={{ borderColor: 'var(--accent)', borderWidth: '2px' }} />
                      </div>
                    )}
                  </>
                )}
                
                <button type="submit" className="btn btn-primary btn-lg contact-form__submit" id="submit-contact" style={{ marginTop: 'auto' }}>
                  <FiSend /> {carInquiry ? 'Send Inquiry' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactPage;
