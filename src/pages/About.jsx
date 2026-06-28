import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Target, Heart, ShieldCheck, Award } from 'lucide-react';
import Hero from '../components/Hero';
import './About.css';

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us | Mr. Safety Driving School</title>
        <meta name="description" content="Learn about Mr. Safety Driving School's mission, philosophy, and our experienced professional driving instructors." />
      </Helmet>

      <Hero 
        title="About Mr. Safety Driving School"
        subtitle="Your trusted partner in road safety and driving excellence."
        bgImage="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop"
      />

      <section className="section-padding">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <h2>Our Story</h2>
              <p>
                Founded over a decade ago, Mr. Safety Driving School began with a simple mission: to create safer roads by producing better, more confident drivers. We recognized that passing the driving test is only the first step.
              </p>
              <p>
                Today, we are proud to be one of Australia's premier driving schools, having successfully trained thousands of students. Our approach goes beyond basic vehicle control to instill lifelong defensive driving habits.
              </p>
              
              <div className="mission-box">
                <Target size={32} className="text-secondary" />
                <h3>Our Mission</h3>
                <p>To deliver exceptional driver education that empowers individuals with the skills, knowledge, and confidence to navigate the roads safely for a lifetime.</p>
              </div>
            </div>
            
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1000&auto=format&fit=crop" alt="Driving Instructor and Student" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Our Teaching Philosophy</h2>
            <div className="section-divider"></div>
          </div>
          
          <div className="philosophy-grid">
            <div className="philosophy-card">
              <ShieldCheck size={40} className="text-secondary mb-4" />
              <h3>Safety First</h3>
              <p>We prioritize defensive driving techniques to prepare you for real-world scenarios, not just the test.</p>
            </div>
            <div className="philosophy-card">
              <Heart size={40} className="text-secondary mb-4" />
              <h3>Patience & Empathy</h3>
              <p>We understand that learning to drive can be stressful. Our instructors provide a calm, supportive environment.</p>
            </div>
            <div className="philosophy-card">
              <Award size={40} className="text-secondary mb-4" />
              <h3>Personalized Learning</h3>
              <p>Every student is different. We tailor our lesson plans to match your individual learning pace and style.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Meet Our Instructors</h2>
            <div className="section-divider"></div>
            <p className="section-subtitle">Fully qualified, experienced, and passionate about road safety.</p>
          </div>
          
          <div className="instructor-grid">
            <div className="instructor-card">
              <div className="instructor-image">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=500&auto=format&fit=crop" alt="Instructor John" />
              </div>
              <div className="instructor-info">
                <h3>John Smith</h3>
                <p className="text-secondary font-weight-bold">Senior Instructor</p>
                <p>15+ years experience. Specializes in defensive driving and nervous learners.</p>
              </div>
            </div>
            
            <div className="instructor-card">
              <div className="instructor-image">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=500&auto=format&fit=crop" alt="Instructor Sarah" />
              </div>
              <div className="instructor-info">
                <h3>Sarah Davis</h3>
                <p className="text-secondary font-weight-bold">Automatic Specialist</p>
                <p>8 years experience. Known for her patient approach and high first-time pass rate.</p>
              </div>
            </div>
            
            <div className="instructor-card">
              <div className="instructor-image">
                <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=500&auto=format&fit=crop" alt="Instructor Mike" />
              </div>
              <div className="instructor-info">
                <h3>Mike Wilson</h3>
                <p className="text-secondary font-weight-bold">Test Prep Expert</p>
                <p>Former driving examiner with insider knowledge on what it takes to pass.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
