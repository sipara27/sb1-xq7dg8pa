import React from 'react';
import SectionHeading from '../SectionHeading';
import { MessageSquare, Vote, Megaphone } from 'lucide-react';

const Community: React.FC = () => {
  return (
    <section id="community" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Be Part of a Movement That's Growing More Than Just Portfolios" 
          subtitle="The GIG community is the lifeblood of our ecosystem—a vibrant network of investors, entrepreneurs, and advocates united by a shared vision for a sustainable and prosperous Ethiopia."
          centered={true}
        />
        
        <div className="mt-8 md:mt-12 grid sm:grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {/* Feature 1 */}
          <div className="bg-gray-50 rounded-lg p-6 md:p-8 shadow-sm transform transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 mx-auto mb-6">
              <MessageSquare className="h-8 w-8" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-center text-gray-800 mb-4">Engage in Active Dialogue</h3>
            <p className="text-sm md:text-base text-gray-600 text-center">
              Join our online forums and social media channels to connect with fellow members, share insights, discuss proposals, and stay informed about the latest developments.
            </p>
          </div>
          
          {/* Feature 2 */}
          <div className="bg-gray-50 rounded-lg p-6 md:p-8 shadow-sm transform transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 mx-auto mb-6">
              <Vote className="h-8 w-8" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-center text-gray-800 mb-4">Exercise Your Governance Rights</h3>
            <p className="text-sm md:text-base text-gray-600 text-center">
              As a token holder, you have a direct say in the evolution of GIG. Participate in voting on key investment strategies and business proposals.
            </p>
          </div>
          
          {/* Feature 3 */}
          <div className="bg-gray-50 rounded-lg p-6 md:p-8 shadow-sm transform transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 mx-auto mb-6">
              <Megaphone className="h-8 w-8" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-center text-gray-800 mb-4">Become a GIG Ambassador</h3>
            <p className="text-sm md:text-base text-gray-600 text-center">
              Help us expand our reach and impact through our ambassador and referral programs, encouraging greater diaspora participation.
            </p>
          </div>
        </div>
        
        {/* Join Us Button */}
        <div className="mt-12 md:mt-16 text-center">
          <div className="mb-8">
            <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-6">Join Our Growing Community</h3>
            <a 
              href="https://t.me/greeninvestmentgroup" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Join Us - Be part of Ethiopia's sustainable future
            </a>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <div className="flex items-center bg-gray-100 rounded-full px-4 md:px-6 py-2">
              <span className="font-bold text-green-600 mr-2">5K+</span>
              <span className="text-sm md:text-base text-gray-600">Community Members</span>
            </div>
            <div className="flex items-center bg-gray-100 rounded-full px-4 md:px-6 py-2">
              <span className="font-bold text-green-600 mr-2">5</span>
              <span className="text-sm md:text-base text-gray-600">Business Partners</span>
            </div>
            <div className="flex items-center bg-gray-100 rounded-full px-4 md:px-6 py-2">
              <span className="font-bold text-green-600 mr-2">2</span>
              <span className="text-sm md:text-base text-gray-600">Countries Represented</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;