import React, { useRef, useLayoutEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import navData from '../../data/nav.json';
import Popup from '../Popup/Popup';
import './Navbar.css';

const Navbar = () => {
  const navRef = useRef(null);
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useLayoutEffect(() => {
    // Only animate on initial load, skip on client route changes
    if (navRef.current.dataset.animated) return;
    
    const ctx = gsap.context(() => {
      gsap.from('.nav-item', {
        y: -15,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
      });
      gsap.from('.nav-logo', {
        scale: 0.9,
        opacity: 0,
        duration: 1,
        ease: 'elastic.out(1, 0.5)',
      });
    }, navRef);
    
    navRef.current.dataset.animated = "true";
    return () => ctx.revert();
  }, [location.pathname]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar container" ref={navRef}>
        <Link to="/" className="nav-logo" onClick={closeMobileMenu}>
          <img src="/images/logo.png" alt={navData.logo} className="logo-img" />
        </Link>
        
        <ul className={`nav-links ${isMobileMenuOpen ? 'mobile-active' : ''}`}>
          {navData.links.map((link, index) => (
            <li key={index} className="nav-item">
              <Link to={link.href} onClick={closeMobileMenu}>{link.name}</Link>
            </li>
          ))}
          <li className="nav-item mobile-only">
             <button className="btn btn-dark" onClick={() => { setIsPopupOpen(true); closeMobileMenu(); }}>
              {navData.cta}
            </button>
          </li>
        </ul>

        <div className="nav-right">
          <div className="nav-actions nav-item desktop-only">
            <button className="btn btn-dark" onClick={() => setIsPopupOpen(true)}>
              {navData.cta}
            </button>
          </div>

          <div className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`} onClick={toggleMobileMenu}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </nav>

      <Popup 
        isOpen={isPopupOpen} 
        onClose={() => setIsPopupOpen(false)} 
        title="Coming Soon" 
      />
    </>
  );
};

export default Navbar;
