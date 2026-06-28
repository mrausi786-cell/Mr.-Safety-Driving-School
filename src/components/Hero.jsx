import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './Hero.css';

const Hero = ({ 
  title, 
  subtitle, 
  bgImage = "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1000&auto=format&fit=crop", 
  showButtons = false 
}) => {
  return (
    <section 
      className="hero" 
      style={{ backgroundImage: `linear-gradient(rgba(10, 25, 47, 0.75), rgba(10, 25, 47, 0.85)), url(${bgImage})` }}
    >
      <div className="container hero-container animate-fade-in">
        <h1 className="hero-title stagger-1">{title}</h1>
        <p className="hero-subtitle stagger-2">{subtitle}</p>
        
        {showButtons && (
          <div className="hero-buttons stagger-3">
            <Link to="/booking" className="btn btn-primary">
              Book Now <ChevronRight size={20} />
            </Link>
            <a href="tel:0410394248" className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>
              Call Now
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
