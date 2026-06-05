import { Link } from 'react-router-dom';
import { FaCar, FaTruck, FaBus, FaCarSide } from 'react-icons/fa';
import { MdDirectionsCar, MdAirportShuttle } from 'react-icons/md';
import './CategorySection.css';

const categories = [
  { name: 'SUV', icon: <FaTruck />, description: 'Sport Utility Vehicles' },
  { name: 'Sedan', icon: <FaCar />, description: 'Classic Sedans' },
  { name: 'Pickup', icon: <FaTruck />, description: 'Pickup Trucks' },
  { name: 'Crossover', icon: <MdDirectionsCar />, description: 'Crossover Vehicles' },
  { name: 'Hatchback', icon: <FaCarSide />, description: 'Compact Hatchbacks' },
  { name: 'Van', icon: <MdAirportShuttle />, description: 'Vans & MPVs' },
];

const CategorySection = () => {
  return (
    <section className="categories section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Browse by <span>Body Type</span></h2>
        </div>
        <div className="categories__grid">
          {categories.map(cat => (
            <Link
              key={cat.name}
              to={`/vehicles?bodyType=${cat.name}`}
              className="category-card"
            >
              <span className="category-card__icon">{cat.icon}</span>
              <h3 className="category-card__name">{cat.name}</h3>
              <p className="category-card__desc">{cat.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
