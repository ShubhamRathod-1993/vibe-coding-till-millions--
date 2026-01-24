import React from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, Rocket, Target, Flag } from 'lucide-react';

const Roadmap = () => {
  const phases = [
    {
      quarter: 'Q1 2024',
      title: 'Launch & Foundation',
      status: 'completed',
      icon: <Check className="text-green-500" />,
      items: [
        'Token launch on Ethereum',
        'Initial exchange listings',
        'Community building (10K members)',
        'Website and social media setup',
      ]
    },
    {
      quarter: 'Q2 2024',
      title: 'Ecosystem Growth',
      status: 'in-progress',
      icon: <Clock className="text-blue-500" />,
      items: [
        'NFT marketplace launch',
        'Staking platform development',
        'Strategic partnerships',
        'Community expansion (50K members)',
      ]
    },
    {
      quarter: 'Q3 2024',
      title: 'Utility Expansion',
      status: 'upcoming',
      icon: <Rocket className="text-orange-500" />,
      items: [
        'Merchant adoption program',
        'Gaming integration',
        'Mobile wallet app',
        'Global marketing campaign',
      ]
    },
    {
      quarter: 'Q4 2024',
      title: 'Global Dominance',
      status: 'upcoming',
      icon: <Target className="text-purple-500" />,
      items: [
        'Major exchange listings',
        'Cross-chain expansion',
        'Community governance',
        'Ecosystem maturity',
      ]
    },
    {
      quarter: '2025',
      title: 'Future Vision',
      status: 'upcoming',
      icon: <Flag className="text-red-500" />,
      items: [
        'Mainstream adoption',
        'Real-world utility expansion',
        'Global meme economy leadership',
        'Continuous innovation',
      ]
    }
  ];

  return (
    <section id="roadmap" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary mb-4">Our Roadmap</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join us on our journey to revolutionize the meme economy
          </p>
        </div>
        
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gray-300 transform -translate-x-1/2"></div>
          
          <div className="space-y-16">
            {phases.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className="md:w-1/2 mb-8 md:mb-0">
                  <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-4 ${phase.status === 'completed' ? 'bg-green-100' : phase.status === 'in-progress' ? 'bg-blue-100' : 'bg-gray-100'}`}>
                    <div className="w-16 h-16 rounded-full flex items-center justify-center bg-white shadow-lg">
                      {phase.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{phase.title}</h3>
                  <p className="text-primary font-medium mb-4">{phase.quarter}</p>
                  <ul className="space-y-2">
                    {phase.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <button className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-opacity-90 transition-all font-medium">
            Join the Journey
          </button>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;