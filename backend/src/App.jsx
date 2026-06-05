import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import VehiclesPage from './pages/VehiclesPage';
import CarDetailPage from './pages/CarDetailPage';
import SellPage from './pages/SellPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AddEditCar from './pages/admin/AddEditCar';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/vehicles" element={<VehiclesPage />} />
          <Route path="/vehicles/:id" element={<CarDetailPage />} />
          <Route path="/sell" element={<SellPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Admin Routes */}
          {/* Admin Routes (Hidden) */}
          <Route path="/sharijah/login" element={<AdminLogin />} />
          <Route path="/sharijah/dashboard" element={<AdminDashboard />} />
          <Route path="/sharijah/cars/add" element={<AddEditCar />} />
          <Route path="/sharijah/cars/edit/:id" element={<AddEditCar />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
