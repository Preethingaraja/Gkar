import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { MapPin, PhoneCall, MessageSquare, Building2, Map } from 'lucide-react';
import './ContactUs.css';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const phoneNumber = "919080241236";
    const text = `New Enquiry from Website:%0A%0A*Name:* ${formData.name}%0A*Company:* ${formData.company}%0A*Email:* ${formData.email}%0A*Message:* ${formData.message}`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="contact-page-wrapper">
      {/* Premium Hero Section */}
      <div className="contact-hero">
        <div className="container">
          <SectionHeading title="Contact Us" />
          <div className="contact-hero-content">
            <h1>Gkar Exports (India) Pvt. Ltd.</h1>
            <h2 className="text-accent">& Gkar (India) Pvt. Ltd.</h2>
            <p className="contact-hero-subtitle">
              We are always ready to assist you. Reach out to us for premium packaging, gum products, and plastic recycling solutions.
            </p>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="contact-grid-modern">
          {/* Form Side (Left) */}
          <div className="contact-form-container">
            <div className="premium-form-card">
              <div className="form-header">
                <h3>Send an Enquiry</h3>
                <p>Fill out the details below and our team will get back to you instantly via WhatsApp.</p>
              </div>
              
              <form onSubmit={handleWhatsAppSubmit} className="enquiry-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input type="text" id="name" name="name" required value={formData.name} onChange={handleInputChange} placeholder="John Doe" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="company">Company</label>
                    <input type="text" id="company" name="company" value={formData.company} onChange={handleInputChange} placeholder="Your Company" />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="john@example.com" />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Your Message *</label>
                  <textarea id="message" name="message" required rows="5" value={formData.message} onChange={handleInputChange} placeholder="How can we help you today?"></textarea>
                </div>
                
                <button type="submit" className="whatsapp-submit-btn">
                  <MessageSquare size={20} /> Send via WhatsApp
                </button>
              </form>
            </div>
          </div>

          {/* Info Side (Right) */}
          <div className="contact-info-container">
            <div className="info-card primary-contact">
              <div className="icon-box whatsapp-box">
                <PhoneCall size={28} color="white" />
              </div>
              <div className="info-content">
                <h4>Direct Contact</h4>
                <p className="highlight-text">+91 90802 41236</p>
                <span className="sub-label">Available for Calls & WhatsApp</span>
              </div>
            </div>

            <div className="locations-wrapper">
              <h3 className="locations-title"><Map size={20} /> Our Locations</h3>
              
              <div className="location-card">
                <div className="location-icon head-office">
                  <Building2 size={20} />
                </div>
                <div className="location-details">
                  <h5>Registered / Head Office</h5>
                  <p>34, Old Arugampalayam Road, N.S.K. Nagar,</p>
                  <p>Vengamedu PO, Karur Taluk & District</p>
                  <span className="pin-badge">PIN 639006</span>
                </div>
              </div>

              <div className="location-card">
                <div className="location-icon unit-1">
                  <MapPin size={20} />
                </div>
                <div className="location-details">
                  <h5>Gum Products - Unit I</h5>
                  <p>2/2, Panchamadevi Road, Minnampalli PO,</p>
                  <p>Karur District</p>
                  <span className="pin-badge">PIN 639116</span>
                </div>
              </div>

              <div className="location-card">
                <div className="location-icon unit-2">
                  <MapPin size={20} />
                </div>
                <div className="location-details">
                  <h5>Carton Box & Plastics - Unit II</h5>
                  <p>SF 534/C, Attur-Thalavappalayam Main Road, Melorathai,</p>
                  <p>Punchai, Thottakurichi PO, Pugalur Taluk,</p>
                  <span className="pin-badge">PIN 939113</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Width Map Section */}
      <div className="map-section-premium">
        <div className="container">
          <div className="map-wrapper">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125324.96590216701!2d77.98661633519803!3d10.957591782294109!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baafa6522c7a371%3A0xc3fce60dd6fb8db0!2sKarur%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1701000000000!5m2!1sen!2sin" 
              width="100%" 
              height="300" 
              style={{border: 0}} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map Karur"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
