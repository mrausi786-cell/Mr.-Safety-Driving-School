import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Shield, Clock, Users, Award, MapPin } from 'lucide-react';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import TestimonialCarousel from '../components/TestimonialCarousel';
import PricingCard from '../components/PricingCard';
import Accordion from '../components/Accordion';
import './Home.css';

const Home = () => {
  const faqItems = [
    {
      title: "How many lessons do I need?",
      content: "The number of lessons depends on your previous experience and learning pace. Most beginners need between 10-20 professional lessons to feel confident and pass the test."
    },
    {
      title: "Do you provide a car for the test?",
      content: "Yes, we do! Our Test Package includes a pre-test warm-up lesson and the use of your instructor's car for the actual driving test."
    },
    {
      title: "Are lessons available on weekends?",
      content: "Absolutely. We offer flexible scheduling including evenings and weekends to accommodate your busy lifestyle at no extra cost."
    },
    {
      title: "What areas do you service?",
      content: "We cover Dandenong and most surrounding suburbs in Melbourne. Please contact us with your specific location or check our online booking system for availability in your area."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Mr. Safety Driving School | Professional Driving Lessons</title>
        <meta name="description" content="Learn Safe. Drive Smart. Pass With Confidence. Professional driving lessons in Australia with experienced instructors." />
      </Helmet>

      <Hero 
        title="Become a Safe and Confident Driver"
        subtitle="Professional driving lessons with experienced instructors."
        showButtons={true}
      />

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container stats-container">
          <div className="stat-item">
            <h3 className="stat-number text-secondary">1000+</h3>
            <p className="stat-text">Students Trained</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-number text-secondary">95%</h3>
            <p className="stat-text">First Attempt Pass Rate</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-number text-secondary">10+</h3>
            <p className="stat-text">Years Experience</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-number text-secondary">24/7</h3>
            <p className="stat-text">Flexible Lesson Hours</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us-section section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Why Choose Mr. Safety</h2>
            <div className="section-divider"></div>
            <p className="section-subtitle">We are committed to providing the highest quality driver training.</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <Shield size={40} className="feature-icon" />
              <h3>Focus on Safety</h3>
              <p>We teach defensive driving techniques that keep you safe for a lifetime on the road.</p>
            </div>
            <div className="feature-card">
              <Users size={40} className="feature-icon" />
              <h3>Expert Instructors</h3>
              <p>Patient, qualified, and experienced instructors who adapt to your learning style.</p>
            </div>
            <div className="feature-card">
              <Clock size={40} className="feature-icon" />
              <h3>Flexible Scheduling</h3>
              <p>Book lessons at times that suit you, including weekends and after-hours.</p>
            </div>
            <div className="feature-card">
              <Award size={40} className="feature-icon" />
              <h3>High Pass Rate</h3>
              <p>Our comprehensive training methods lead to a 95% first-time pass rate.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="services-preview-section section-padding bg-light">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Our Driving Lessons</h2>
            <div className="section-divider"></div>
          </div>
          
          <div className="services-grid">
            <ServiceCard 
              title="Beginner Lessons"
              description="Start your driving journey with confidence. Perfect for those who have never driven before."
              icon={Shield}
              duration="1-2 Hours"
            />
            <ServiceCard 
              title="Overseas Conversion"
              description="Learn local road rules and pass your practical test to convert your overseas license."
              icon={Award}
              duration="1-2 Hours"
            />
            <ServiceCard 
              title="Test Preparation"
              description="Mock tests and route familiarization to ensure you pass on your first attempt."
              icon={MapPin}
              duration="1 Hour + Test"
            />
          </div>
          
          <div className="text-center" style={{ marginTop: '3rem' }}>
            <Link to="/lessons" className="btn btn-outline">View All Services</Link>
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="pricing-preview-section section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Popular Packages</h2>
            <div className="section-divider"></div>
          </div>
          
          <div className="pricing-grid">
            <PricingCard 
              title="Standard Package"
              price="375"
              features={[
                "5 x 1 Hour Lessons",
                "Pick up & Drop off",
                "Progress tracking",
                "Defensive driving techniques"
              ]}
              isPopular={true}
            />
            <PricingCard 
              title="Premium Package"
              price="700"
              features={[
                "10 x 1 Hour Lessons",
                "Pick up & Drop off",
                "Comprehensive mock tests",
                "Priority booking"
              ]}
            />
          </div>
          
          <div className="text-center" style={{ marginTop: '3rem' }}>
            <Link to="/pricing" className="btn btn-outline">View All Pricing</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section section-padding bg-light">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">What Our Students Say</h2>
            <div className="section-divider"></div>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="faq-preview-section section-padding">
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="section-header text-center">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <div className="section-divider"></div>
          </div>
          <Accordion items={faqItems} />
          <div className="text-center" style={{ marginTop: '2rem' }}>
            <Link to="/faq" className="btn btn-outline">View More FAQs</Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container cta-container">
          <div className="cta-content">
            <h2>Ready to start your driving journey?</h2>
            <p>Book your first lesson today and get on the road to success.</p>
          </div>
          <div className="cta-buttons">
            <Link to="/booking" className="btn btn-primary">Book Online Now</Link>
            <a href="tel:0410394248" className="btn btn-outline text-white">Call 0410 394 248</a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
