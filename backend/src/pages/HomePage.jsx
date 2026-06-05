import { useCars } from '../hooks/useCars';
import HeroSection from '../components/HeroSection';
import FeaturedSlider from '../components/FeaturedSlider';
import CarGrid from '../components/CarGrid';
import CategorySection from '../components/CategorySection';
import OfferBanner from '../components/OfferBanner';

const HomePage = () => {
  const { cars, loading } = useCars();
  
  if (loading) return <div style={{ height: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Loading...</div>;

  const featuredCars = cars.filter(c => Number(c.featured) === 1).slice(0, 8);
  const saleCars = cars.filter(c => c.salePrice && c.salePrice < c.price).slice(0, 8);
  const newArrivals = cars.filter(c => Number(c.isNew) === 1).slice(0, 8);

  return (
    <>
      <HeroSection />
      {featuredCars.length > 0 && (
        <FeaturedSlider cars={featuredCars} />
      )}
      <OfferBanner />
      {saleCars.length > 0 && (
        <CarGrid
          title="Cars on"
          highlight="Sale"
          cars={saleCars}
          viewAllLink="/vehicles"
        />
      )}
      {newArrivals.length > 0 && (
        <CarGrid
          title="New"
          highlight="Arrivals"
          cars={newArrivals}
          viewAllLink="/vehicles"
        />
      )}
      <CategorySection />
    </>
  );
};

export default HomePage;

