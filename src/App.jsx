import React, { useLayoutEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import ProductSection from './components/ProductSection/ProductSection';
import About from './components/About/About';
import Footer from './components/Footer/Footer';
import Gallery from './components/Gallery/Gallery';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

// Homepage Component
const Home = () => {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".fade-up", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: { trigger: ".fade-up", start: "top 80%" }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <Hero />
      <ProductSection />
      <About />
    </>
  );
};

// Generic Page Component for placeholders
const Page = ({ title }) => (
  <div style={{ padding: '8rem 5%', minHeight: '60vh', textAlign: 'center' }}>
    <h1 style={{ fontSize: '3rem', color: 'var(--color-primary)' }}>{title}</h1>
    <p style={{ marginTop: '1rem', color: '#666' }}>This page is coming soon!</p>
  </div>
);

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cocoa" element={<Page title="Cocoa Collection" />} />
          <Route path="/brew" element={<Page title="Fresh Brews" />} />
          <Route path="/treats" element={<Page title="Sweet Treats" />} />
          <Route path="/gifts" element={<Page title="Gift Sets" />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
