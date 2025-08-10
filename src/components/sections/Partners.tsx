import React, { useEffect, useRef, useState } from 'react';
import SectionHeading from '../SectionHeading';
import { ExternalLink } from 'lucide-react';

const Partners: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const partners = [
    {
      name: 'AbolTena Coffee Roasting and Packaging',
      logo: 'https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=200',
      description: 'Premium Ethiopian coffee roasting and packaging services',
      website: 'https://aboltena.com'
    },
    {
      name: 'Muday Marketing Solution',
      logo: '/photo_2024-07-23_13-07-57.jpg',
      description: 'Comprehensive marketing solutions and strategies',
      website: 'https://mudaymarketing.com'
    },
    {
      name: 'Pavepath Design',
      logo: '/Pave path Logo Icon.jpg',
      description: 'Innovative design and architectural solutions',
      website: 'https://pavepathdesign.com'
    },
    {
      name: 'Etraincon',
      logo: '/Etraincon',
      description: 'Training and consulting services',
      website: 'https://etraincon.com'
    },
    {
      name: 'Tekur Manufacturing',
      logo: 'https://images.pexels.com/photos/9800029/pexels-photo-9800029.jpeg?auto=compress&cs=tinysrgb&w=200',
      description: 'Quality manufacturing and production services',
      website: 'https://tekurmanufacturing.com'
    }
  ];

  return (
    <section id="partners" className="py-20 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Our Trusted Partners" 
          subtitle="We collaborate with leading organizations to create sustainable impact across Ethiopia"
          centered={true}
        />
        
        <div className="mt-16 overflow-hidden">
          <div className="flex space-x-4 md:space-x-8 animate-scroll-horizontal" style={{ width: 'calc(200% + 2rem)' }}>
            {partners.map((partner, index) => (
              <div 
                key={index}
                className="bg-gray-50 rounded-xl p-4 md:p-6 text-center transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group flex-shrink-0 w-64 md:w-80 cursor-pointer"
              >
                <div className="mb-4 flex justify-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden bg-white shadow-md group-hover:shadow-lg transition-shadow duration-300">
                    <img 
                      src={partner.logo} 
                      alt={`${partner.name} logo`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                <h3 className="text-base md:text-lg font-bold text-gray-800 mb-2 group-hover:text-green-600 transition-colors duration-300">
                  {partner.name}
                </h3>
                
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-3">
                  {partner.description}
                </p>
                
                <a 
                  href={partner.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-green-600 text-white px-3 py-1 rounded-full text-xs hover:bg-green-700 transition-colors"
                >
                  <ExternalLink className="h-3 w-3 mr-1" />
                  Website
                </a>
                
                <div className="mt-3 w-10 h-1 bg-green-600 mx-auto rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {partners.map((partner, index) => (
              <div 
                key={`duplicate-${index}`}
                className="bg-gray-50 rounded-xl p-4 md:p-6 text-center transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group flex-shrink-0 w-64 md:w-80 cursor-pointer"
              >
                <div className="mb-4 flex justify-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden bg-white shadow-md group-hover:shadow-lg transition-shadow duration-300">
                    <img 
                      src={partner.logo} 
                      alt={`${partner.name} logo`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                <h3 className="text-base md:text-lg font-bold text-gray-800 mb-2 group-hover:text-green-600 transition-colors duration-300">
                  {partner.name}
                </h3>
                
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-3">
                  {partner.description}
                </p>
                
                <a 
                  href={partner.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-green-600 text-white px-3 py-1 rounded-full text-xs hover:bg-green-700 transition-colors"
                >
                  <ExternalLink className="h-3 w-3 mr-1" />
                  Website
                </a>
                
                <div className="mt-3 w-10 h-1 bg-green-600 mx-auto rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;