import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo-container">
          <Link to="/" className="logo-link">
            <img src="/assets/logo.png" alt="GKAR Logo" className="logo-img" />
          </Link>
          <span className="logo-tagline">You Have a Need, We Have the Solution</span>
        </div>

        <nav className="desktop-nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/about" className="nav-link">About Us</Link>
          <div 
            className="dropdown"
            onMouseEnter={() => setIsProductsDropdownOpen(true)}
            onMouseLeave={() => setIsProductsDropdownOpen(false)}
          >
            <Link to="/products" className="nav-link dropdown-toggle">
              Products <ChevronDown size={16} />
            </Link>
            {isProductsDropdownOpen && (
              <div className="dropdown-menu">
                <Link to="/products#carton-boxes" className="dropdown-item">Carton Boxes</Link>
                <Link to="/products#size-gel" className="dropdown-item">SIZE GEL Gum Products</Link>
                <Link to="/products#plastic-recycling" className="dropdown-item">Plastic Recycling</Link>
              </div>
            )}
          </div>
          <Link to="/director" className="nav-link">Directors</Link>
          <Link to="/clientele" className="nav-link">Clients</Link>
          <Link to="/gallery" className="nav-link">Gallery</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
        </nav>

        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-nav">
          <Link to="/" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/about" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>
          <div className="mobile-dropdown">
            <span className="mobile-nav-link">Products</span>
            <div className="mobile-dropdown-items">
              <Link to="/products#carton-boxes" className="mobile-dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>Carton Boxes</Link>
              <Link to="/products#size-gel" className="mobile-dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>SIZE GEL Gum</Link>
              <Link to="/products#plastic-recycling" className="mobile-dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>Plastic Recycling</Link>
            </div>
          </div>
          <Link to="/director" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Directors</Link>
          <Link to="/clientele" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Clients</Link>
          <Link to="/gallery" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Gallery</Link>
          <Link to="/contact" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
        </div>
      )}
    </header>
  );
};

export default Header;
