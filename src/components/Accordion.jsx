import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import './Accordion.css';

const AccordionItem = ({ title, content, isOpen, onClick }) => {
  return (
    <div className={`accordion-item ${isOpen ? 'open' : ''}`}>
      <button className="accordion-header" onClick={onClick} aria-expanded={isOpen}>
        <span className="accordion-title">{title}</span>
        {isOpen ? <ChevronUp size={20} className="accordion-icon" /> : <ChevronDown size={20} className="accordion-icon" />}
      </button>
      <div className="accordion-content-wrapper" style={{ maxHeight: isOpen ? '500px' : '0' }}>
        <div className="accordion-content">
          {content}
        </div>
      </div>
    </div>
  );
};

const Accordion = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(0);

  const handleItemClick = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className="accordion">
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          content={item.content}
          isOpen={openIndex === index}
          onClick={() => handleItemClick(index)}
        />
      ))}
    </div>
  );
};

export default Accordion;
