import React from 'react';
import logo from '../assets/logo.png';

const BrandInfo = () => {
  return (
    <header className="brand-info fade-in">
      <img src={logo} alt="Chai Culture Royal Logo" className="brand-logo" />
      <h1 className="brand-name">Chai Culture</h1>
      <p className="brand-tagline">Brew the Royal Tradition</p>
      
      <p className="brand-description">
        Chai Culture brings you premium, ready-to-brew Indian chai rooted in heritage and royal tradition. Our handcrafted blends capture bold spices like cardamom, ginger, and masala — brewed in seconds, sipped like royalty. Made in India, designed to be enjoyed anywhere in the world.
      </p>

      <p className="brand-heritage-line">
        “Because a good cup of chai should always feel like home — from New York to Mumbai.”
      </p>
    </header>
  );
};

export default BrandInfo;
