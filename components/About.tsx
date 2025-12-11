import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-aurora-cream relative">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl text-aurora-black mb-4">The Artisan</h2>
          <div className="w-16 h-0.5 bg-aurora-gold mx-auto"></div>
        </div>
        
        <div className="prose prose-lg mx-auto text-center font-sans font-light text-aurora-grey leading-relaxed">
          <p className="mb-8">
            For over a decade, Aurora Palermo has perfected the art of jewelry curation and craftsmanship. 
            With an expert eye for precious stones and metals sourced from India, Mexico, and the USA, 
            Aurora creates bespoke pieces that transcend trends and celebrate life's most precious moments.
          </p>
          <p>
            Her exclusive clientele across Mexico and the United States trust her vision to bring their 
            dreams to life through exceptional jewelry. Every piece is a testament to a deep understanding 
            of heritage and a commitment to modern artistry.
          </p>
        </div>

        <div className="mt-16 flex justify-center">
             <div className="border border-aurora-gold p-2 inline-block">
                <div className="bg-white px-8 py-2">
                    <span className="font-serif italic text-aurora-gold text-lg">Austin &mdash; Monterrey</span>
                </div>
             </div>
        </div>
      </div>
    </section>
  );
};

export default About;