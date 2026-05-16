import { Link } from 'react-router-dom';
import { MapPin, ChevronRight } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/assets/logo.png" alt="Gkar Logo" className="footer-logo" />
            <h3>Gkar Exports (India) Pvt. Ltd.</h3>
            <h3>& Gkar (India) Pvt. Ltd.</h3>
            <p className="footer-tagline">You Have a Need, We Have the Solution</p>
          </div>
          
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/"><ChevronRight size={14} style={{display: 'inline', verticalAlign: 'middle', marginRight: '4px'}}/> Home</Link></li>
              <li><Link to="/about"><ChevronRight size={14} style={{display: 'inline', verticalAlign: 'middle', marginRight: '4px'}}/> About Us</Link></li>
              <li><Link to="/products"><ChevronRight size={14} style={{display: 'inline', verticalAlign: 'middle', marginRight: '4px'}}/> Products</Link></li>
              <li><Link to="/contact"><ChevronRight size={14} style={{display: 'inline', verticalAlign: 'middle', marginRight: '4px'}}/> Contact Us</Link></li>
            </ul>
          </div>
          
          <div className="footer-contact">
            <h4><MapPin size={18} style={{display: 'inline', marginRight: '6px', verticalAlign: 'text-bottom'}} /> Registered Office</h4>
            <p>
              34, Old Arugampalayam Road, N.S.K. Nagar,<br />
              Vengamedu PO, Karur Taluk & District - PIN 639006
            </p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Gkar Exports (India) Pvt. Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
