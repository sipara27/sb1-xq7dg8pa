import React from 'react';
import SectionHeading from '../SectionHeading';
import { Sun, Award, BarChart } from 'lucide-react';

const Sustainability: React.FC = () => {
  return (
    <section id="sustainability" className="py-20 bg-brand-green text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="More Than Investment. It's a Pledge to Our Planet & People." 
          subtitle="At GIG Token, sustainability is not an afterthought; it's woven into the very fabric of our mission. We believe that financial success and environmental responsibility can, and must, go hand-in-hand."
          centered={true}
          textColor="text-white"
        />
        
        <div className="mt-12 md:mt-16 grid sm:grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div className="card-3d bg-white/10 backdrop-blur-sm rounded-lg p-6 md:p-8 transform transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-white/20 mb-6">
              <Sun className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg md:text-xl font-bold mb-4 text-white">Prioritizing Eco-Friendly Ventures</h3>
            <p className="text-sm md:text-base text-white">
              We strategically channel investments into businesses at the forefront of renewable energy, reforestation, sustainable agriculture, and other vital green initiatives.
            </p>
          </div>
          
          <div className="card-3d bg-white/10 backdrop-blur-sm rounded-lg p-6 md:p-8 transform transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-white/20 mb-6">
              <Award className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg md:text-xl font-bold mb-4 text-white">Championing Ethical & Fair Practices</h3>
            <p className="text-sm md:text-base text-white">
              We actively support and promote businesses that demonstrate a clear commitment to fair trade principles, meaningful local job creation, and robust environmental stewardship.
            </p>
          </div>
          
          <div className="card-3d bg-white/10 backdrop-blur-sm rounded-lg p-6 md:p-8 transform transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-white/20 mb-6">
              <BarChart className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg md:text-xl font-bold mb-4 text-white">Transparent Impact Measurement</h3>
            <p className="text-sm md:text-base text-white">
              Businesses funded through GIG Token report on key performance indicators quarterly, including employment generated, financial inclusivity achieved, and specific sustainability practices implemented.
            </p>
          </div>
        </div>
        
        {/* Impact stats */}
        <div className="mt-12 md:mt-16 bg-white rounded-lg p-6 md:p-8 shadow-lg">
          <div className="text-center mb-8">
            <h3 className="text-xl md:text-2xl font-bold text-green-800">Our 5-Year Projected Impact</h3>
            <p className="text-sm md:text-base text-green-700 mt-2">Projected outcomes over the next 5 years</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            <div className="text-center">
              <div className="text-2xl md:text-4xl font-bold text-green-800">500+</div>
              <p className="mt-2 text-xs md:text-sm text-green-700">Sustainable Businesses Funded</p>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-4xl font-bold text-green-800">10,000+</div>
              <p className="mt-2 text-xs md:text-sm text-green-700">New Jobs Created</p>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-4xl font-bold text-green-800">250K</div>
              <p className="mt-2 text-xs md:text-sm text-green-700">Tons of CO2 Offset</p>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-4xl font-bold text-green-800">$10M</div>
              <p className="mt-2 text-xs md:text-sm text-green-700">Investment Mobilized</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sustainability;