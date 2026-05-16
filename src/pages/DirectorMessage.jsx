import SectionHeading from '../components/SectionHeading';
import './DirectorMessage.css';

const DirectorMessage = () => {
  return (
    <div className="container page-container position-relative">
      <SectionHeading title="Director's Message" largeWatermark={true} watermarkText="DIRECTOR'S MESSAGE" />
      
      <div className="director-grid">
        <div className="director-message-content">
          <p>
            "I welcome you on behalf of Gkar Exports (India) Pvt. Ltd. and Gkar (India) Pvt. Ltd. We established this company with a vision of becoming a trusted name in the packaging, gum products, and plastic recycling industry in India.
          </p>
          <p>
            At Gkar, we have always believed in serving our customers with the best quality and service possible. Over 25 years, we have grown steadily and now serve leading brands across PAN India, providing them with top-quality carton boxes, <strong className="text-accent">SIZE GEL</strong> gum products, and recycled plastics. Innovation in our services and approach is paramount - we regularly align ourselves with the best technology available.
          </p>
          <p>
            The four pillars of our company are: <strong>Innovation, Customer-first approach, Timely delivery, and Transparency.</strong>
          </p>
          <p>
            We look forward to growing together with all our customers and partners."
          </p>

          <div className="board-of-directors">
            <h3>Board of Directors</h3>
            <ul className="directors-list">
              <li><strong>Thiru A. Rajendran</strong> - Chairman, B.E.</li>
              <li><strong>Thiru S. Amsarani</strong> - Director (Retired Asst. Commissioner, GST)</li>
              <li><strong>Tmt. R. Gayathri</strong> - Director, B.A.</li>
              <li><strong>Tmt. R. Kanchana</strong> - Director, B.Tech.</li>
            </ul>
          </div>
        </div>

        <div className="director-profile">
          <div className="director-photo-container">
            <img 
              src="/assets/founder.png" 
              alt="Director" 
              className="director-photo"
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = "https://via.placeholder.com/500x600/CC0000/ffffff?text=Director+Photo+(Lady+in+Red+Saree)";
              }}
            />
          </div>
          <div className="director-caption">
            <p>Gkar Exports (India) Pvt. Ltd.</p>
            <p>Board of Directors</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DirectorMessage;
