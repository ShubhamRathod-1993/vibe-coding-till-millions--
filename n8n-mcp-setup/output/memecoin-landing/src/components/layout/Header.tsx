import React from 'react';
import { Wallet } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-primary">🐕 MEMECOIN</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <nav className="hidden md:flex space-x-8">
              <a href="#tokenomics" className="text-gray-700 dark:text-gray-300 hover:text-primary transition-colors">Tokenomics</a>
              <a href="#roadmap" className="text-gray-700 dark:text-gray-300 hover:text-primary transition-colors">Roadmap</a>
              <a href="#nfts" className="text-gray-700 dark:text-gray-300 hover:text-primary transition-colors">NFTs</a>
              <a href="#community" className="text-gray-700 dark:text-gray-300 hover:text-primary transition-colors">Community</a>
            </nav>
            <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-all flex items-center space-x-2">
              <Wallet size={18} />
              <span>Connect Wallet</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;