import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import Accordion from '../components/Accordion';

const FAQ = () => {
  const allFaqs = [
    {
      title: "How many lessons do I need to pass?",
      content: "The number of lessons depends on your previous experience, learning pace, and confidence level. Most beginners need between 10-20 professional lessons combined with private practice to pass the test."
    },
    {
      title: "Do you provide a car for the driving test?",
      content: "Yes! Our Test Package includes a pre-test warm-up lesson and the use of your instructor's modern, dual-controlled car for the actual driving test."
    },
    {
      title: "Are lessons available on weekends or after hours?",
      content: "Absolutely. We offer flexible scheduling including early mornings, evenings, and weekends to accommodate your busy lifestyle at no extra cost."
    },
    {
      title: "What areas do you service?",
      content: "We cover Dandenong and most surrounding suburbs in Melbourne. If you're unsure whether we cover your specific location, please give us a call or send an inquiry through our contact form."
    },
    {
      title: "Can overseas drivers book lessons?",
      content: "Yes, we specialize in helping international drivers convert their overseas licenses. We will familiarize you with local road rules and ensure you are ready for the practical driving test."
    },
    {
      title: "How much do lessons cost?",
      content: "Our standard 1-hour lesson is $80. However, we offer discounted packages when you book 5 or 10 lessons at once. Please visit our Pricing page for a full breakdown."
    },
    {
      title: "Do you offer automatic or manual lessons?",
      content: "Currently, we focus exclusively on automatic driving lessons. Automatic vehicles are easier to learn in, allowing you to focus more on road safety and awareness."
    },
    {
      title: "What is your cancellation policy?",
      content: "We require at least 24 hours' notice for any lesson cancellations or rescheduling. Cancellations made with less than 24 hours' notice may incur a cancellation fee."
    }
  ];

  return (
    <>
      <Helmet>
        <title>FAQ | Mr. Safety Driving School</title>
        <meta name="description" content="Frequently asked questions about our driving lessons, pricing, service areas, and test preparation." />
      </Helmet>

      <Hero 
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about learning to drive with us."
        bgImage="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop"
      />

      <section className="section-padding bg-light">
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="section-header text-center">
            <h2 className="section-title">Got Questions?</h2>
            <div className="section-divider"></div>
          </div>
          
          <Accordion items={allFaqs} />
        </div>
      </section>

      <section className="section-padding text-center">
        <div className="container">
          <h2>Still have questions?</h2>
          <p className="text-muted" style={{ margin: '1rem auto 2rem', maxWidth: '600px' }}>If you couldn't find the answer you were looking for, please don't hesitate to reach out to our friendly team.</p>
          <a href="/contact" className="btn btn-primary">Contact Us</a>
        </div>
      </section>
    </>
  );
};

export default FAQ;
