import React, { useState } from 'react';
import footerData from '../../data/footer.json';
import Popup from '../Popup/Popup';
import './Footer.css';

const Footer = () => {
  const [popupState, setPopupState] = useState({ isOpen: false, title: '' });

  const handleLinkClick = (e, linkName) => {
    e.preventDefault();
    if (linkName === 'Privacy Policy' || linkName === 'Terms of Service') {
      setPopupState({ isOpen: true, title: linkName });
    }
  };

  return (
    <>
      <footer className="footer-section container">
        <div className="footer-top">
          <h2 className="footer-logo">{footerData.brand}</h2>
          <div className="footer-links">
            {footerData.socials.map((social, idx) => (
              <a key={idx} href={social.href} className="footer-link hover-line">
                {social.name}
              </a>
            ))}
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="copyright">{footerData.copyright}</p>
          <div className="legal-links">
            {footerData.links.map((link, idx) => (
              <a 
                key={idx} 
                href={link.href} 
                className="legal-link hover-line"
                onClick={(e) => handleLinkClick(e, link.name)}
              >
                {link.name}
              </a>
            ))}
          </div>
          <button 
            className="back-to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            BACK TO TOP ↑
          </button>
        </div>
      </footer>

      <Popup 
        isOpen={popupState.isOpen} 
        onClose={() => setPopupState({ ...popupState, isOpen: false })} 
        title={popupState.title} 
      />
    </>
  );
};

export default Footer;
