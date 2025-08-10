import React from 'react';
import {
  MessageSquare,
  Linkedin,
  Facebook,
  Youtube,
  Instagram,
  Phone,
  MapPin,
  ExternalLink,
} from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'X (Twitter)',
      icon: () => (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      href: 'https://x.com/GIG_Ethio',
      color: 'hover:text-gray-900',
      bgColor: 'hover:bg-gray-900/20',
    },
    {
      name: 'Telegram',
      icon: MessageSquare,
      href: 'https://t.me/Greeninvestmentgroups',
      color: 'hover:text-blue-500',
      bgColor: 'hover:bg-blue-500/20',
    },
    {
      name: 'WhatsApp',
      icon: Phone,
      href: 'https://api.whatsapp.com/send?phone=14085053734',
      color: 'hover:text-green-500',
      bgColor: 'hover:bg-green-500/20',
    },
    {
      name: 'Instagram',
      icon: Instagram,
      href: 'https://www.instagram.com/greeninvestmentgroups/',
      color: 'hover:text-pink-500',
      bgColor: 'hover:bg-pink-500/20',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: 'https://www.linkedin.com/company/green-investment-groups',
      color: 'hover:text-blue-600',
      bgColor: 'hover:bg-blue-600/20',
    },
    {
      name: 'Facebook',
      icon: Facebook,
      href: 'https://web.facebook.com/profile.php?id=61576776887293',
      color: 'hover:text-blue-700',
      bgColor: 'hover:bg-blue-700/20',
    },
    {
      name: 'YouTube',
      icon: Youtube,
      href: 'https://www.youtube.com/@Greeninvestmentgroups',
      color: 'hover:text-red-500',
      bgColor: 'hover:bg-red-500/20',
    },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <img
                src="/GIG final-01.png"
                alt="Green Investment Group"
                className="h-10 w-10 md:h-12 md:w-12 mr-2 brightness-0 invert"
              />
              <span className="text-lg md:text-2xl font-bold text-white">
                Green Investment Group
              </span>
            </div>
            <p className="text-sm md:text-base text-gray-400 mb-4">
              Connecting Ethiopian diaspora investors with sustainable local
              businesses.
            </p>
            <p className="text-sm md:text-base text-gray-400">
              <a
                href="mailto:contact@greeninvestmentgroup.com"
                className="hover:text-green-400 transition-colors"
              >
                contact@greeninvestmentgroups.com
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-base md:text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://gig-invest.org/gig-token-whitepaperoverview"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700 transition-colors font-medium text-sm md:text-base"
                >
                  Read our white paper
                </a>
              </li>
              <li className="mt-4">
                <a
                  href="https://t.me/greeninvestmentgroup"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition-colors font-medium text-sm md:text-base"
                >
                  Join Our Community
                </a>
              </li>
            </ul>

            <div className="mt-6">
              <h4 className="text-sm font-semibold text-white mb-3">
                Follow Us
              </h4>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((platform) => (
                  <a
                    key={platform.name}
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-gray-400 ${platform.color} transition-all duration-300 transform hover:scale-125 hover:rotate-12 p-2 rounded-full ${platform.bgColor} border border-transparent hover:border-current animate-pulse hover:animate-none`}
                    title={platform.name}
                  >
                    {typeof platform.icon === 'function' ? (
                      <platform.icon />
                    ) : (
                      <platform.icon className="h-5 w-5" />
                    )}
                    <span className="sr-only">{platform.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-base md:text-lg font-semibold text-white mb-4 flex items-center">
              <MapPin className="h-5 w-5 mr-2 text-green-400" />
              Our Location
            </h3>
            <div className="bg-gray-800 rounded-lg p-4 border-l-4 border-green-500">
              <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                Bole Bulbula 93 Mazoria
                <br />
                Kidus Buzayehu Commercial
                <br />
                5th Floor
                <br />
                <span className="text-green-400 font-medium">
                  Addis Ababa, Ethiopia
                </span>
              </p>
              <div className="mt-4">
                <a
                  href="https://maps.app.goo.gl/UrUYVrKS6KYSgups8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors text-sm"
                >
                  <ExternalLink className="h-4 w-4 mr-1" />
                  View on Map
                </a>
              </div>
              <div className="mt-4 rounded-lg overflow-hidden relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.6177234567!2d38.7614!3d9.0192!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef5ab402d%3A0x8467b6b037a24d49!2sBole%20Bulbula%2C%20Addis%20Ababa%2C%20Ethiopia!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                  width="100%"
                  height="150"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded"
                ></iframe>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-base md:text-lg font-semibold text-white mb-4">
              Contact Info
            </h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone className="h-4 w-4 text-green-400 mr-2" />
                <a
                  href="https://api.whatsapp.com/send?phone=14085053734"
                  className="text-gray-300 hover:text-green-400 transition-colors text-sm"
                >
                  +1 (408) 505-3734
                </a>
              </div>
              <div className="flex items-center">
                <MessageSquare className="h-4 w-4 text-green-400 mr-2" />
                <a
                  href="https://t.me/Greeninvestmentgroups"
                  className="text-gray-300 hover:text-green-400 transition-colors text-sm"
                >
                  Telegram Support
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm md:text-base text-center md:text-left">
            © {currentYear} Green Investment Group. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
