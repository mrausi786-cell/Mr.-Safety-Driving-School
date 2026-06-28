import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import './PricingCard.css';

const PricingCard = ({ title, price, features, isPopular, link = "/booking" }) => {
  return (
    <div className={`pricing-card ${isPopular ? 'popular' : ''}`}>
      {isPopular && <div className="popular-badge">Most Popular</div>}
      
      <div className="pricing-header">
        <h3 className="pricing-title">{title}</h3>
        <div className="pricing-price">
          <span className="currency">$</span>
          <span className="amount">{price}</span>
        </div>
      </div>
      
      <ul className="pricing-features">
        {features.map((feature, index) => (
          <li key={index}>
            <Check size={18} className="feature-icon" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      
      <Link to={link} className={`btn ${isPopular ? 'btn-primary' : 'btn-outline'} w-100`}>
        Choose Package
      </Link>
    </div>
  );
};

export default PricingCard;
