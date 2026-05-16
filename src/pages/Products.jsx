import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import { PackageOpen, FlaskConical, Recycle, CheckCircle2 } from 'lucide-react';
import './Products.css';

const Products = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <div className="container page-container">
      <div className="products-intro-wrapper">
        <SectionHeading title="Engineered for Excellence" />
        <p className="products-intro-text">
          Gkar operates three highly specialized manufacturing divisions. Each unit is equipped with state-of-the-art machinery to deliver premium quality products that power industries across India.
        </p>
      </div>
      
      {/* DIVISION I */}
      <section id="carton-boxes" className="modern-product-card">
        <div className="product-visual">
          <img 
            src="/assets/carton_machinery.png" 
            alt="Corrugated box manufacturing machinery" 
          />
          <div className="product-icon-badge" style={{backgroundColor: '#F59E0B'}}>
            <PackageOpen size={32} color="white" />
          </div>
        </div>
        <div className="product-details">
          <div className="product-division-label" style={{color: '#F59E0B'}}>Division I</div>
          <h2 className="product-title">Carton Boxes</h2>
          <p className="product-description">
            We manufacture high-quality corrugated carton boxes for industrial and commercial applications. Our automated manufacturing unit in Karur supplies robust packaging solutions to leading electrical, pump, and industrial companies across Tamil Nadu.
          </p>
          <div className="product-features">
            <div className="feature-pill"><CheckCircle2 size={16} color="#F59E0B"/> Industrial Grade</div>
            <div className="feature-pill"><CheckCircle2 size={16} color="#F59E0B"/> Automated Production</div>
            <div className="feature-pill"><CheckCircle2 size={16} color="#F59E0B"/> Custom Sizing</div>
          </div>
        </div>
      </section>

      {/* DIVISION II */}
      <section id="size-gel" className="modern-product-card reverse">
        <div className="product-details">
          <div className="product-division-label" style={{color: '#8B5CF6'}}>Division II</div>
          <h2 className="product-title">Gum Products (SIZE GEL)</h2>
          <p className="product-description">
            Our gum products unit manufactures specialized industrial gum under our proprietary brand <strong>SIZE GEL</strong>. These essential chemical products serve the textile, paper, and allied industries with unmatched consistency.
          </p>
          <div className="product-list-wrapper">
            <h4 className="product-list-header">Key Products:</h4>
            <ul className="modern-product-list">
              <li><FlaskConical size={18} className="list-icon" style={{color: '#8B5CF6'}} /> Carboxy Methyl Cellulose (CMC)</li>
              <li><FlaskConical size={18} className="list-icon" style={{color: '#8B5CF6'}} /> Sodium Carboxy Methyl Starch</li>
              <li><FlaskConical size={18} className="list-icon" style={{color: '#8B5CF6'}} /> Modified Starch</li>
            </ul>
          </div>
        </div>
        <div className="product-visual">
          <img 
            src="/assets/gum_machinery.png" 
            alt="Gum/CMC manufacturing machinery" 
          />
          <div className="product-icon-badge" style={{backgroundColor: '#8B5CF6'}}>
            <FlaskConical size={32} color="white" />
          </div>
        </div>
      </section>

      {/* DIVISION III */}
      <section id="plastic-recycling" className="modern-product-card">
        <div className="product-visual">
          <img 
            src="/assets/plastic_recycling.png" 
            alt="Plastic recycling machinery" 
          />
          <div className="product-icon-badge" style={{backgroundColor: '#10B981'}}>
            <Recycle size={32} color="white" />
          </div>
        </div>
        <div className="product-details">
          <div className="product-division-label" style={{color: '#10B981'}}>Division III</div>
          <h2 className="product-title">Plastic Recycling</h2>
          <p className="product-description">
            Supporting a sustainable circular economy, our recycling division processes various plastics at our Pugalur unit. We contribute to India's green manufacturing goals while providing quality recycled materials to the market.
          </p>
          <div className="product-list-wrapper">
            <h4 className="product-list-header">Materials Processed:</h4>
            <ul className="modern-product-list">
              <li><Recycle size={18} className="list-icon" style={{color: '#10B981'}} /> LDPE & HDPE</li>
              <li><Recycle size={18} className="list-icon" style={{color: '#10B981'}} /> Polypropylene (PP)</li>
              <li><Recycle size={18} className="list-icon" style={{color: '#10B981'}} /> Raffia & PET Bottles</li>
            </ul>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Products;
