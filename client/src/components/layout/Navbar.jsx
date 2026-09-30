import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllServices } from '../../services/api';


const Navbar = () => {
  const [services, setServices] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const loadServices = async () => {
      try {
        const res = await fetchAllServices();
        setServices(res.data.data);
      } catch (err) {
        console.error("Navbar sync failed:", err);
      }
    };
    loadServices();
  }, []);

  return (
    <nav className={`pill-nav-wrapper ${isScrolled ? 'scrolled' : ''} ${isMobileMenuOpen ? 'menu-open' : ''}`}>
      {/* Top Frosted Blur Curtain to smoothly hide passing content */}
      <div className="nav-blur-curtain" />
      <div className="pill-nav container">
        {/* Desktop Navigation */}
        <div className="nav-left desktop-only">
          <Link to="/#about" className="nav-link">About Us</Link>
          <div className="nav-dropdown">
            <span className="nav-link">Services <span className="dropdown-arrow">▾</span></span>
            <div className="dropdown-menu">
              {services.map(s => (
                <Link key={s._id} to={`/services/${s.slug}`}>{s.name}</Link>
              ))}
              {services.length === 0 && (
                <>
                  <Link to="/services/parents">Parents</Link>
                  <Link to="/services/founders">Founders</Link>
                  <Link to="/services/executives">Executives</Link>
                </>
              )}
            </div>
          </div>
        </div>
        
        <div className="nav-center">
          <Link to="/" className="nav-logo-group">
            <div className="logo-main">
              <span className="nav-star">✦</span>
              <span className="logo-text">Stage & Spotlight</span>
            </div>
            <div className="logo-sub">MEDIA COACHING</div>
          </Link>
        </div>
        
        <div className="nav-right desktop-only">
          <Link to="/#process" className="nav-link">Process</Link>
          <Link to="/blog" className="nav-link">Journal</Link>
          <Link to="/#apply" className="nav-link">Apply</Link>
        </div>

        {/* Mobile Toggle Button (Always in the pill) */}
        <button 
          className={`mobile-toggle ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <div className="close-icon">✕</div>
          ) : (
            <div className="hamburger">
              <span></span><span></span><span></span>
            </div>
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${isMobileMenuOpen ? 'active' : ''}`}>
        <div className="mobile-menu-content">
          <div className="mobile-menu-header">
             <div className="nav-logo-group">
                <div className="logo-main">
                  <span className="nav-star">✦</span>
                  <span className="logo-text">Stage & Spotlight</span>
                </div>
                <div className="logo-sub">MEDIA COACHING</div>
              </div>
              <button className="mobile-menu-close" onClick={() => setIsMobileMenuOpen(false)}>✕</button>
          </div>

          <div className="mobile-nav-links">
            <Link to="/#about" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              About Us <span className="link-arrow">›</span>
            </Link>
            
            <Link to="/#process" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              Process <span className="link-arrow">›</span>
            </Link>
            
            <Link to="/blog" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              Journal <span className="link-arrow">›</span>
            </Link>

            <div className={`mobile-dropdown ${isServicesOpen ? 'open' : ''}`}>
              <button 
                className="mobile-nav-link dropdown-toggle" 
                onClick={() => setIsServicesOpen(!isServicesOpen)}
              >
                Services <span className={`dropdown-arrow ${isServicesOpen ? 'rotated' : ''}`}>▾</span>
              </button>
              
              <div className="mobile-dropdown-items">
                <div className="connecting-line"></div>
                {services.map(s => (
                  <Link 
                    key={s._id} 
                    to={`/services/${s.slug}`} 
                    className="mobile-dropdown-item"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span className="item-dot">✦</span> {s.name}
                  </Link>
                ))}
                {services.length === 0 && (
                  <>
                    <Link to="/services/parents" className="mobile-dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>
                      <span className="item-dot">✦</span> Parents
                    </Link>
                    <Link to="/services/founders" className="mobile-dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>
                      <span className="item-dot">✦</span> Founders
                    </Link>
                    <Link to="/services/executives" className="mobile-dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>
                      <span className="item-dot">✦</span> Executives
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="mobile-menu-footer">
            <Link to="/#apply" className="mobile-apply-btn" onClick={() => setIsMobileMenuOpen(false)}>
              ✦ Apply Now
            </Link>
            <div className="footer-subtext">STAGE & SPOTLIGHT - MEDIA COACHING</div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
