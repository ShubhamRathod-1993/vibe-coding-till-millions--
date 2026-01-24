import React from 'react';
import { motion } from 'framer-motion';
import { Twitter, Telegram, Discord, Instagram, Users, MessageCircle, Award, Gift } from 'lucide-react';

const CommunityHub = () => {
  const socialLinks = [
    { name: 'Twitter', icon: <Twitter className="text-blue-400" />, url: '#', members: '50K+' },
    { name: 'Telegram', icon: <Telegram className="text-blue-500" />, url: '#', members: '30K+' },
    { name: 'Discord', icon: <Discord className="text-indigo-500" />, url: '#', members: '25K+' },
    { name: 'Instagram', icon: <Instagram className="text-pink-500" />, url: '#', members: '15K+' },
  ];

  const communityStats = [
    { value: '100K+', label: 'Total Members', icon: <Users className="text-primary" /> },
    { value: '50M+', label: 'Messages Sent', icon: <MessageCircle className="text-secondary" /> },
    { value: '10K+', label: 'Active Contributors', icon: <Award className="text-accent" /> },
    { value: '$1M+', label: 'Community Rewards', icon: <Gift className="text-success" /> },
  ];

  const events = [
    {
      title: 'Weekly AMA',
      date: 'Every Friday',
      time: '4:00 PM UTC',
      description: 'Ask the team anything about the project',
      platform: 'Discord'
    },
    {
      title: 'NFT Giveaway',
      date: 'Monthly',
      time: 'Random',
      description: 'Win exclusive NFTs and rewards',
      platform: 'Twitter'
    },
    {
      title: 'Community Vote',
      date: 'Quarterly',
      time: 'TBD',
      description: 'Shape the future of the project',
      platform: 'Discord'
    },
  ];

  return (
    <section id="community" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary mb-4">Community Hub</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join our vibrant community and be part of the meme revolution
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-bold mb-6">Join Our Social Networks</h3>
            <div className="space-y-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      {social.icon}
                    </div>
                    <div>
                      <p className="font-semibold">{social.name}</p>
                      <p className="text-sm text-gray-500">{social.members} members</p>
                    </div>
                  </div>
                  <div className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                    Join Now
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-6">Community Statistics</h3>
            <div className="grid grid-cols-2 gap-4">
              {communityStats.map((stat, index) => (
                <div key={index} className="bg-white rounded-lg p-6 text-center shadow-sm">
                  <div className="flex justify-center mb-3">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-8 mb-12">
          <h3 className="text-2xl font-bold mb-6">Upcoming Events</h3>
          <div className="space-y-6">
            {events.map((event, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-primary text-white rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-xl">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">{event.title}</h4>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                    <span>{event.date}</span>
                    <span>•</span>
                    <span>{event.time}</span>
                    <span>•</span>
                    <span>{event.platform}</span>
                  </div>
                  <p className="text-gray-700">{event.description}</p>
                </div>
                <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-all text-sm">
                  Join Event
                </button>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-8 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="text-2xl font-bold mb-2">Become a Community Leader</h3>
              <p className="text-lg opacity-90">Join our ambassador program and earn rewards</p>
            </div>
            <button className="bg-white text-primary px-8 py-3 rounded-lg hover:bg-opacity-90 transition-all font-medium flex items-center space-x-2">
              <Award size={20} />
              <span>Apply Now</span>
            </button>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <button className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-opacity-90 transition-all font-medium">
            Join the Community
          </button>
        </div>
      </div>
    </section>
  );
};

export default CommunityHub;