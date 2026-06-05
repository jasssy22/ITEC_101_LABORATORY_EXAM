import { Link } from 'react-router-dom';
import { FiTag } from 'react-icons/fi';
import { formatPrice } from '../data/cars';
import { createCarSlug } from '../utils/slugify';
import './CarCard.css';

const CarCard = ({ car }) => {
  const hasSale = car.salePrice && car.salePrice < car.price;

  return (
    <Link to={`/vehicles/${createCarSlug(car)}`} className="car-card">
      <div className="car-card__image-wrap">
        <img src={car.image} alt={car.name} className="car-card__image" loading="lazy" />
        <div className="car-card__badges">
          {Number(car.soldStatus) === 1 ? (
             <span className="badge badge-sale" style={{background: 'var(--accent)', color: '#fff'}}>SOLD</span>
          ) : (
            <>
              {hasSale && <span className="badge badge-sale"><FiTag /> Sale</span>}
              {Number(car.isNew) === 1 && <span className="badge badge-new">New Arrival</span>}
            </>
          )}
        </div>
      </div>

      <div className="car-card__body">
        <h3 className="car-card__name">{car.name}</h3>

        <div className="car-card__specs">
          <span>{car.transmission}</span>
          <span className="car-card__spec-dot">•</span>
          <span>{car.fuel}</span>
          <span className="car-card__spec-dot">•</span>
          <span>{car.mileage}</span>
        </div>

        <div className="car-card__price-row">
          <div className="car-card__prices">
            <span className="car-card__price">
              {formatPrice(hasSale ? car.salePrice : car.price)}
            </span>
            {hasSale && (
              <span className="car-card__price-old">{formatPrice(car.price)}</span>
            )}
          </div>
          <span className="car-card__year">{car.year}</span>
        </div>
      </div>
    </Link>
  );
};

export default CarCard;
