import React, { useState } from 'react';
import { ASSETS } from '../constants';

const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  const handleScrollToAbout = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-aurora-white pt-20">
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]"></div>
      </div>
      
      <div className="container mx-auto px-4 z-10 flex flex-col items-center text-center fade-in-section is-visible">
        <div className="mb-10 w-80 md:w-[30rem] flex justify-center">
          {!imgError ? (
            <img 
              src={ASSETS.LOGO} 
              alt="Aurora Palermo Logo" 
              className="w-full h-auto" 
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="text-center">
               <h1 className="font-serif text-5xl md:text-7xl text-aurora-black tracking-normal mb-2">
                 Aurora Palermo
               </h1>
               <p className="font-sans text-sm md:text-lg text-aurora-gold tracking-[0.4em] uppercase">
                 Fine Jewelry
               </p>
            </div>
          )}
        </div>
        
        <h1 className="sr-only">Aurora Palermo Fine Jewelry</h1>
        
        <div className="space-y-8">
          <div className="flex flex-col items-center gap-4">
             <div className="h-px w-12 bg-aurora-gold opacity-50"></div>
             <p className="font-sans text-xs md:text-sm text-aurora-grey tracking-[0.3em] uppercase">
                Timeless Elegance &bull; Exceptional Craftsmanship
             </p>
             <div className="h-px w-12 bg-aurora-gold opacity-50"></div>
          </div>
          
          <div className="pt-8">
            <a 
              href="#about" 
              onClick={handleScrollToAbout}
              className="inline-block px-10 py-3 border border-aurora-black text-aurora-black font-sans text-xs tracking-[0.25em] uppercase hover:bg-aurora-black hover:text-white transition-all duration-500 cursor-pointer"
            >
              Discover More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;