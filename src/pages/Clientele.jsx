import SectionHeading from '../components/SectionHeading';
import { Building, MapPin, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Clientele.css';

const Clientele = () => {
  const clients = [
    { name: "Sharp Electrodes Pvt. Ltd.", location: "Coimbatore", sector: "Manufacturing" },
    { name: "Gayathri Pumps", location: "Coimbatore", sector: "Engineering" },
    { name: "FM Panel", location: "", sector: "Industrial" },
    { name: "Rajeswari Electricals", location: "", sector: "Electronics" },
    { name: "Yagava Panel", location: "", sector: "Industrial" },
    { name: "Jeyam Trading Corporation", location: "Coimbatore", sector: "Trading" },
    { name: "Renga Electrodes", location: "Trichy", sector: "Manufacturing" },
    { name: "Alpha Flux & Electrodes", location: "Pulivalam", sector: "Manufacturing" },
  ];

  const getSectorColorClass = (sector) => {
    switch (sector) {
      case 'Manufacturing': return 'client-amber';
      case 'Engineering': return 'client-emerald';
      case 'Industrial': return 'client-sky';
      case 'Electronics': return 'client-purple';
      case 'Trading': return 'client-rose';
      default: return 'client-sky';
    }
  };

  return (
    <div className="container page-container">
      <div className="client-header-wrapper">
        <SectionHeading title="Our Trusted Partners" />
        <p className="client-intro">
          Over the past 25+ years, we have built strong, enduring relationships with industry leaders across various sectors. Our commitment to quality has made us the preferred packaging and raw material partner for these esteemed organizations.
        </p>
      </div>
      
      <div className="modern-client-grid">
        {clients.map((client, index) => (
          <div key={index} className={`modern-client-card ${getSectorColorClass(client.sector)}`}>
            <div className="client-icon-wrapper">
              <Building size={24} />
            </div>
            <div className="client-info">
              <h3 className="client-name">{client.name}</h3>
              <div className="client-meta">
                <span className="client-sector">{client.sector}</span>
                {client.location !== "" && (
                  <span className="client-location">
                    <MapPin size={14} style={{display: 'inline', marginRight: '4px'}} />
                    {client.location}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="client-cta">
        <div className="client-cta-content">
          <div className="client-cta-text">
            <h2>Partner With Us</h2>
            <p>Join our growing network of satisfied corporate clients. Experience the benchmark of industrial excellence.</p>
          </div>
          <Link to="/contact" className="client-cta-btn">
            Get in Touch <ChevronRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Clientele;
