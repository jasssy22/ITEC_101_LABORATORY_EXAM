import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import CarCard from './CarCard';
import './CarGrid.css';

const CarGrid = ({ title, highlight, cars, viewAllLink }) => {
  return (
    <section className="car-grid-section section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            {title} {highlight && <span>{highlight}</span>}
          </h2>
          {viewAllLink && (
            <Link to={viewAllLink} className="view-all-link">
              View All <FiArrowRight />
            </Link>
          )}
        </div>
        <div className="car-grid">
          {cars.map(car => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CarGrid;
