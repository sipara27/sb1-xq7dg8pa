import React from 'react';
import SectionHeading from '../SectionHeading';
import { Globe, TrendingUp, Users, Shield, Lightbulb, Handshake, Grid as Bridge } from 'lucide-react';

const Advantages: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Investing with Impact. Growing with Purpose." 
          centered={true}
        />
        
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* For Investors */}
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 md:mb-8 flex items-center">
              <Users className="h-6 w-6 text-green-600 mr-2" />
              For Our Valued Investors
            </h3>
            
            <div className="space-y-6 md:space-y-8">
              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-100 text-green-600">
                    <Globe className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-base md:text-lg font-medium text-gray-800">Champion a Greener Ethiopia</h4>
                  <p className="mt-2 text-sm md:text-base text-gray-600">
                    Directly contribute to vital environmental projects, including renewable energy and carbon offsetting initiatives. Your investment makes a tangible difference.
                  </p>
                </div>
              </div>
              
              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-100 text-green-600">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-base md:text-lg font-medium text-gray-800">Unlock Financial Growth</h4>
                  <p className="mt-2 text-sm md:text-base text-gray-600">
                    Benefit from the potential for returns through our attractive staking rewards system and the long-term growth of the GIG ecosystem.
                  </p>
                </div>
              </div>
              
              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-100 text-green-600">
                    <Users className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-base md:text-lg font-medium text-gray-800">Become Part of a Movement</h4>
                  <p className="mt-2 text-sm md:text-base text-gray-600">
                    Engage with a vibrant community of environmentally conscious individuals and actively participate in shaping the future direction of GIG Token through governance.
                  </p>
                </div>
              </div>
              
              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-100 text-green-600">
                    <Shield className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-base md:text-lg font-medium text-gray-800">Invest with Confidence</h4>
                  <p className="mt-2 text-sm md:text-base text-gray-600">
                    Our platform prioritizes security through rigorous smart contract audits, adherence to KYC/AML regulations, and transparent operational practices.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* For Businesses */}
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 md:mb-8 flex items-center">
              <Lightbulb className="h-6 w-6 text-green-600 mr-2" />
              For Visionary Ethiopian Businesses
            </h3>
            
            <div className="space-y-6 md:space-y-8">
              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-100 text-green-600">
                    <Lightbulb className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-base md:text-lg font-medium text-gray-800">Fuel Your Sustainable Vision</h4>
                  <p className="mt-2 text-sm md:text-base text-gray-600">
                    Access a critical stream of funding specifically designed to help your green and ethical business flourish.
                  </p>
                </div>
              </div>
              
              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-100 text-green-600">
                    <Handshake className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-base md:text-lg font-medium text-gray-800">Partner with Integrity</h4>
                  <p className="mt-2 text-sm md:text-base text-gray-600">
                    Align your business with a platform that champions fair trade, local job creation, and responsible environmental practices.
                  </p>
                </div>
              </div>
              
              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-100 text-green-600">
                    <Bridge className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-base md:text-lg font-medium text-gray-800">Connect to Global Capital</h4>
                  <p className="mt-2 text-sm md:text-base text-gray-600">
                    Tap into the extensive Ethiopian diaspora investment community, eager to support innovation and growth back home.
                  </p>
                </div>
              </div>
              
              {/* Testimonial or Highlight */}
              <div className="bg-green-50 rounded-lg p-4 md:p-6 border-l-4 border-green-600 mt-6 md:mt-8">
                <p className="italic text-sm md:text-base text-gray-700">
                  "GIG Token represents a revolutionary approach to funding sustainable businesses in Ethiopia, creating a direct bridge between the diaspora and local entrepreneurs."
                </p>
                <p className="mt-4 font-medium text-sm md:text-base text-gray-800">
                  — Ethiopian Business Leader
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Advantages;