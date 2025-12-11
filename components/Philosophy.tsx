import React from 'react';
import { PHILOSOPHY_ITEMS } from '../constants';
import { Sparkles, Gem, HeartHandshake } from 'lucide-react';

const icons = [Sparkles, Gem, HeartHandshake];

const Philosophy: React.FC = () => {
  return (
    <section id="philosophy" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {PHILOSOPHY_ITEMS.map((item, index) => {
            const Icon = icons[index];
            return (
              <div key={index} className="flex flex-col items-center group">
                <div className="mb-6 p-4 rounded-full bg-aurora-cream group-hover:bg-aurora-black transition-colors duration-500">
                  <Icon 
                    size={32} 
                    strokeWidth={1} 
                    className="text-aurora-gold" 
                  />
                </div>
                <h3 className="font-serif text-2xl text-aurora-black mb-4 group-hover:text-aurora-gold transition-colors duration-300">
                  {item.title}
                </h3>
                <div className="w-12 h-px bg-aurora-gold mb-4 opacity-50"></div>
                <p className="font-sans text-aurora-grey font-light leading-relaxed max-w-xs">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Philosophy;