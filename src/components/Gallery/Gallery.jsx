import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Gallery.css';

gsap.registerPlugin(ScrollTrigger);

const images = [
  "WhatsApp Image 2026-02-23 at 4.25.16 PM.jpeg",
  "WhatsApp Image 2026-02-23 at 4.35.21 PM.jpeg",
  "WhatsApp Image 2026-02-23 at 4.35.39 PM.jpeg",
  "Gemini_Generated_Image_bqd7v9bqd7v9bqd7 (1).png",
  "WhatsApp Image 2026-02-23 at 4.35.48 PM.jpeg",
  "WhatsApp Image 2026-02-23 at 4.35.57 PM.jpeg",
  "WhatsApp Image 2026-02-23 at 4.36.30 PM.jpeg",
  "WhatsApp Image 2026-02-23 at 4.36.41 PM.jpeg",
  "Gemini_Generated_Image_bqd7v9bqd7v9bqd7 (2).png",
  "WhatsApp Image 2026-02-23 at 4.36.56 PM.jpeg",
  "WhatsApp Image 2026-02-23 at 4.37.06 PM.jpeg",
  "Gemini_Generated_Image_bqd7v9bqd7v9bqd7.png",
  "WhatsApp Image 2026-02-23 at 4.37.20 PM.jpeg",
  "WhatsApp Image 2026-02-23 at 4.37.29 PM.jpeg",
  "WhatsApp Image 2026-02-23 at 4.37.44 PM.jpeg",
  "Gemini_Generated_Image_c5r8woc5r8woc5r8.png",
];

const Gallery = () => {
  const galleryRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".gallery-item", {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".gallery-grid",
          start: "top 80%"
        }
      });
    }, galleryRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="gallery-section container" ref={galleryRef}>
      <h1 className="gallery-title">Our Gallery</h1>
      <p className="gallery-subtitle">A visual journey through our finest cocoa and treats.</p>
      
      <div className="gallery-grid">
        {images.map((img, idx) => {
          const isPlaceholder = img.startsWith("placeholder|");
          const src = isPlaceholder ? img.split("|")[1] : `/displayImages/${encodeURIComponent(img)}`;
          
          return (
            <div key={idx} className="gallery-item">
              <img 
                src={src} 
                alt={`Gallery item ${idx + 1}`} 
                loading="lazy" 
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Gallery;
