import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-aurora-cream">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white shadow-xl p-8 md:p-16 border-t-4 border-aurora-gold">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-aurora-black mb-2">Begin Your Journey</h2>
            <p className="font-sans text-sm text-aurora-gold uppercase tracking-widest">By Appointment Only</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div className="text-center md:text-right md:border-r md:border-gray-100 md:pr-12">
              <h3 className="font-serif text-xl mb-4 text-aurora-black">Locations</h3>
              <p className="font-sans text-aurora-grey font-light mb-2">Monterrey, Mexico</p>
              <p className="font-sans text-aurora-grey font-light">Austin, Texas</p>
            </div>
            <div className="text-center md:text-left md:pl-0">
               <h3 className="font-serif text-xl mb-4 text-aurora-black">Contact</h3>
               <p className="font-sans text-aurora-grey font-light mb-2">
                 <a href="tel:+15127509580" className="hover:text-aurora-gold transition-colors">
                   +1 (512) 750-9580
                 </a>
               </p>
               <p className="font-sans text-aurora-grey font-light">
                 <a href="mailto:info@aurorapalermo.com" className="hover:text-aurora-gold transition-colors">
                    info@aurorapalermo.com
                 </a>
               </p>
            </div>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-xs font-sans uppercase tracking-wider text-aurora-grey mb-2">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-aurora-cream/30 border-b border-gray-300 focus:border-aurora-gold focus:outline-none py-2 px-1 transition-colors font-serif"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-sans uppercase tracking-wider text-aurora-grey mb-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-aurora-cream/30 border-b border-gray-300 focus:border-aurora-gold focus:outline-none py-2 px-1 transition-colors font-serif"
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-xs font-sans uppercase tracking-wider text-aurora-grey mb-2">Inquiry</label>
              <textarea 
                id="message" 
                rows={4}
                className="w-full bg-aurora-cream/30 border-b border-gray-300 focus:border-aurora-gold focus:outline-none py-2 px-1 transition-colors font-serif resize-none"
              ></textarea>
            </div>
            <div className="text-center mt-8">
              <button 
                type="submit"
                className="px-10 py-3 bg-aurora-black text-white font-sans text-xs uppercase tracking-widest hover:bg-aurora-gold transition-colors duration-300"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;