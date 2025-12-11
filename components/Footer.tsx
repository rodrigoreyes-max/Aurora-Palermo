import React, { useState } from 'react';
import { ASSETS } from '../constants';

const Footer: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <footer className="bg-aurora-black py-12 border-t border-aurora-gold/20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        <div className="mb-8 opacity-90 transition-all duration-500">
          {!imgError ? (
             <img 
              src={ASSETS.LOGO} 
              alt="Aurora Palermo" 
              className="w-32 invert grayscale hover:grayscale-0 transition-all" 
              onError={() => setImgError(true)}
            />
          ) : (
            <span className="font-serif text-white text-xl tracking-wide">AURORA PALERMO</span>
          )}
        </div>
        
        <div className="flex space-x-6 mb-8">
            <a 
              href="#" 
              onClick={(e) => e.preventDefault()}
              className="text-gray-400 hover:text-aurora-gold transition-colors text-sm font-sans uppercase tracking-wider cursor-pointer"
            >
              Instagram
            </a>
            <a 
              href="#" 
              onClick={(e) => e.preventDefault()}
              className="text-gray-400 hover:text-aurora-gold transition-colors text-sm font-sans uppercase tracking-wider cursor-pointer"
            >
              Facebook
            </a>
        </div>

        <p className="text-gray-500 font-sans text-xs tracking-widest text-center">
          &copy; {new Date().getFullYear()} Aurora Palermo Fine Jewelry. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;