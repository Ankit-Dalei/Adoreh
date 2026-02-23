import React, { useRef, useLayoutEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import navData from '../../data/nav.json';
import './Navbar.css';

const Navbar = () => {
  const navRef = useRef(null);
  const location = useLocation();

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

  return (
    <nav className="navbar container" ref={navRef}>
      <Link to="/" className="nav-logo">
        <img src="/images/logo.png" alt={navData.logo} className="logo-img" />
      </Link>
      
      <ul className="nav-links">
        {navData.links.map((link, index) => (
          <li key={index} className="nav-item">
            <Link to={link.href}>{link.name}</Link>
          </li>
        ))}
      </ul>

      <div className="nav-actions nav-item">
        <button className="btn btn-dark">
          {navData.cta}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
