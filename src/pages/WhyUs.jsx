import SectionHeading from '../components/SectionHeading';
import { Microscope, Settings, Factory, Award, Truck } from 'lucide-react';
import './WhyUs.css';

const WhyUs = () => {
  const features = [
    { icon: <Microscope size={40} />, title: "Innovation & Research" },
    { icon: <Settings size={40} />, title: "Automated Plant" },
    { icon: <Factory size={40} />, title: "In-house Facilities" },
    { icon: <Award size={40} />, title: "Quality Products" },
    { icon: <Truck size={40} />, title: "Timely Delivery" },
  ];

  return (
    <div className="container page-container">
      <SectionHeading title="Why Us?" />
      
      <div className="why-us-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-tile">
            <div className="feature-bg"></div>
            <div className="feature-overlay"></div>
            <div className="feature-content">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyUs;
