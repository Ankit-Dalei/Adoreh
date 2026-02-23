import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import heroData from '../../data/hero.json';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import './Hero.css';

const Hero = () => {
  const comp = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      tl.from(".hero-badge", { opacity: 0, y: 30, duration: 0.8, ease: "power3.out" })
        .from(".hero-title .line", {
          y: 100,
          opacity: 0,
          stagger: 0.1,
          duration: 1,
          ease: "power4.out"
        }, "-=0.4")
        .from(".hero-desc", { opacity: 0, y: 20, duration: 0.6 }, "-=0.4")
        .from(".hero-btns button", { opacity: 0, y: 20, stagger: 0.1, duration: 0.6 }, "-=0.2")
        .from(".hero-image-container", {
          scale: 0.9,
          opacity: 0,
          duration: 1.5,
          ease: "power3.out"
        }, "-=1.2");

    }, comp);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero container" ref={comp}>
      <div className="hero-content">
        <div className="hero-badge">
          <span className="icon">☕</span> {heroData.badge}
        </div>
        
        <h1 className="hero-title">
          {/* Split title for animation */}
          <span className="line-wrapper"><span className="line">CRAFTED TO</span></span>
          <span className="line-wrapper"><span className="line highlight">DELIGHT SERVED</span></span>
          <span className="line-wrapper"><span className="line">WITH LOVE</span></span>
        </h1>
        
        <p className="hero-desc">{heroData.description}</p>
        
        <div className="hero-btns">
          <button className="btn btn-primary">{heroData.primaryBtn}</button>
          <button className="btn btn-secondary fade-up">
            <span className="play-icon">▶</span> {heroData.secondaryBtn}
            </button>
        </div>
      </div>

      <div className="hero-image-wrapper">
        <div className="hero-image-container">
          <img src="/displayImages/WhatsApp%20Image%202026-02-23%20at%204.35.21%20PM.jpeg" alt="Featured Cocoa Drink" className="hero-main-img" />
        </div>
        
        <div className="hero-product-card floating">
          <span className="fresh-badge">FRESHLY BREWED EVERY DAY</span>
          <Swiper
            modules={[Autoplay, EffectFade]}
            effect="fade"
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            loop={true}
            className="hero-swiper"
          >
            <SwiperSlide><img src="/freshlyBrewed/Gemini_Generated_Image_dq1ajedq1ajedq1a (1).png" alt="Nano Banana 1" /></SwiperSlide>
            <SwiperSlide><img src="/freshlyBrewed/Gemini_Generated_Image_dq1ajedq1ajedq1a (2).png" alt="Nano Banana 2" /></SwiperSlide>
            <SwiperSlide><img src="/freshlyBrewed/Gemini_Generated_Image_dq1ajedq1ajedq1a (3).png" alt="Nano Banana 3" /></SwiperSlide>
            <SwiperSlide><img src="/freshlyBrewed/Gemini_Generated_Image_dq1ajedq1ajedq1a (4).png" alt="Nano Banana 4" /></SwiperSlide>
            <SwiperSlide><img src="/freshlyBrewed/Gemini_Generated_Image_dq1ajedq1ajedq1a.png" alt="Nano Banana 5" /></SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Hero;
