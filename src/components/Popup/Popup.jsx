import React, { useEffect } from 'react';
import './Popup.css';

const Popup = ({ isOpen, onClose, title }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-container" onClick={(e) => e.stopPropagation()}>
        <button className="popup-close" onClick={onClose}>&times;</button>
        <div className="popup-content">
          <h2 className="popup-title">{title}</h2>
          <div className="popup-body">
            <div className="popup-placeholder-img">
              <span>{title} Artwork</span>
            </div>
            <p className="popup-text">
              Welcome to the {title.toLowerCase()} section. This pop-up displays the beautiful design layout representing the core values and information of Adoreh The Cocoa House. Stay tuned for the complete visual experience and detailed content.
            </p>
            <p className="popup-text">
              We believe in slow craft, honest flavors, and pouring our hearts into every single cup.
            </p>
          </div>
          <button className="btn btn-primary popup-action-btn" onClick={onClose}>Got it</button>
        </div>
      </div>
    </div>
  );
};

export default Popup;
