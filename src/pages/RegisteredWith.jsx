import SectionHeading from '../components/SectionHeading';
import StatsBar from '../components/StatsBar';
import { BadgeCheck } from 'lucide-react';
import './RegisteredWith.css';

const RegisteredWith = () => {
  const registrations = [
    { name: "IIP - Indian Institute of Packaging, Chennai", id: "iip" },
    { name: "SICMA", id: "sicma" },
    { name: "MSME", id: "msme" },
    { name: "ISO Certified", id: "iso" },
    { name: "Chamber of Commerce, Chennai", id: "chamber" }
  ];

  return (
    <div className="registered-page">
      <div className="container page-container">
        <SectionHeading title="Registered With" />
        
        <div className="registrations-grid">
          {registrations.map((reg, index) => (
            <div key={index} className="registration-card">
              <div className="registration-logo-placeholder">
                <BadgeCheck size={40} color="var(--primary-heading)" style={{marginBottom: '0.5rem'}} />
                <span className="logo-text">{reg.id.toUpperCase()}</span>
              </div>
              <h3 className="registration-name">{reg.name}</h3>
            </div>
          ))}
        </div>
      </div>
      
      <StatsBar />
    </div>
  );
};

export default RegisteredWith;
