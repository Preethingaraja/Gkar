import SectionHeading from '../components/SectionHeading';
import StatsBar from '../components/StatsBar';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content-left">
            <div className="hero-badge">Welcome to Gkar</div>
            <h1 className="hero-title-modern">
              Gkar Exports (India) Pvt. Ltd.<br />
              <span className="hero-ampersand-modern">&</span><br />
              Gkar (India) Pvt. Ltd.
            </h1>
            <p className="hero-tagline-modern">
              "You Have a Need, We Have the Solution"
            </p>
            <div className="hero-cta-group">
              <Link to="/products" className="btn-primary-modern">Explore Products</Link>
              <Link to="/contact" className="btn-outline-modern">Contact Us</Link>
            </div>
          </div>
          <div className="hero-content-right">
            <div className="hero-image-wrapper">
              <div className="hero-image-backdrop"></div>
              <img 
                 src="/assets/hero_machinery.png" 
                 alt="Corrugated Box Manufacturing Machinery" 
                 className="hero-image-modern"
               />
               <div className="hero-floating-card">
                 <div className="floating-stat">25+</div>
                 <div className="floating-label">Years of Excellence</div>
               </div>
            </div>
          </div>
        </div>
      </section>

      <StatsBar />

      <section className="container page-container">
        <div className="grid md-grid-cols-2 gap-8 home-intro-grid">
          <div>
            <SectionHeading title="Welcome to Gkar" />
            <p className="intro-text">
              Based in Karur, Tamil Nadu, we are leading manufacturers and suppliers across three business verticals: Corrugated Carton Boxes, Gum Products (SIZE GEL brand), and Recycled Plastics.
            </p>
            <p className="intro-text">
              With over 25 years of experience, we have built an excellent track record of product quality and customer satisfaction.
            </p>
            <div style={{ marginTop: '2rem' }}>
              <Link to="/about" className="btn">Read More About Us</Link>
            </div>
          </div>
          <div className="home-intro-image">
             <img 
               src="/assets/factory_interior.png" 
               alt="Factory Interior" 
               className="responsive-img"
               onError={(e) => {
                 e.target.onerror = null; 
                 e.target.src = "https://via.placeholder.com/600x400/8B0000/ffffff?text=Factory+Interior";
               }}
             />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
