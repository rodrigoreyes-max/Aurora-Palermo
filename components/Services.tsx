import React from 'react';
import { SERVICE_ITEMS } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-aurora-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-aurora-black mb-4">Services</h2>
          <div className="w-24 h-px bg-aurora-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {SERVICE_ITEMS.map((item, index) => (
            <div key={index} className="flex flex-col text-left group">
              <span className="font-serif text-4xl text-aurora-cream font-bold -mb-6 ml-[-10px] z-0 group-hover:text-aurora-gold transition-colors duration-500">
                0{index + 1}
              </span>
              <div className="z-10 pl-4">
                <h3 className="font-serif text-xl md:text-2xl text-aurora-black mb-3">
                  {item.title}
                </h3>
                <p className="font-sans text-aurora-grey font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;