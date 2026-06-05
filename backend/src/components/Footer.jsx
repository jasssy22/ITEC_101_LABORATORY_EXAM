import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin, FiFacebook, FiInstagram } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      {/* CTA Banner */}
      <div className="footer__cta">
        <div className="container">
          <div className="footer__cta-inner">
            <div>
              <h2 className="footer__cta-title">Ready to find your dream car?</h2>
              <p className="footer__cta-text">Browse our collection or sell your vehicle today.</p>
            </div>
            <div className="footer__cta-actions">
              <Link to="/vehicles" className="btn btn-primary">Browse Cars</Link>
              <Link to="/sell" className="btn btn-outline">Sell Your Car</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="footer__main">
        <div className="container">
          <div className="footer__grid">
            {/* Brand */}
            <div className="footer__col footer__brand">
              <Link to="/" className="footer__logo">
                <span></span> NT<span className="footer__logo-accent">cars</span>
              </Link>
              <p className="footer__brand-text">
                Your trusted destination for quality pre-owned vehicles.
                Buy, sell, or trade-in with confidence.
              </p>
              <div className="footer__socials">
                <a href="https://www.facebook.com/profile.php?id=61589268217584" className="footer__social" aria-label="Facebook"><FiFacebook /></a>
                <a href="#" className="footer__social" aria-label="Instagram"><FiInstagram /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer__col">
              <h4 className="footer__col-title">Quick Links</h4>
              <ul className="footer__links">
                <li><Link to="/vehicles">Our Vehicles</Link></li>
                <li><Link to="/sell">Sell / Trade-In</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            {/* Body Types */}
            <div className="footer__col">
              <h4 className="footer__col-title">Body Types</h4>
              <ul className="footer__links">
                <li><Link to="/vehicles?bodyType=SUV">SUV</Link></li>
                <li><Link to="/vehicles?bodyType=Sedan">Sedan</Link></li>
                <li><Link to="/vehicles?bodyType=Pickup">Pickup</Link></li>
                <li><Link to="/vehicles?bodyType=Crossover">Crossover</Link></li>
                <li><Link to="/vehicles?bodyType=Hatchback">Hatchback</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div className="footer__col">
              <h4 className="footer__col-title">Contact Us</h4>
              <ul className="footer__contact">
                <li>
                  <FiPhone className="footer__contact-icon" />
                  <span>+63 981 470 6628</span>
                </li>
                <li>
                  <FiMail className="footer__contact-icon" />
                  <span>victoriapanganiban8@gmail.com</span>
                </li>
                <li>
                  <FiMapPin className="footer__contact-icon" />
                  <span>Cavite  , Philippines</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer__bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} NTcars. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
