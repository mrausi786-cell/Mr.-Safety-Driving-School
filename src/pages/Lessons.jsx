import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Shield, MapPin, RefreshCw, AlertTriangle, Settings, Car, Heart } from 'lucide-react';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';

const Lessons = () => {
  const services = [
    {
      title: "Beginner Driving Lessons",
      description: "Perfect for those who have never driven before. We start with the basics in quiet streets and progressively build your skills and confidence.",
      icon: Shield,
      duration: "1-2 Hours"
    },
    {
      title: "Overseas License Conversion",
      description: "Familiarize yourself with Australian road rules and driving culture. We'll help you prepare for and pass the practical driving test.",
      icon: MapPin,
      duration: "1-2 Hours"
    },
    {
      title: "Refresher Driving Lessons",
      description: "Haven't driven in a while? Get back behind the wheel with an instructor who can help you regain your confidence safely.",
      icon: RefreshCw,
      duration: "1-2 Hours"
    },
    {
      title: "Test Preparation Lessons",
      description: "Focused preparation for your practical driving test, including mock tests along official routes.",
      icon: AlertTriangle,
      duration: "1 Hour + Test"
    },
    {
      title: "Defensive Driving Lessons",
      description: "Advanced techniques to anticipate dangerous situations, manage risks, and ensure lifelong safety on the road.",
      icon: Shield,
      duration: "2 Hours"
    },
    {
      title: "Automatic Driving Lessons",
      description: "Learn to drive in our modern, dual-controlled automatic vehicles for a smoother, less stressful experience.",
      icon: Car,
      duration: "1-2 Hours"
    },
    {
      title: "Nervous Driver Training",
      description: "Specialized coaching with highly empathetic instructors for individuals with driving anxiety or past trauma.",
      icon: Heart,
      duration: "1-2 Hours"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Driving Lessons | Mr. Safety Driving School</title>
        <meta name="description" content="Explore our range of driving lessons including beginner, automatic, defensive driving, and test preparation." />
      </Helmet>

      <Hero 
        title="Our Driving Lessons"
        subtitle="Comprehensive training programs tailored to your individual needs."
        bgImage="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1000&auto=format&fit=crop"
      />

      <section className="section-padding bg-light">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Programs Designed For Success</h2>
            <div className="section-divider"></div>
            <p className="section-subtitle">Whether you're starting from scratch or looking to polish your skills, we have the right program for you.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {services.map((service, index) => (
              <ServiceCard 
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
                duration={service.duration}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Lessons;
