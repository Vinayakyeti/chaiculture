import React from 'react';
import heroBg from '../assets/hero-bg.avif';

const Hero = ({ children }) => {
  return (
    <div className="hero-container">
      <img src={heroBg} alt="" className="hero-bg-image" />
      <div className="texture-overlay" aria-hidden="true" />
      <main className="hero-content">
        {children}
      </main>
    </div>
  );
};

export default Hero;
