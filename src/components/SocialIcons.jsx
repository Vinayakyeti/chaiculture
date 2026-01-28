import React from 'react';

const SocialIcons = () => {
  return (
    <nav className="social-icons-container fade-in delay-3" aria-label="Social Media Links">
      {/* Instagram Icon */}
      <a href="#" className="icon-link" aria-label="Follow us on Instagram">
        <svg 
          className="icon-svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      </a>

      {/* Mail Icon */}
      <a href="mailto:hello@chaiculture.com" className="icon-link" aria-label="Contact via Email">
        <svg 
          className="icon-svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="2" y="4" width="20" height="16" rx="2"></rect>
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
        </svg>
      </a>
    </nav>
  );
};

export default SocialIcons;
