import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './ServiceCard.css';

const ServiceCard = ({ title, description, icon: Icon, duration, link = "/booking" }) => {
  return (
    <div className="service-card">
      <div className="service-icon-wrapper">
        <Icon size={32} className="service-icon" />
      </div>
      <h3 className="service-title">{title}</h3>
      <p className="service-desc">{description}</p>
      
      {duration && (
        <div className="service-duration">
          <span>Duration:</span> {duration}
        </div>
      )}
      
      <Link to={link} className="service-link">
        Book Lesson <ArrowRight size={16} />
      </Link>
    </div>
  );
};

export default ServiceCard;
