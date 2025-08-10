import React from 'react';
import SectionHeading from '../SectionHeading';
import { Search, Zap, Sprout, Globe, Scale } from 'lucide-react';

const Introduction: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="GIG Token: Smart, Sustainable, Secure" 
          subtitle="GIG Token (Green Investment Group Token) is more than just a digital currency; it's a utility token that powers a new wave of sustainable development. Built on the efficient Polygon (Ethereum Layer-2) blockchain, we ensure low transaction costs and high scalability."
          centered={true}
        />
        
        <div className="mt-12">
          <div className="text-center mb-12">
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 px-4">Our Foundation is Built On</h3>
          </div>
          
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Feature 1 */}
            <div className="bg-green-50 rounded-lg p-4 md:p-6 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="flex justify-center">
                <div className="rounded-full bg-green-100 p-3">
                  <Search className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <h4 className="mt-4 text-lg md:text-xl font-semibold text-center text-gray-800">Unprecedented Transparency</h4>
              <p className="mt-2 text-sm md:text-base text-gray-600 text-center">
                Every transaction and fund allocation is recorded on the blockchain, offering verifiable accountability.
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className="bg-green-50 rounded-lg p-4 md:p-6 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="flex justify-center">
                <div className="rounded-full bg-green-100 p-3">
                  <Zap className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <h4 className="mt-4 text-lg md:text-xl font-semibold text-center text-gray-800">Enhanced Efficiency</h4>
              <p className="mt-2 text-sm md:text-base text-gray-600 text-center">
                By streamlining processes and reducing intermediaries, we lower costs and accelerate investment.
              </p>
            </div>
            
            {/* Feature 3 */}
            <div className="bg-green-50 rounded-lg p-4 md:p-6 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="flex justify-center">
                <div className="rounded-full bg-green-100 p-3">
                  <Sprout className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <h4 className="mt-4 text-lg md:text-xl font-semibold text-center text-gray-800">Deep Commitment to Sustainability</h4>
              <p className="mt-2 text-sm md:text-base text-gray-600 text-center">
                We champion businesses that align with fair trade, local job creation, and environmental responsibility.
              </p>
            </div>
            
            {/* Feature 4 */}
            <div className="bg-green-50 rounded-lg p-4 md:p-6 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="flex justify-center">
                <div className="rounded-full bg-green-100 p-3">
                  <Globe className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <h4 className="mt-4 text-lg md:text-xl font-semibold text-center text-gray-800">Global Accessibility</h4>
              <p className="mt-2 text-sm md:text-base text-gray-600 text-center">
                GIG Token breaks down traditional barriers, making it easier for individuals and institutions worldwide to contribute to and benefit from Ethiopia's growth.
              </p>
            </div>
            
            {/* Feature 5 */}
            <div className="bg-green-50 rounded-lg p-4 md:p-6 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="flex justify-center">
                <div className="rounded-full bg-green-100 p-3">
                  <Scale className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <h4 className="mt-4 text-lg md:text-xl font-semibold text-center text-gray-800">Fair Economic Participation</h4>
              <p className="mt-2 text-sm md:text-base text-gray-600 text-center">
                We are dedicated to creating a level playing field, ensuring equitable opportunities for all stakeholders.
              </p>
            </div>
            
            {/* Visual element */}
            <a 
              href="https://t.me/greeninvestmentgroup" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 rounded-lg p-4 md:p-6 flex items-center justify-center text-white transform transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
            >
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold mb-2">Join Us</div>
                <p className="text-sm md:text-base">Be part of Ethiopia's sustainable future</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;