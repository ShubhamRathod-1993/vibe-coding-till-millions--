import { motion } from 'framer-motion';
import { useState } from 'react';

const features = [
  {
    id: 1,
    title: 'Stunning Hero Section',
    description: 'Beautiful animated hero section that captures attention and delivers your message effectively.',
    icon: '🎨',
    details: 'Includes particle animations, smooth transitions, and responsive design that works on all devices.',
  },
  {
    id: 2,
    title: 'Responsive Navigation',
    description: 'Fully responsive navigation bar with mobile menu support and smooth animations.',
    icon: '📱',
    details: 'Automatically adapts to different screen sizes with a clean, intuitive interface.',
  },
  {
    id: 3,
    title: 'Modern Tech Stack',
    description: 'Built with React, TypeScript, Vite, and Tailwind CSS for optimal performance.',
    icon: '🚀',
    details: 'Leverages the latest web technologies for fast loading and smooth user experience.',
  },
  {
    id: 4,
    title: 'Production Ready',
    description: 'Complete backend with Express, proper error handling, and rate limiting.',
    icon: '🔧',
    details: 'Includes logging, validation, and security best practices out of the box.',
  },
  {
    id: 5,
    title: 'Easy Customization',
    description: 'Modular architecture makes it easy to extend and customize for your needs.',
    icon: '🛠️',
    details: 'Clean code organization with separate components, pages, and utilities.',
  },
  {
    id: 6,
    title: 'Docker Support',
    description: 'Ready-to-use Docker configuration for easy deployment and scaling.',
    icon: '🐳',
    details: 'Multi-stage builds and production-ready container configuration.',
  },
];

const FeaturesPage = () => {
  const [activeFeature, setActiveFeature] = useState<number | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', damping: 12, stiffness: 100 },
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            <span className="text-primary-600">Powerful</span> Features
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nexus comes packed with everything you need to build stunning web applications
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
              onClick={() => setActiveFeature(feature.id)}
            >
              <div className="mb-6">
                <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 text-center mb-2">
                  {feature.title}
                </h3>
              </div>
              <p className="text-gray-600 text-center mb-4 h-16">
                {feature.description}
              </p>
              
              {activeFeature === feature.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-500 italic">
                      {feature.details}
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-16 text-center"
        >
          <button
            onClick={() => setActiveFeature(null)}
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
          >
            Reset View
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default FeaturesPage;