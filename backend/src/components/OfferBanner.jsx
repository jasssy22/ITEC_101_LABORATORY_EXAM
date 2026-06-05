import { Link } from 'react-router-dom';
import { FiDollarSign, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import './OfferBanner.css';

const perks = [
  'Name your price on any vehicle',
  'No obligations — just an offer',
  'We respond within 24 hours',
];

const OfferBanner = () => (
  <section className="offer-banner">
    <div className="offer-banner__glow" />
    <div className="container offer-banner__inner">
      <div className="offer-banner__left">
        <div>
          <h2 className="offer-banner__title">
            Think the price is too high?<br />
            <span>Make Your Own Offer.</span>
          </h2>
          <p className="offer-banner__desc">
            Open any car listing and hit <strong>"Make an Offer"</strong> — submit your price
            and we'll get back to you directly. Simple, fast, and no pressure.
          </p>
          <ul className="offer-banner__perks">
            {perks.map((p, i) => (
              <li key={i}>
                <FiCheckCircle className="offer-banner__check" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="offer-banner__right">
        <Link to="/vehicles" className="btn offer-banner__btn">
          Browse Cars &amp; Make an Offer <FiArrowRight />
        </Link>
        <p className="offer-banner__note">Available on every active listing</p>
      </div>
    </div>
  </section>
);

export default OfferBanner;
