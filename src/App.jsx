import React from 'react';
import './App.css'; 
import Hero from './components/Hero';
import BrandInfo from './components/BrandInfo';
// import FlavorHighlights from './components/FlavorHighlights'; 
import SignupForm from './components/SignupForm';
import LaunchBadge from './components/LaunchBadge';
import SocialIcons from './components/SocialIcons';
// import ContactFooter from './components/ContactFooter';

function App() {
  return (
    <Hero>
      <BrandInfo />
      <LaunchBadge />
      {/* <FlavorHighlights /> */}
      <SignupForm />
      <SocialIcons />
      {/* <ContactFooter /> */}
    </Hero>
  );
}

export default App;
