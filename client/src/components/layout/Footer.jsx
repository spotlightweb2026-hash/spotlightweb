import React from 'react';
import { Mail, ArrowUpRight, ArrowRight, Linkedin, Youtube, Instagram, Facebook, Mic } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="elite-footer">
      <div className="container footer-inner">

        <div className="footer-top-grid">
          
          <div className="footer-brand-box">
            <div className="footer-eyebrow pill">
              <Mic size={18} /> The Final Word
            </div>
            <h2 className="footer-h2">The version of you that owns every room starts here.</h2>
            
            <a href="mailto:hello@stageandspotlight.com" className="huge-mail-link">
              hello@stageandspotlight.com
              <span className="mail-icon-wrap"><ArrowUpRight /></span>
            </a>
          </div>

          <div className="footer-links-grid">
            
            <div className="footer-nav-col">
              <h4 className="footer-nav-title">Platform</h4>
              <ul className="footer-nav-list">
                <li><a href="#about">About Us <ArrowRight size={14} /></a></li>
                <li><a href="#process">The Process <ArrowRight size={14} /></a></li>
                <li><a href="#pain-points">Why Founders Fumble <ArrowRight size={14} /></a></li>
                <li><a href="#apply">Apply for Cohort <ArrowRight size={14} /></a></li>
              </ul>
            </div>

            <div className="footer-nav-col">
              <h4 className="footer-nav-title">Who We Coach</h4>
              <ul className="footer-nav-list">
                <li><Link to="/services/founders">Founders <ArrowRight size={14} /></Link></li>
                <li><Link to="/services/executives">Executives <ArrowRight size={14} /></Link></li>
                <li><Link to="/services/bureaucrats">Bureaucrats & Diplomats <ArrowRight size={14} /></Link></li>
                <li><Link to="/services/keynote">Keynote Speakers <ArrowRight size={14} /></Link></li>
                <li><Link to="/services/doctors">Doctors <ArrowRight size={14} /></Link></li>
                <li><Link to="/services/content-creators">Content Creators <ArrowRight size={14} /></Link></li>
                <li><Link to="/services/parents">Parents <ArrowRight size={14} /></Link></li>
              </ul>
            </div>

          </div>

        </div>

        <div className="footer-middle">
          <div className="social-pills">
            <a href="https://www.facebook.com/profile.php?id=100094082757424" target="_blank" rel="noopener noreferrer" className="social-pill"><Facebook size={16} /> Facebook</a>
            <a href="https://www.instagram.com/ravishaagarwal5/" target="_blank" rel="noopener noreferrer" className="social-pill"><Instagram size={16} /> Instagram</a>
            <a href="https://www.youtube.com/@RavishaAgarwalPublicSpeaker" target="_blank" rel="noopener noreferrer" className="social-pill"><Youtube size={16} /> YouTube</a>
            <a href="https://www.linkedin.com/in/ravishaagarwal-public-speaking-coach/" target="_blank" rel="noopener noreferrer" className="social-pill"><Linkedin size={16} /> LinkedIn</a>
          </div>
          
          <div className="legal-text">
            <span>© 2026 Stage & Spotlight.</span>
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
          </div>
        </div>

      </div>

      <div className="footer-massive">
        STAGE & SPOTLIGHT
      </div>
    </footer>
  );
};

export default Footer;
