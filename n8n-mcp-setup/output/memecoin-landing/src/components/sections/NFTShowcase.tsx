import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Heart, ShoppingCart, Eye } from 'lucide-react';

const NFTShowcase = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const nfts = [
    {
      id: 1,
      name: 'Golden Meme',
      price: '2.5 ETH',
      rarity: 'Legendary',
      image: 'https://via.placeholder.com/300x300/FFD700/000000?text=🐕',
      attributes: ['Unique', 'Limited Edition', 'Special Powers']
    },
    {
      id: 2,
      name: 'Silver Meme',
      price: '1.2 ETH',
      rarity: 'Epic',
      image: 'https://via.placeholder.com/300x300/C0C0C0/000000?text=🐕',
      attributes: ['Rare', 'Collectible', 'Bonus Rewards']
    },
    {
      id: 3,
      name: 'Bronze Meme',
      price: '0.5 ETH',
      rarity: 'Common',
      image: 'https://via.placeholder.com/300x300/CD7F32/000000?text=🐕',
      attributes: ['Standard', 'Community Favorite', 'Staking Benefits']
    },
    {
      id: 4,
      name: 'Diamond Meme',
      price: '5 ETH',
      rarity: 'Mythic',
      image: 'https://via.placeholder.com/300x300/00BFFF/000000?text=🐕',
      attributes: ['Ultra Rare', 'VIP Access', 'Governance Rights']
    },
    {
      id: 5,
      name: 'Platinum Meme',
      price: '3 ETH',
      rarity: 'Legendary',
      image: 'https://via.placeholder.com/300x300/E5E4E2/000000?text=🐕',
      attributes: ['Exclusive', 'High Value', 'Special Events']
    },
    {
      id: 6,
      name: 'Ruby Meme',
      price: '1.8 ETH',
      rarity: 'Epic',
      image: 'https://via.placeholder.com/300x300/9B111E/FFFFFF?text=🐕',
      attributes: ['Vibrant', 'Community Leader', 'Bonus Multiplier']
    },
  ];
  
  const filters = [
    { id: 'all', name: 'All' },
    { id: 'legendary', name: 'Legendary' },
    { id: 'epic', name: 'Epic' },
    { id: 'common', name: 'Common' },
  ];
  
  const filteredNFTs = activeFilter === 'all' 
    ? nfts 
    : nfts.filter(nft => nft.rarity.toLowerCase() === activeFilter);

  return (
    <section id="nfts" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary mb-4">NFT Collection</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our exclusive NFTs with unique utilities and benefits
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search NFTs..." 
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary w-64"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            </div>
            <div className="flex space-x-2">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-lg flex items-center space-x-2 ${activeFilter === filter.id ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700'}`}
                >
                  <Filter size={16} />
                  <span>{filter.name}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="text-right">
            <p className="text-gray-600">Showing {filteredNFTs.length} of {nfts.length} NFTs</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNFTs.map((nft) => (
            <motion.div
              key={nft.id}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-50 rounded-xl overflow-hidden shadow-lg"
            >
              <div className="relative">
                <img src={nft.image} alt={nft.name} className="w-full h-64 object-cover" />
                <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
                  {nft.rarity}
                </div>
                <div className="absolute top-4 left-4 flex space-x-2">
                  <button className="bg-white bg-opacity-80 p-2 rounded-full hover:bg-opacity-100 transition-all">
                    <Heart size={18} className="text-red-500" />
                  </button>
                  <button className="bg-white bg-opacity-80 p-2 rounded-full hover:bg-opacity-100 transition-all">
                    <Eye size={18} className="text-blue-500" />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold">{nft.name}</h3>
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">{nft.price}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {nft.attributes.map((attr, index) => (
                    <span key={index} className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs">
                      {attr}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-2">
                  <button className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-opacity-90 transition-all flex items-center justify-center space-x-2">
                    <ShoppingCart size={18} />
                    <span>Buy Now</span>
                  </button>
                  <button className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-lg transition-all flex items-center justify-center">
                    <Eye size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <button className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-opacity-90 transition-all font-medium">
            View All NFTs
          </button>
        </div>
      </div>
    </section>
  );
};

export default NFTShowcase;