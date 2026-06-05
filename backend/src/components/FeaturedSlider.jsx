import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { formatPrice } from '../data/cars';
import { createCarSlug } from '../utils/slugify';
import './FeaturedSlider.css';

const FeaturedSlider = ({ cars }) => {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = useCallback((index) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent(index);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  const prev = () => goTo((current - 1 + cars.length) % cars.length);
  const next = useCallback(() => goTo((current + 1) % cars.length), [current, cars.length, goTo]);

  // Auto-advance every 4 seconds
  useEffect(() => {
    if (cars.length <= 1) return;
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next, cars.length]);

  if (!cars.length) return null;

  const car = cars[current];
  const hasSale = car.salePrice && Number(car.salePrice) < Number(car.price);

  return (
    <section className="featured-slider section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured <span>Vehicles</span></h2>
        </div>

        <div className="fslider">
          {/* Main Slide */}
          <div className="fslider__slide" key={car.id}>
            <div className="fslider__image-wrap">
              <img
                src={car.image || (Array.isArray(car.images) && car.images[0])}
                alt={car.name}
                className="fslider__image"
              />
              <div className="fslider__image-overlay" />
              {hasSale && <span className="badge badge-sale fslider__badge">Sale</span>}
              {Number(car.isNew) === 1 && (
                <span className="badge badge-new fslider__badge" style={{ left: hasSale ? 90 : 16 }}>New</span>
              )}
            </div>

            <div className="fslider__info glass-card">
              <p className="fslider__brand">{car.brand} · {car.bodyType}</p>
              <h3 className="fslider__name">{car.name}</h3>
              <div className="fslider__price-row">
                <span className="fslider__price">
                  {formatPrice(hasSale ? car.salePrice : car.price)}
                </span>
                {hasSale && (
                  <span className="fslider__price-old">{formatPrice(car.price)}</span>
                )}
              </div>
              <div className="fslider__specs">
                <span>{car.year}</span>
                <span>·</span>
                <span>{car.transmission}</span>
                <span>·</span>
                <span>{car.fuel}</span>
                {car.mileage && <><span>·</span><span>{car.mileage}</span></>}
              </div>
              <Link to={`/vehicles/${createCarSlug(car)}`} className="btn btn-primary fslider__btn">
                View Details →
              </Link>
            </div>
          </div>

          {/* Arrow Controls */}
          {cars.length > 1 && (
            <>
              <button className="fslider__arrow fslider__arrow--left" onClick={prev} aria-label="Previous">
                <FiChevronLeft />
              </button>
              <button className="fslider__arrow fslider__arrow--right" onClick={next} aria-label="Next">
                <FiChevronRight />
              </button>
            </>
          )}

          {/* Dot Indicators */}
          {cars.length > 1 && (
            <div className="fslider__dots">
              {cars.map((_, i) => (
                <button
                  key={i}
                  className={`fslider__dot ${i === current ? 'fslider__dot--active' : ''}`}
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSlider;
