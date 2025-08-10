import React from 'react';
import Button from '../Button';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center gradient-animate overflow-hidden">
      {/* Background overlay pattern */}
      <div 
        className="absolute inset-0 opacity-30 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1920')"
        }}
      ></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center perspective-container">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-brand-white leading-tight mb-6 animate-slide-down font-playfair">
          Invest in Ethiopia's Green Future. 
          <span className="block mt-2">Empower Local Businesses.</span>
        </h1>
        
        <p className="text-lg sm:text-xl md:text-2xl text-brand-light max-w-3xl mx-auto mb-8 md:mb-10 animate-slide-up animation-delay-200 px-4">
          Green Investment Group a pioneering blockchain platform connecting Ethiopian local diaspora investors with high-impact, sustainable local enterprises. We're building a transparent, efficient, fair ecosystem for shared prosperity and environmental stewardship.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale animation-delay-400">
          <a href="https://gig-invest.org/gig-token-whitepaperoverview" target="_blank" rel="noopener noreferrer">
            <Button 
              variant="secondary" 
              size="lg"
              className="button-3d bg-white text-brand-green border-white hover:bg-gray-100 font-bold"
            >
              Read Our Whitepaper
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;