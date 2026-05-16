import SectionHeading from '../components/SectionHeading';
import { Award, Map, Building2, Users } from 'lucide-react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="container page-container">
      <SectionHeading title="About Us" />
      
      <div className="about-modern-wrapper">
        <div className="about-visuals">
          <div className="about-main-image-container">
            <img 
              src="/assets/about_factory.png" 
              alt="Factory Operations" 
              className="about-main-image"
            />
          </div>
          <div className="about-stats-card">
            <div className="stat-number">25+</div>
            <div className="stat-text">Years of Manufacturing Excellence</div>
          </div>
        </div>

        <div className="about-content-modern">
          <div className="about-badge">Our Story</div>
          <h2 className="about-headline">Delivering Quality & Reliability Across India</h2>
          
          <p className="about-lead">
            Based in Karur, Tamil Nadu, <strong>Gkar Exports (India) Pvt. Ltd.</strong> and <strong>Gkar (India) Pvt. Ltd.</strong> are sister concerns operating as leading manufacturers and suppliers across three business verticals: Corrugated Carton Boxes, Gum Products (SIZE GEL brand), and Recycled Plastics.
          </p>

          <p className="about-desc">
            As one of the established manufacturing groups in the Karur district, we have built an excellent track record of product quality and customer satisfaction over 25 years. We are proudly registered with IIP Chennai, SICMA, MSME, ISO, and the Chamber of Commerce, Chennai.
          </p>

          <div className="about-features-grid">
            <div className="about-feature-item">
              <div className="feature-icon-wrapper icon-amber">
                <Building2 size={24} />
              </div>
              <div>
                <h4>1,00,000 Sq.Ft</h4>
                <p>Total Facility Space</p>
              </div>
            </div>
            
            <div className="about-feature-item">
              <div className="feature-icon-wrapper icon-emerald">
                <Map size={24} />
              </div>
              <div>
                <h4>PAN India</h4>
                <p>Service Reach</p>
              </div>
            </div>

            <div className="about-feature-item">
              <div className="feature-icon-wrapper icon-purple">
                <Users size={24} />
              </div>
              <div>
                <h4>Expert Team</h4>
                <p>Qualified Technocrats</p>
              </div>
            </div>

            <div className="about-feature-item">
              <div className="feature-icon-wrapper icon-sky">
                <Award size={24} />
              </div>
              <div>
                <h4>ISO Certified</h4>
                <p>Guaranteed Quality</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
