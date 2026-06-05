import { Link } from 'react-router-dom';
import { FiArrowRight, FiTrendingUp } from 'react-icons/fi';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero__bg">
        <div className="hero__gradient" />
        <div className="hero__particles">
          {[...Array(6)].map((_, i) => (
            <div key={i} className={`hero__particle hero__particle--${i + 1}`} />
          ))}
        </div>
      </div>

      <div className="hero__content container">
        <div className="hero__badge animate-in">

        </div>

        <h1 className="hero__title animate-in">
          Find Your <span>Perfect</span> <br />
          Pre-Owned Car
        </h1>

        <p className="hero__subtitle animate-in">
          Browse our curated selection of quality secondhand vehicles.
          Buy, sell, or trade-in with confidence — transparent pricing, no hidden fees.
        </p>

        <div className="hero__actions animate-in">
          <Link to="/vehicles" className="btn btn-primary btn-lg">
            Browse Cars
            <FiArrowRight />
          </Link>
          <Link to="/sell" className="btn btn-outline btn-lg">
            Sell Your Car
          </Link>
        </div>


      </div>
    </section>
  );
};

export default HeroSection;
