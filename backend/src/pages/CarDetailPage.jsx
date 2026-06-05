import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiPhone, FiMessageCircle, FiCalendar, FiSettings, FiDroplet, FiNavigation, FiUsers, FiChevronLeft, FiChevronRight, FiTag, FiBox } from 'react-icons/fi';
import { formatPrice } from '../data/cars';
import { useCars } from '../hooks/useCars';
import { createCarSlug } from '../utils/slugify';
import CarCard from '../components/CarCard';
import './CarDetailPage.css';

const CarDetailPage = () => {
  const { id } = useParams();
  const { cars, loading } = useCars();
  
  // Find car by slug, fallback to numeric ID
  const car = cars.find(c => createCarSlug(c) === id || c.id === Number(id));
  const [activeImage, setActiveImage] = useState(0);

  // Reset active image when navigating to a new car
  useEffect(() => {
    setActiveImage(0);
  }, [id]);

  const prevImage = (images) => setActiveImage(i => (i - 1 + images.length) % images.length);
  const nextImage = (images) => setActiveImage(i => (i + 1) % images.length);

  if (loading) return <div className="page-banner"><h1>Loading...</h1></div>;

  if (!car) {
    return (
      <div className="detail-not-found page-banner">
        <h1>Vehicle Not Found</h1>
        <p>The vehicle you're looking for doesn't exist.</p>
        <Link to="/vehicles" className="btn btn-primary" style={{ marginTop: 20 }}>
          Browse Vehicles
        </Link>
      </div>
    );
  }

  const hasSale = car.salePrice && car.salePrice < car.price;
  const relatedCars = cars
    .filter(c => c.id !== car.id && (c.bodyType === car.bodyType || c.brand === car.brand))
    .slice(0, 4);

  // Use the new images array, fallback to same image if not provided
  const images = car.images && car.images.length > 0 ? car.images : [car.image, car.image, car.image];

  return (
    <div className="detail-page">
      <div className="container" style={{ paddingTop: 100 }}>
        <Link to="/vehicles" className="detail-back">
          <FiArrowLeft /> Back to Vehicles
        </Link>

        <div className="detail-layout">
          {/* Gallery */}
          <div className="detail-gallery">
            <div className="detail-gallery__main">
              <img src={images[activeImage]} alt={car.name} />
              {hasSale && <span className="badge badge-sale detail-gallery__badge">Sale</span>}
              {car.isNew === 1 && <span className="badge badge-new detail-gallery__badge" style={{ left: hasSale ? 80 : 16 }}>New</span>}
              {images.length > 1 && (
                <>
                  <button className="gallery-arrow gallery-arrow--left" onClick={() => prevImage(images)} aria-label="Previous image">
                    <FiChevronLeft />
                  </button>
                  <button className="gallery-arrow gallery-arrow--right" onClick={() => nextImage(images)} aria-label="Next image">
                    <FiChevronRight />
                  </button>
                  <span className="gallery-counter">{activeImage + 1} / {images.length}</span>
                </>
              )}
            </div>
            <div className="detail-gallery__thumbs">
              {images.map((img, i) => (
                <button
                  key={i}
                  className={`detail-gallery__thumb ${i === activeImage ? 'detail-gallery__thumb--active' : ''}`}
                  onClick={() => setActiveImage(i)}
                >
                  <img src={img} alt={`${car.name} view ${i + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="detail-info">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <h1 className="detail-info__name">{car.name}</h1>
              {car.soldStatus === 1 && (
                <span className="badge" style={{ background: 'var(--accent)', color: 'white', fontSize: '1rem', padding: '6px 14px' }}>SOLD</span>
              )}
            </div>

            <div className="detail-info__price-row">
              <span className="detail-info__price">
                {formatPrice(hasSale ? car.salePrice : car.price)}
              </span>
              {hasSale && (
                <span className="detail-info__price-old">{formatPrice(car.price)}</span>
              )}
            </div>

            <div className="detail-specs glass-card">
              <div className="detail-spec">
                <FiCalendar className="detail-spec__icon" />
                <span className="detail-spec__label">Year</span>
                <span className="detail-spec__value">{car.year}</span>
              </div>
              <div className="detail-spec">
                <FiSettings className="detail-spec__icon" />
                <span className="detail-spec__label">Transmission</span>
                <span className="detail-spec__value">{car.transmission}</span>
              </div>
              <div className="detail-spec">
                <FiDroplet className="detail-spec__icon" />
                <span className="detail-spec__label">Fuel</span>
                <span className="detail-spec__value">{car.fuel}</span>
              </div>
              <div className="detail-spec">
                <FiNavigation className="detail-spec__icon" />
                <span className="detail-spec__label">Mileage</span>
                <span className="detail-spec__value">{car.mileage}</span>
              </div>
              <div className="detail-spec">
                <FiTag className="detail-spec__icon" />
                <span className="detail-spec__label">Brand</span>
                <span className="detail-spec__value">{car.brand}</span>
              </div>
              <div className="detail-spec">
                <FiBox className="detail-spec__icon" />
                <span className="detail-spec__label">Body Type</span>
                <span className="detail-spec__value">{car.bodyType}</span>
              </div>
              {car.seaters && (
                <div className="detail-spec" style={{ gridColumn: '1 / -1' }}>
                  <FiUsers className="detail-spec__icon" />
                  <span className="detail-spec__label">Seaters</span>
                  <span className="detail-spec__value">{car.seaters}-Seater</span>
                </div>
              )}
            </div>


          </div>
        </div>

        {/* Features & Upgrades & Condition Full Width */}
        {(car.features || car.upgrades || car.conditionDetails) && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '40px', marginBottom: '40px' }}>
            
            {car.conditionDetails && (
              <div className="detail-features glass-card" style={{ padding: '1.5rem', height: '100%' }}>
                <h3 style={{ color: 'var(--accent)', marginBottom: '1rem', fontSize: '1.2rem' }}>🔍 Condition Details</h3>
                <ul style={{ paddingLeft: '1.2rem', margin: 0, color: 'var(--text-light)', lineHeight: '1.8', listStyleType: 'disc' }}>
                  {car.conditionDetails.split('\n').filter(f => f.trim() !== '').map((detail, i) => {
                    const text = detail.trim().replace(/^[•\-\*]\s*/, '');
                    return <li key={i} style={{ marginBottom: '0.5rem' }}>{text}</li>;
                  })}
                </ul>
              </div>
            )}
            {car.features && (
              <div className="detail-features glass-card" style={{ padding: '1.5rem', height: '100%' }}>
                <h3 style={{ color: 'var(--accent)', marginBottom: '1rem', fontSize: '1.2rem' }}>✨ Features</h3>
                <ul style={{ paddingLeft: '1.2rem', margin: 0, color: 'var(--text-light)', lineHeight: '1.8', listStyleType: 'disc' }}>
                  {car.features.split('\n').filter(f => f.trim() !== '').map((feature, i) => {
                    const text = feature.trim().replace(/^[•\-\*]\s*/, '');
                    return <li key={i} style={{ marginBottom: '0.5rem' }}>{text}</li>;
                  })}
                </ul>
              </div>
            )}

            {car.upgrades && (
              <div className="detail-features glass-card" style={{ padding: '1.5rem', height: '100%' }}>
                <h3 style={{ color: 'var(--accent)', marginBottom: '1rem', fontSize: '1.2rem' }}>🔧 Upgrades / Extras</h3>
                <ul style={{ paddingLeft: '1.2rem', margin: 0, color: 'var(--text-light)', lineHeight: '1.8', listStyleType: 'disc' }}>
                  {car.upgrades.split('\n').filter(u => u.trim() !== '').map((upgrade, i) => {
                    const text = upgrade.trim().replace(/^[•\-\*]\s*/, '');
                    return <li key={i} style={{ marginBottom: '0.5rem' }}>{text}</li>;
                  })}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Action Buttons Centered Below */}
        <div style={{ display: 'flex', justifyContent: 'center', maxWidth: '600px', margin: '0 auto 60px auto' }}>
          <div className="detail-actions" style={{ width: '100%' }}>
            <a href="tel:+639123456789" className={`btn btn-primary btn-lg ${car.soldStatus === 1 ? 'disabled-btn' : ''}`} id="inquire-btn" style={car.soldStatus === 1 ? { pointerEvents: 'none', opacity: 0.5 } : {}}>
              <FiPhone /> {car.soldStatus === 1 ? 'Unavailable' : 'Inquire Now'}
            </a>
            <Link to="/contact" state={{ carName: `${car.year} ${car.brand} ${car.name}` }} className="btn btn-outline btn-lg">
              <FiMessageCircle /> Send Message
            </Link>
          </div>
        </div>
        {/* Related Cars */}
        {relatedCars.length > 0 && (
          <section className="detail-related section">
            <h2 className="section-title">You May Also <span>Like</span></h2>
            <div className="car-grid" style={{ marginTop: 30 }}>
              {relatedCars.map(c => (
                <CarCard key={c.id} car={c} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default CarDetailPage;
