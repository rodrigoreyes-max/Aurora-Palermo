import React, { useState } from 'react';
import { ASSETS } from '../constants';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({ src, alt, title, className }) => {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className={`w-full h-full bg-aurora-dark flex items-center justify-center p-8 ${className}`}>
         <div className="text-center border border-aurora-gold/30 p-6 w-full h-full flex flex-col items-center justify-center">
            <span className="text-aurora-gold font-serif italic text-3xl mb-2">{title}</span>
            <span className="text-gray-500 text-xs tracking-widest uppercase">Collection</span>
         </div>
      </div>
    );
  }

  return (
    <img 
      src={src} 
      alt={alt} 
      className={className} 
      onError={() => setError(true)}
    />
  );
};

const Gallery: React.FC = () => {
  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="gallery" className="w-full bg-aurora-black py-24 border-t border-aurora-gold/10">
       <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 fade-in-section">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">Our Collection</h2>
          <div className="w-16 h-0.5 bg-aurora-gold mx-auto mb-6"></div>
          <p className="font-sans text-aurora-gold text-xs md:text-sm tracking-[0.25em] uppercase opacity-90">Glimpses of Perfection</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-start">
            {/* Image 1 - The Emerald Edit */}
            <div 
                className="relative group overflow-hidden bg-aurora-dark cursor-pointer fade-in-section delay-100"
                style={{ aspectRatio: '3/4' }}
            >
                <ImageWithFallback 
                    src={ASSETS.MODEL_GREEN} 
                    alt="Emerald Collection" 
                    title="Emerald Edit"
                    className="w-full h-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-700"></div>
                
                {/* Overlay Content */}
                <div className="absolute inset-0 flex items-end justify-center pb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="text-center">
                        <span className="text-white font-serif italic text-2xl tracking-wide block mb-2">Emerald Edit</span>
                        <span className="text-aurora-gold text-[10px] uppercase tracking-[0.2em]">View Details</span>
                    </div>
                </div>
            </div>

             {/* Image 2 - Heirloom Revival (Center, Staggered Up) */}
             <div 
                className="relative group overflow-hidden bg-aurora-dark cursor-pointer md:-mt-16 fade-in-section delay-200 shadow-2xl shadow-aurora-gold/5 z-10"
                style={{ aspectRatio: '3/4' }}
             >
                <div className="absolute inset-0 border border-aurora-gold/20 z-20 pointer-events-none"></div>
                <ImageWithFallback 
                    src={ASSETS.MODEL_BLONDE} 
                    alt="Heirloom Pieces" 
                    title="Heirloom Revival"
                    className="w-full h-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105"
                />
                 <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-700"></div>
                 
                 {/* Overlay Content */}
                <div className="absolute inset-0 flex items-end justify-center pb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30 pointer-events-none">
                    <div className="text-center">
                        <span className="text-white font-serif italic text-2xl tracking-wide block mb-2">Heirloom Revival</span>
                        <span className="text-aurora-gold text-[10px] uppercase tracking-[0.2em]">View Details</span>
                    </div>
                </div>
            </div>

             {/* Image 3 - Midnight Collection */}
             <div 
                className="relative group overflow-hidden bg-aurora-dark cursor-pointer fade-in-section delay-300"
                style={{ aspectRatio: '3/4' }}
             >
                <ImageWithFallback 
                    src={ASSETS.MODEL_BLACK} 
                    alt="Midnight Collection" 
                    title="Midnight Collection"
                    className="w-full h-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105"
                />
                 <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-700"></div>
                 
                 {/* Overlay Content */}
                <div className="absolute inset-0 flex items-end justify-center pb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="text-center">
                        <span className="text-white font-serif italic text-2xl tracking-wide block mb-2">Midnight Collection</span>
                        <span className="text-aurora-gold text-[10px] uppercase tracking-[0.2em]">View Details</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div className="mt-20 text-center fade-in-section">
            <a 
              href="#contact" 
              onClick={handleScrollToContact}
              className="inline-block px-12 py-4 border border-aurora-gold text-aurora-gold font-sans text-xs tracking-[0.2em] uppercase hover:bg-aurora-gold hover:text-aurora-black transition-all duration-300 cursor-pointer"
            >
                Inquire About Availability
            </a>
        </div>
       </div>
    </section>
  );
};

export default Gallery;