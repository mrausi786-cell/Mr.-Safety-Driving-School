import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';
import './Contact.css';

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us | Mr. Safety Driving School</title>
        <meta name="description" content="Get in touch with Mr. Safety Driving School. Call us at 0410394248 or fill out our online contact form." />
      </Helmet>

      <Hero 
        title="Contact Us"
        subtitle="We're here to help you get on the road."
        bgImage="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop"
      />

      <section className="section-padding bg-light">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2 className="section-title">Get In Touch</h2>
              <p className="text-muted" style={{ marginBottom: '2rem' }}>
                Have a question or ready to book a lesson? Our friendly team is ready to assist you.
              </p>
              
              <div className="info-card">
                <Phone size={24} className="info-icon" />
                <div>
                  <h3>Phone</h3>
                  <p><a href="tel:0410394248">0410 394 248</a></p>
                </div>
              </div>
              
              <div className="info-card">
                <Mail size={24} className="info-icon" />
                <div>
                  <h3>Email</h3>
                  <p><a href="mailto:zaira_shahid@yahoo.com">zaira_shahid@yahoo.com</a></p>
                </div>
              </div>
              
              <div className="info-card">
                <MapPin size={24} className="info-icon" />
                <div>
                  <h3>Service Area</h3>
                  <p>Covering Dandenong and surrounding suburbs in Melbourne</p>
                </div>
              </div>
              
              <div className="info-card">
                <Clock size={24} className="info-icon" />
                <div>
                  <h3>Business Hours</h3>
                  <p>Monday - Friday: 7am - 8pm</p>
                  <p>Saturday - Sunday: 8am - 6pm</p>
                </div>
              </div>
            </div>
            
            <div className="contact-form-wrapper">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section style={{ height: '400px', width: '100%' }}>
        <iframe 
          title="Service Area Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25164.789126388434!2d145.1979435!3d-37.9863261!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad613a00f2e21b3%3A0x5045675218ce2f0!2sDandenong%20VIC%203175!5e0!3m2!1sen!2sau!4v1700000000000!5m2!1sen!2sau" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </>
  );
};

export default Contact;
