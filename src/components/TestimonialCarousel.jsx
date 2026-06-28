import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import './TestimonialCarousel.css';

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    text: "Mr. Safety Driving School helped me pass my test on the first try! My instructor was incredibly patient and made me feel so comfortable behind the wheel.",
    rating: 5,
    role: "First-time Driver"
  },
  {
    id: 2,
    name: "David Chen",
    text: "I converted my overseas license with their help. They pointed out all the bad habits I didn't know I had. Highly recommended for anyone needing a refresher.",
    rating: 5,
    role: "Overseas License Conversion"
  },
  {
    id: 3,
    name: "Emma Wilson",
    text: "I used to have severe driving anxiety, but the nervous driver program here changed everything. I can now drive on the highway with full confidence.",
    rating: 5,
    role: "Nervous Driver Program"
  }
];

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextTestimonial();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <div className="testimonial-carousel">
      <div className="carousel-container">
        <button className="carousel-btn prev" onClick={prevTestimonial} aria-label="Previous testimonial">
          <ChevronLeft size={24} />
        </button>
        
        <div className="testimonial-content">
          <Quote size={48} className="quote-icon" />
          <div className="stars">
            {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
              <Star key={i} size={20} className="star-icon" fill="currentColor" />
            ))}
          </div>
          <p className="testimonial-text">"{testimonials[currentIndex].text}"</p>
          <h4 className="testimonial-name">{testimonials[currentIndex].name}</h4>
          <span className="testimonial-role">{testimonials[currentIndex].role}</span>
        </div>
        
        <button className="carousel-btn next" onClick={nextTestimonial} aria-label="Next testimonial">
          <ChevronRight size={24} />
        </button>
      </div>
      
      <div className="carousel-dots">
        {testimonials.map((_, index) => (
          <button 
            key={index} 
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialCarousel;
