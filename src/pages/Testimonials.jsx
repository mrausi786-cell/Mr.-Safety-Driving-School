import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Star } from 'lucide-react';
import Hero from '../components/Hero';

const Testimonials = () => {
  const reviews = [
    {
      name: "Sarah Jenkins",
      date: "May 2026",
      text: "Mr. Safety Driving School helped me pass my test on the first try! My instructor was incredibly patient and made me feel so comfortable behind the wheel. I highly recommend them to any nervous beginner.",
      rating: 5
    },
    {
      name: "David Chen",
      date: "April 2026",
      text: "I converted my overseas license with their help. They pointed out all the bad habits I didn't know I had and prepared me perfectly for the Australian road test.",
      rating: 5
    },
    {
      name: "Emma Wilson",
      date: "March 2026",
      text: "I used to have severe driving anxiety, but the nervous driver program here changed everything. I can now drive on the highway with full confidence.",
      rating: 5
    },
    {
      name: "Michael Thompson",
      date: "February 2026",
      text: "Great value for money with the 10-lesson package. The instructor was always on time, professional, and the car was very clean and easy to drive.",
      rating: 4
    },
    {
      name: "Jessica Lee",
      date: "January 2026",
      text: "Passed first go! The mock test was exactly like the real thing. Thank you John for all your help and patience.",
      rating: 5
    },
    {
      name: "Ryan Patel",
      date: "December 2025",
      text: "Highly professional service. They taught me defensive driving skills that I'll use for the rest of my life, not just how to pass a test.",
      rating: 5
    }
  ];

  return (
    <>
      <Helmet>
        <title>Student Testimonials | Mr. Safety Driving School</title>
        <meta name="description" content="Read reviews and success stories from our past students. See why we have a 95% first-time pass rate." />
      </Helmet>

      <Hero 
        title="Student Success Stories"
        subtitle="Don't just take our word for it. Hear from our successful students."
        bgImage="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop"
      />

      <section className="section-padding bg-light">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Latest Reviews</h2>
            <div className="section-divider"></div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
            {reviews.map((review, index) => (
              <div key={index} style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
                <div style={{ display: 'flex', color: '#FFD700', marginBottom: '1rem' }}>
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p style={{ color: '#64748b', fontStyle: 'italic', marginBottom: '1.5rem', lineHeight: '1.6' }}>"{review.text}"</p>
                <div>
                  <h4 style={{ color: '#0A192F', marginBottom: '0.25rem' }}>{review.name}</h4>
                  <span style={{ color: '#64748b', fontSize: '0.875rem' }}>{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding text-center">
        <div className="container">
          <h2>Ready to be our next success story?</h2>
          <p className="text-muted" style={{ margin: '1rem auto 2rem', maxWidth: '600px' }}>Join thousands of safe, confident drivers trained by Mr. Safety Driving School.</p>
          <a href="/booking" className="btn btn-primary">Book Your First Lesson</a>
        </div>
      </section>
    </>
  );
};

export default Testimonials;
