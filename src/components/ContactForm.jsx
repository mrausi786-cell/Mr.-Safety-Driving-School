import React, { useState } from 'react';
import './ContactForm.css';

const ContactForm = ({ isBooking = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    suburb: '',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    console.log("Form Submitted", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '', email: '', phone: '', service: '', date: '', time: '', suburb: '', message: ''
      });
    }, 5000);
  };

  return (
    <div className="contact-form-container">
      {submitted ? (
        <div className="success-message animate-fade-in">
          <h3>Thank You!</h3>
          <p>Your {isBooking ? 'booking request' : 'message'} has been sent successfully. We will get back to you shortly.</p>
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group-row">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required placeholder="0400 000 000" />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" />
          </div>

          {isBooking && (
            <>
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="service">Lesson Type *</label>
                  <select id="service" name="service" value={formData.service} onChange={handleChange} required>
                    <option value="">Select a service...</option>
                    <option value="beginner">Beginner Driving Lessons</option>
                    <option value="overseas">Overseas License Conversion</option>
                    <option value="refresher">Refresher Driving Lessons</option>
                    <option value="test_prep">Test Preparation Lessons</option>
                    <option value="defensive">Defensive Driving Lessons</option>
                    <option value="automatic">Automatic Driving Lessons</option>
                    <option value="nervous">Nervous Driver Training</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="suburb">Pickup Suburb *</label>
                  <input type="text" id="suburb" name="suburb" value={formData.suburb} onChange={handleChange} required placeholder="e.g. Parramatta" />
                </div>
              </div>
              
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="date">Preferred Date</label>
                  <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="time">Preferred Time</label>
                  <input type="time" id="time" name="time" value={formData.time} onChange={handleChange} />
                </div>
              </div>
            </>
          )}

          <div className="form-group">
            <label htmlFor="message">{isBooking ? 'Additional Notes' : 'Message'} *</label>
            <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={4} placeholder={isBooking ? "Any specific requirements?" : "How can we help you?"}></textarea>
          </div>
          
          <button type="submit" className="btn btn-primary form-submit-btn">
            {isBooking ? 'Submit Booking Request' : 'Send Message'}
          </button>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
