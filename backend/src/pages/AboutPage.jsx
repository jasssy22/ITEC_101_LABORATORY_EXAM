import { FiAward, FiShield, FiHeart, FiUsers } from 'react-icons/fi';
import './AboutPage.css';

const values = [
  { icon: <FiShield />, title: 'Trust & Transparency', desc: 'Every vehicle undergoes rigorous inspection. No hidden fees, no surprises.' },
  { icon: <FiAward />, title: 'Quality Guaranteed', desc: 'We handpick only the best pre-owned vehicles for our showroom.' },
  { icon: <FiHeart />, title: 'Customer First', desc: 'Your satisfaction is our priority. We go above and beyond for every client.' },
  { icon: <FiUsers />, title: 'Expert Team', desc: 'Our experienced team helps you find the perfect vehicle within your budget.' },
];

const AboutPage = () => {
  return (
    <div className="about-page">
      <div className="page-banner">
        <h1>About <span style={{ color: 'var(--accent)' }}>NTcars</span></h1>
        <p>Your trusted partner in finding the perfect pre-owned vehicle</p>
      </div>

      <div className="container section">
        {/* Story */}
        <div className="about-story">
          <div className="about-story__content">
            <h2 className="section-title">Our <span>Story</span></h2>
            <p>
              Founded with a simple mission — to make buying and selling pre-owned cars
              a seamless, trustworthy experience. We believe everyone deserves a quality
              vehicle at a fair price, backed by honest service and complete transparency.
            </p>
            <p>
              Over the years, we've built a reputation as one of the most trusted used car
              dealers in Metro Manila. Our team of automotive experts carefully inspects
              every vehicle to ensure it meets our high standards before it reaches our showroom.
            </p>
          </div>

        </div>



        {/* Values */}
        <div className="about-values">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 40 }}>
            Our <span>Values</span>
          </h2>
          <div className="about-values__grid">
            {values.map((v, i) => (
              <div key={i} className="about-value glass-card">
                <div className="about-value__icon">{v.icon}</div>
                <h3 className="about-value__title">{v.title}</h3>
                <p className="about-value__desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
