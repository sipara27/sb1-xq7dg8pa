import React from 'react';
import SectionHeading from '../SectionHeading';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const faqs = [
    {
      question: 'What is GIG Token and what does the Green Investment Group (GIG) do?',
      answer: 'GIG Token is a blockchain-based investment tool created by the Green Investment Group (GIG) to democratize access to sustainable investments. GIG aims to accelerate sustainable economic growth and innovation using blockchain and AI-driven automation. The group focuses on providing transparent funding and operational support to small businesses, gig workers, impactful ventures, and diaspora communities, particularly targeting industries like Ethiopian coffee export, steel manufacturing, civil engineering/design outsourcing, and digital/AI technology services.'
    },
    {
      question: 'How can I use GIG Token?',
      answer: 'GIG Token allows individuals to participate in and benefit from sustainable projects across Ethiopia and the United States. It converts assets and project equities into digital tokens, enabling fractional investments. The token also facilitates transactions, supports DeFi (Decentralized Finance) activities like staking, lending, and borrowing, and empowers token holders to participate in governance decisions. You can manage your GIG Tokens and transaction history via the GIG Token Dashboard, which also provides access to resources like whitepapers and market insights.'
    },
    {
      question: 'What technologies does GIG use for its operations?',
      answer: 'GIG leverages a variety of technologies including blockchain (specifically Polygon network for GIG Token), AI-driven analytics, and automation tools like Telegram bots. Their tech stack includes Heroku for hosting, Flask for web applications, PostgreSQL for databases, and integrations with AI frameworks such as GPT-4 and OpenAI APIs. They utilize smart contracts for transparent and secure transactions, and the GIG Marketing Team Bot is used for campaign management, task assignment, client management, and automated alerts.'
    },
    {
      question: 'How does GIG mitigate risks for investments?',
      answer: 'GIG employs a phased funding disbursement tied directly to business performance and defined KPIs. This means funds are released incrementally as projects meet certain targets, ensuring early identification and management of operational challenges. They also use transparent monitoring with real-time analytics and reporting, alongside a decentralized governance structure to ensure collective oversight. Additionally, robust compliance and due diligence processes are in place to minimize legal and financial risks.'
    },
    {
      question: 'How can I deploy and integrate the GIG Marketing Team Bot for my startup?',
      answer: 'You can set up the GIG Marketing Team Bot by configuring permissions and inline mode via Telegram\'s BotFather. After setting commands and verifying bot creation, you should onboard your team through an orientation and demo of key functionalities. Launch a pilot campaign with a small project, collect feedback, and iterate. Then scale up, expand the campaign scope, and monitor regularly with analytics.'
    },
    {
      question: 'What kind of marketing strategies does GIG use?',
      answer: 'GIG uses a mix of digital and community-focused marketing strategies. These include hyper-personalized email campaigns, interactive content, micro-influencer partnerships, shoppable social media posts, local SEO, augmented reality previews, user-generated content campaigns, conversational marketing with chatbots, and leveraging Telegram for broadcasting updates, AMAs, and workshops via live streaming. They also utilize targeted Twitter/X and LinkedIn campaigns to attract grants, collaborators, and investors.'
    },
    {
      question: 'How can I stay updated with GIG\'s activities and engage with the community?',
      answer: 'You can stay updated through GIG\'s Telegram channels, which are used for announcements, project updates, live streams, and Q&A sessions. The GIG Token Dashboard also provides resources and market insights. You can engage with the community by participating in live streams, giving feedback, and using GIG\'s Telegram bots for queries and interactions. Additionally, staying active on social media platforms where GIG has a presence (like Twitter and LinkedIn) is encouraged.'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Find answers to common questions about GIG Token and our ecosystem"
          centered={true}
        />
        
        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden mx-4 md:mx-0"
            >
              <button
                className="w-full px-4 md:px-6 py-3 md:py-4 text-left flex justify-between items-center bg-white hover:bg-gray-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-medium text-sm md:text-base text-gray-900 pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-4 md:px-6 py-3 md:py-4 bg-gray-50">
                  <p className="text-sm md:text-base text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm md:text-base text-gray-600 px-4">
            Still have questions? Contact us at{' '}
            <a
              href="mailto:contact@greeninvestmentgroup.com"
              className="text-green-600 hover:text-green-700 font-medium"
            >
              contact@greeninvestmentgroups.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQ;