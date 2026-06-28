import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import PricingCard from '../components/PricingCard';

const Pricing = () => {
  return (
    <>
      <Helmet>
        <title>Pricing & Packages | Mr. Safety Driving School</title>
        <meta name="description" content="Affordable driving lesson packages at Mr. Safety Driving School. View our Starter, Standard, Premium, and Test packages." />
      </Helmet>

      <Hero 
        title="Pricing & Packages"
        subtitle="Transparent pricing with packages designed to save you money."
        bgImage="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1000&auto=format&fit=crop"
      />

      <section className="section-padding bg-light">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Choose Your Package</h2>
            <div className="section-divider"></div>
            <p className="section-subtitle">Invest in your safety with our competitively priced driving lesson packages.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <PricingCard 
              title="Starter Package"
              price="80"
              features={[
                "1 x 1 Hour Lesson",
                "Pick up & Drop off",
                "Basic skills assessment",
                "Flexible scheduling"
              ]}
            />
            
            <PricingCard 
              title="Standard Package"
              price="375"
              features={[
                "5 x 1 Hour Lessons",
                "Pick up & Drop off",
                "Progress tracking",
                "Defensive driving techniques",
                "Save $25"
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
                "Priority booking",
                "Save $100"
              ]}
            />
            
            <PricingCard 
              title="Test Package"
              price="190"
              features={[
                "1 Hour Warm-up Lesson",
                "Use of Instructor's Car",
                "Pick up & Drop off",
                "Last-minute tips & review"
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <h2>Need a custom package?</h2>
          <p className="text-muted" style={{ margin: '1rem 0 2rem' }}>
            We understand that everyone's needs are different. If our standard packages don't fit what you're looking for, get in touch and we can create a custom plan just for you.
          </p>
          <a href="tel:0410394248" className="btn btn-primary">Call Us Today</a>
        </div>
      </section>
    </>
  );
};

export default Pricing;
