import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiSearch, FiFilter, FiX } from 'react-icons/fi';
import { formatPrice } from '../data/cars';
import { useCars } from '../hooks/useCars';
import CarCard from '../components/CarCard';
import './VehiclesPage.css';

const VehiclesPage = () => {
  const [searchParams] = useSearchParams();
  const initialBodyType = searchParams.get('bodyType') || '';
  const { cars, loading } = useCars();

  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('');
  const [bodyType, setBodyType] = useState(initialBodyType);
  const [transmission, setTransmission] = useState('');
  const [sort, setSort] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const urlBodyType = searchParams.get('bodyType');
    if (urlBodyType) {
      setBodyType(urlBodyType);
    }
  }, [searchParams]);

  const availableBrands = useMemo(() => [...new Set(cars.map(c => c.brand))].sort(), [cars]);
  const availableBodyTypes = useMemo(() => [...new Set(cars.map(c => c.bodyType))].sort(), [cars]);

  const filteredCars = useMemo(() => {
    let result = [...cars];

    if (search) {
      result = result.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.brand.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (brand) result = result.filter(c => c.brand === brand);
    if (bodyType) result = result.filter(c => c.bodyType === bodyType);
    if (transmission) result = result.filter(c => c.transmission === transmission);

    switch (sort) {
      case 'price-low':
        result.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
        break;
      case 'price-high':
        result.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
        break;
      case 'newest':
        result.sort((a, b) => b.year - a.year);
        break;
      case 'oldest':
        result.sort((a, b) => a.year - b.year);
        break;
    }

    return result;
  }, [cars, search, brand, bodyType, transmission, sort]);

  const clearFilters = () => {
    setSearch('');
    setBrand('');
    setBodyType('');
    setTransmission('');
  };

  const activeFilterCount = [brand, bodyType, transmission].filter(Boolean).length;

  if (loading) {
    return (
      <div className="vehicles-page">
         <div className="page-banner">
            <h1>Our <span style={{ color: 'var(--accent)' }}>Vehicles</span></h1>
            <p>Loading our collection...</p>
          </div>
      </div>
    );
  }

  return (
    <div className="vehicles-page">
      <div className="page-banner">
        <h1>Our <span style={{ color: 'var(--accent)' }}>Vehicles</span></h1>
        <p>Browse our full collection of quality pre-owned cars</p>
      </div>

      <div className="container section">
        {/* Search & Controls */}
        <div className="vehicles-controls">
          <div className="vehicles-search">
            <FiSearch className="vehicles-search__icon" />
            <input
              type="text"
              placeholder="Search by name or brand..."
              className="vehicles-search__input"
              value={search}
              onChange={e => setSearch(e.target.value)}
              id="vehicle-search"
            />
          </div>

          <div className="vehicles-controls__right">
            <select
              className="vehicles-sort form-select"
              value={sort}
              onChange={e => setSort(e.target.value)}
              id="vehicle-sort"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>

            <button
              className={`vehicles-filter-btn btn btn-secondary ${showFilters ? 'active' : ''}`}
              onClick={() => setShowFilters(!showFilters)}
              id="toggle-filters"
            >
              <FiFilter />
              Filters
              {activeFilterCount > 0 && (
                <span className="vehicles-filter-count">{activeFilterCount}</span>
              )}
            </button>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="vehicles-filters glass-card animate-in">
            <div className="vehicles-filters__grid">
              <div className="form-group">
                <label className="form-label">Brand</label>
                <select
                  className="form-select"
                  value={brand}
                  onChange={e => setBrand(e.target.value)}
                  id="filter-brand"
                >
                  <option value="">All Brands</option>
                  {availableBrands.map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Body Type</label>
                <select
                  className="form-select"
                  value={bodyType}
                  onChange={e => setBodyType(e.target.value)}
                  id="filter-body-type"
                >
                  <option value="">All Body Types</option>
                  {availableBodyTypes.map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Transmission</label>
                <select
                  className="form-select"
                  value={transmission}
                  onChange={e => setTransmission(e.target.value)}
                  id="filter-transmission"
                >
                  <option value="">All Transmissions</option>
                  <option value="Automatic">Automatic</option>
                  <option value="Manual">Manual</option>
                </select>
              </div>
            </div>

            {activeFilterCount > 0 && (
              <button className="vehicles-clear-btn" onClick={clearFilters}>
                <FiX /> Clear All Filters
              </button>
            )}
          </div>
        )}

        {/* Results */}
        <div className="vehicles-results">
          <p className="vehicles-results__count">
            Showing <strong>{filteredCars.length}</strong> vehicle{filteredCars.length !== 1 ? 's' : ''}
          </p>
          {filteredCars.length > 0 ? (
            <div className="car-grid">
              {filteredCars.map(car => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="vehicles-empty">
              <p>No vehicles found matching your criteria.</p>
              <button className="btn btn-primary" onClick={clearFilters}>Clear Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VehiclesPage;
