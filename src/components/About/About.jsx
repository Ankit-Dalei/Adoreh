import React, { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import aboutData from '../../data/about.json';
import Popup from '../Popup/Popup';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const comp = useRef(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".about-text .line", {
        y: 100,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-text",
          start: "top 80%",
        }
      });

      gsap.from(".about-image-stack img", {
        scale: 0.9,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 70%",
        }
      });
      
      gsap.from(".about-promo", {
        x: 50,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: ".about-promo",
          start: "top 80%",
        }
      });
    }, comp);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section className="about-section container" id="about" ref={comp}>
        <div className="about-content">
          
          <div className="about-left">
            <div className="about-image-stack">
              <div className="about-img-main">
                  <img src="/images/store.jpeg" alt="Featured Cocoa Drink" className="hero-main-img" />
              </div>
              <div className="about-img-sub">
                  <img src="/displayImages/WhatsApp Image 2026-02-23 at 4.36.56 PM.jpeg" alt="Featured Cocoa Drink" className="hero-main-img" />
              </div>
            </div>
            <button className="btn btn-primary about-btn" onClick={() => setIsPopupOpen(true)}>
              {aboutData.btnText}
            </button>
            <p className="about-subtitle">{aboutData.subtitle}</p>
          </div>

          <div className="about-right">
            <h2 className="about-title about-text">
              <span className="line-wrapper"><span className="line">PATIENCE IN</span></span>
              <span className="line-wrapper"><span className="line">EVERY STEP,</span></span>
              <span className="line-wrapper"><span className="line">CRAFT EVERY</span></span>
              <span className="line-wrapper"><span className="line">SIP</span></span>
            </h2>
            
            <p className="about-description about-text">
              <span className="line-wrapper"><span className="line">{aboutData.description}</span></span>
            </p>
            
            <div className="about-promo">
              <div className="promo-img-circle"></div>
              <h3>{aboutData.promo.title}</h3>
              <a href="#" className="promo-cta">{aboutData.promo.cta} ↗</a>
            </div>
          </div>
          
        </div>
      </section>
      
      <Popup 
        isOpen={isPopupOpen} 
        onClose={() => setIsPopupOpen(false)} 
        title="Our Story" 
      />
    </>
  );
};

export default About;
