import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import productsData from '../../data/products.json';
import './ProductSection.css';

gsap.registerPlugin(ScrollTrigger);

const ProductSection = () => {
  const container = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Reveal products cards
      gsap.from(".product-box", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".product-grid",
          start: "top 80%",
        }
      });
      
      // Image scale effect
      gsap.from(".promo-image-bg", {
        scale: 1.2,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".product-promo",
          start: "top 90%",
        }
      });
      
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section className="product-section container" id="cocoa" ref={container}>
      <div className="product-grid">
        
        {/* Board 1: Product List */}
        <div className="product-box board-list">
          <div className="board-header">
            <h3>{productsData.sectionTitle}</h3>
            <span className="treats-link">Treats All</span>
          </div>
          
          <ul className="product-items">
            {productsData.products.map(product => (
              <li key={product.id} className="product-item">
                <div className="product-img-wrap">
                   <img src={product.image} alt={product.name} className="product-thumb" />
                </div>
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <p>{product.description}</p>
                </div>
                <div className="product-price">{product.price}</div>
              </li>
            ))}
          </ul>
        </div>

        {/* Board 2: Banner */}
        <div className="product-box board-banner">
          <span className="badge-small">{productsData.banner.badge}</span>
          <h2 className="banner-title">{productsData.banner.title}</h2>
          <div className="banner-img-wrap">
            <video src="/video/brewing.mp4" autoPlay loop muted playsInline className="banner-image" />
            <span className="now-baking-tag"><span className="dot"></span> Now Brewing</span>
          </div>
        </div>

        {/* Board 3: Promo */}
        <div className="product-box board-promo">
          <div className="promo-image-wrap">
            <img src={productsData.promo.image} alt="Promo" className="promo-image-bg" />
          </div>
          <h3 className="promo-title">{productsData.promo.title}</h3>
          <a href="#" className="promo-link">
            {productsData.promo.cta} <ArrowUpRight size={18} />
          </a>
        </div>
        
      </div>
    </section>
  );
};

export default ProductSection;
