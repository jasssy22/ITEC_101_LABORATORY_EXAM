import { useState, useEffect } from 'react';
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import testimonials from '../data/testimonials';
import './TestimonialSection.css';

const TestimonialSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent(c => (c + 1) % testimonials.length);

  return (
    <section className="testimonials section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">What Our <span>Customers</span> Say</h2>
        </div>

        <div className="testimonials__slider">
          <button className="testimonials__arrow" onClick={prev} aria-label="Previous">
            <FiChevronLeft />
          </button>

          <div className="testimonials__track">
            {testimonials.map((t, i) => (
              <div
                key={t.id}
                className={`testimonial-card glass-card ${i === current ? 'testimonial-card--active' : ''}`}
              >
                <div className="testimonial-card__stars">
                  {[...Array(5)].map((_, j) => (
                    <FiStar
                      key={j}
                      className={j < t.rating ? 'star--filled' : 'star--empty'}
                    />
                  ))}
                </div>
                <p className="testimonial-card__text">"{t.text}"</p>
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <span className="testimonial-card__name">{t.name}</span>
                    <span className="testimonial-card__date">{t.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="testimonials__arrow" onClick={next} aria-label="Next">
            <FiChevronRight />
          </button>
        </div>

        <div className="testimonials__dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonials__dot ${i === current ? 'testimonials__dot--active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
