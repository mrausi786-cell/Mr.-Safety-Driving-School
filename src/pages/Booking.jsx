import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';

const Booking = () => {
  return (
    <>
      <Helmet>
        <title>Book Online | Mr. Safety Driving School</title>
        <meta name="description" content="Book your driving lessons online with Mr. Safety Driving School. Easy and secure online booking system." />
      </Helmet>

      <Hero 
        title="Book Your Lesson"
        subtitle="Take the first step towards becoming a confident driver."
        bgImage="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1000&auto=format&fit=crop"
      />

      <section className="section-padding bg-light">
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="section-header text-center">
            <h2 className="section-title">Online Booking Request</h2>
            <div className="section-divider"></div>
            <p className="section-subtitle">Fill out the form below and our team will contact you shortly to confirm your booking.</p>
          </div>
          
          <ContactForm isBooking={true} />
        </div>
      </section>
    </>
  );
};

export default Booking;
