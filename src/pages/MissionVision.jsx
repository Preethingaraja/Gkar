import SectionHeading from '../components/SectionHeading';
import './MissionVision.css';

const MissionVision = () => {
  return (
    <div className="container page-container">
      <div className="mission-vision-grid">
        <div className="mv-section">
          <SectionHeading title="Mission" />
          <div className="mv-content">
            <p>
              "To deliver on time, quality products that meet our customer's expectations. To identify and adopt new trends and modern technology to manufacture high-quality packaging materials, gum products, and recycled plastics - thereby offering a highly customized solution for YOU."
            </p>
          </div>
        </div>

        <div className="mv-section">
          <SectionHeading title="Vision" />
          <div className="mv-content">
            <p>
              "To be the leading company in South India providing our customers with value-added custom solutions. We have the experience and capabilities to meet the unique packaging, gum, and recycling needs of our valued customers and create solutions that work!"
            </p>
          </div>
        </div>
      </div>

      <div className="mv-images-grid">
        <div className="mv-image-card">
          <img 
            src="https://placehold.co/400x300/0F172A/ffffff?text=Direction+Sign" 
            alt="Vision and Mission Direction" 
          />
        </div>
        <div className="mv-image-card">
          <img 
            src="https://placehold.co/400x300/0284C7/ffffff?text=Team+Achievement" 
            alt="Target achievement team" 
          />
        </div>
        <div className="mv-image-card">
          <img 
            src="https://placehold.co/400x300/38BDF8/ffffff?text=Leadership+Compass" 
            alt="Compass leadership" 
          />
        </div>
      </div>
    </div>
  );
};

export default MissionVision;
