import React, { useState } from 'react';
import SectionHeading from '../SectionHeading';
import Button from '../Button';
import GIGPlatformForm from '../forms/GIGPlatformForm';
import FundingApplicationForm from '../forms/FundingApplicationForm';
import InvestmentForm from '../forms/InvestmentForm';
import { 
  BarChart, Users, Rocket, Globe, TrendingDown, 
  LayoutDashboard, Search, ShieldCheck, Wallet, 
  LineChart 
} from 'lucide-react';
import FeatureCard from '../FeatureCard';

const Features: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'investors' | 'businesses' | 'platform'>('investors');
  const [gigFormOpen, setGigFormOpen] = useState(false);
  const [fundingFormOpen, setFundingFormOpen] = useState(false);
  const [investFormOpen, setInvestFormOpen] = useState(false);
  
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Unlock a World of Opportunity. Seamlessly." 
          centered={true}
        />
        
        {/* Tabs */}
        <div className="flex flex-wrap justify-center mb-8 md:mb-12 px-4">
          <button
            className={`px-4 md:px-6 py-2 md:py-3 font-medium rounded-t-lg transition-colors text-sm md:text-base ${
              activeTab === 'investors' 
                ? 'bg-white text-green-600 shadow-sm' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            onClick={() => setActiveTab('investors')}
          >
            For Investors
          </button>
          <button
            className={`px-4 md:px-6 py-2 md:py-3 font-medium rounded-t-lg transition-colors text-sm md:text-base ${
              activeTab === 'businesses' 
                ? 'bg-white text-green-600 shadow-sm' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            onClick={() => setActiveTab('businesses')}
          >
            For Businesses
          </button>
          <button
            className={`px-4 md:px-6 py-2 md:py-3 font-medium rounded-t-lg transition-colors text-sm md:text-base ${
              activeTab === 'platform' 
                ? 'bg-white text-green-600 shadow-sm' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            onClick={() => setActiveTab('platform')}
          >
            GIG Platform
          </button>
        </div>
        
        {/* Tab Content */}
        <div className="bg-white rounded-lg shadow-md p-4 md:p-8">
          {activeTab === 'investors' && (
            <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 animate-fadeIn">
              <FeatureCard 
                title="Invest in Vetted Businesses"
                description="Use GIG Tokens to directly support a curated portfolio of promising Ethiopian enterprises making a real-world impact."
                icon={BarChart}
              />
              <FeatureCard 
                title="Earn Attractive Staking Rewards"
                description="Stake your GIG Tokens to generate passive income while contributing to the long-term success of our projects."
                icon={LineChart}
              />
              <FeatureCard 
                title="Shape the Future with Governance Rights"
                description="As a GIG Token holder, your voice matters. Participate in key decision-making processes, including voting on business proposals."
                icon={Users}
              />
              <FeatureCard 
                title="Hold and Trade with Ease"
                description="GIG Tokens are ERC-20 compliant, allowing them to be easily stored in compatible wallets and traded on various exchanges."
                icon={Wallet}
              />
              <div className="bg-green-50 rounded-lg p-4 md:p-6 flex flex-col justify-center">
                <h3 className="text-lg md:text-xl font-semibold mb-4 text-green-800">Ready to Invest?</h3>
                <p className="text-sm md:text-base text-green-700 mb-4">
                  Start your investment journey with GIG Token today and be part of Ethiopia's sustainable future.
                </p>
                <Button 
                  variant="primary" 
                  className="mt-auto bg-green-600 text-white hover:bg-green-700 transition-colors text-sm md:text-base"
                  onClick={() => setInvestFormOpen(true)}
                >
                  Invest Now
                </Button>
              </div>
            </div>
          )}
          
          {activeTab === 'businesses' && (
            <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 animate-fadeIn">
              <FeatureCard 
                title="Accelerate Your Growth with Efficient Funding"
                description="Secure the capital you need quickly and efficiently to scale your operations and impact."
                icon={Rocket}
              />
              <FeatureCard 
                title="Gain Unprecedented Global Exposure"
                description="Connect with a dedicated network of diaspora investors eager to support Ethiopian innovation."
                icon={Globe}
              />
              <FeatureCard 
                title="Reduce Funding Costs"
                description="Benefit from significantly lower transaction fees compared to traditional financing channels."
                icon={TrendingDown}
              />
              <div className="bg-green-50 rounded-lg p-4 md:p-6 flex flex-col justify-center">
                <h3 className="text-lg md:text-xl font-semibold mb-4 text-green-800">Ready to Apply?</h3>
                <p className="text-sm md:text-base text-green-700 mb-4">
                  If you're an Ethiopian enterprise focused on sustainability and growth, we want to hear from you.
                </p>
                <button 
                  className="mt-auto bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition-colors text-sm md:text-base"
                  onClick={() => setFundingFormOpen(true)}
                >
                  Apply for Funding
                </button>
              </div>
            </div>
          )}
          
          {activeTab === 'platform' && (
            <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 animate-fadeIn">
              <FeatureCard 
                title="Intuitive All-in-One Control Panel"
                description="Our user-friendly dashboard simplifies the entire experience, allowing you to manage your investments, buy tokens, and track performance in one place."
                icon={LayoutDashboard}
              />
              <FeatureCard 
                title="Real-Time Portfolio Monitoring"
                description="Check your GIG Token balance instantly and review a comprehensive history of all your transactions for complete transparency."
                icon={Search}
              />
              <FeatureCard 
                title="Actionable Market Insights"
                description="Stay informed with real-time GIG Token price updates and utilize analytical tools with dynamic trend charts to assess market conditions."
                icon={LineChart}
              />
              <FeatureCard 
                title="Seamless & Secure Wallet Integration"
                description="Connect your Web3 wallet (like MetaMask) effortlessly to get started with the GIG Token ecosystem."
                icon={ShieldCheck}
              />
              <div className="bg-green-50 rounded-lg p-4 md:p-6 flex flex-col justify-center">
                <h3 className="text-lg md:text-xl font-semibold mb-4 text-green-800">Access GIG Dashboard</h3>
                <p className="text-sm md:text-base text-green-700 mb-4">
                  Experience our comprehensive platform with real-time analytics and portfolio management tools.
                </p>
                <Button 
                  variant="primary" 
                  className="mt-auto bg-green-600 text-white hover:bg-green-700 transition-colors text-sm md:text-base"
                  onClick={() => setGigFormOpen(true)}
                >
                  GIG Dashboard
                </Button>
              </div>
            </div>
          )}
        </div>
        
        {/* Forms */}
        <GIGPlatformForm isOpen={gigFormOpen} onClose={() => setGigFormOpen(false)} />
        <FundingApplicationForm isOpen={fundingFormOpen} onClose={() => setFundingFormOpen(false)} />
        <InvestmentForm isOpen={investFormOpen} onClose={() => setInvestFormOpen(false)} />
      </div>
    </section>
  );
};

export default Features;