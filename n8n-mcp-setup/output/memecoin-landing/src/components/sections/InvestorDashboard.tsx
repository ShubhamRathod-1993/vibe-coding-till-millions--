import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowDown, DollarSign, Users, BarChart2, PieChart, TrendingUp, Clock } from 'lucide-react';

const InvestorDashboard = () => {
  const marketData = {
    price: '$0.0045',
    change: '+12.35%',
    marketCap: '$45,000,000',
    volume: '$12,500,000',
    holders: '65,248',
    transactions: '1,234,567',
  };

  const priceHistory = [
    { time: '1D', price: '$0.0042', change: '+7.14%' },
    { time: '7D', price: '$0.0038', change: '+18.42%' },
    { time: '30D', price: '$0.0032', change: '+40.63%' },
    { time: '90D', price: '$0.0025', change: '+80.00%' },
    { time: '1Y', price: '$0.0012', change: '+275.00%' },
  ];

  const socialMetrics = [
    { platform: 'Twitter', followers: '52,487', engagement: '12.5%', icon: <Twitter className="text-blue-400" /> },
    { platform: 'Telegram', followers: '32,891', engagement: '8.3%', icon: <Telegram className="text-blue-500" /> },
    { platform: 'Discord', followers: '28,456', engagement: '15.2%', icon: <Discord className="text-indigo-500" /> },
    { platform: 'Reddit', followers: '18,723', engagement: '6.8%', icon: <Reddit className="text-orange-500" /> },
  ];

  const newsItems = [
    {
      title: 'Memecoin Lists on Major Exchange',
      source: 'CoinDesk',
      date: '2 hours ago',
      impact: 'positive'
    },
    {
      title: 'New Partnership Announced',
      source: 'Crypto News',
      date: '1 day ago',
      impact: 'positive'
    },
    {
      title: 'Market Analysis: Meme Coins Surge',
      source: 'Bloomberg',
      date: '3 days ago',
      impact: 'neutral'
    },
  ];

  return (
    <section id="investor-dashboard" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary mb-4">Investor Dashboard</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real-time market data and insights for informed investment decisions
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold">MEMECOIN (MEME)</h3>
                  <p className="text-gray-600">Real-time Market Data</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Last Updated</p>
                  <p className="font-medium">Just Now</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white rounded-lg p-4 text-center">
                  <p className="text-gray-600 text-sm mb-1">Price</p>
                  <p className="text-2xl font-bold text-primary">{marketData.price}</p>
                  <p className={`text-sm ${marketData.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                    {marketData.change} <ArrowUp className="inline" size={14} />
                  </p>
                </div>
                
                <div className="bg-white rounded-lg p-4 text-center">
                  <p className="text-gray-600 text-sm mb-1">Market Cap</p>
                  <p className="text-2xl font-bold text-secondary">{marketData.marketCap}</p>
                  <p className="text-sm text-green-500">
                    <ArrowUp className="inline" size={14} /> 5.2%
                  </p>
                </div>
                
                <div className="bg-white rounded-lg p-4 text-center">
                  <p className="text-gray-600 text-sm mb-1">24h Volume</p>
                  <p className="text-2xl font-bold text-accent">{marketData.volume}</p>
                  <p className="text-sm text-green-500">
                    <ArrowUp className="inline" size={14} /> 18.7%
                  </p>
                </div>
                
                <div className="bg-white rounded-lg p-4 text-center">
                  <p className="text-gray-600 text-sm mb-1">Holders</p>
                  <p className="text-2xl font-bold text-success">{marketData.holders}</p>
                  <p className="text-sm text-green-500">
                    <ArrowUp className="inline" size={14} /> 3.8%
                  </p>
                </div>
              </div>
              
              <div className="h-64 bg-white rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <BarChart2 size={48} className="mx-auto mb-2" />
                  <p>Interactive Price Chart</p>
                  <p className="text-sm mt-1">Historical data visualization</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">Price History</h3>
                <div className="space-y-3">
                  {priceHistory.map((item, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-white rounded-lg">
                      <div>
                        <p className="font-medium">{item.time}</p>
                        <p className="text-sm text-gray-600">{item.price}</p>
                      </div>
                      <div className={`font-bold ${item.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                        {item.change}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">Token Distribution</h3>
                <div className="h-48 bg-white rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <PieChart size={48} className="mx-auto mb-2" />
                    <p>Distribution Chart</p>
                    <p className="text-sm mt-1">Holders breakdown</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-bold mb-4">Social Metrics</h3>
              <div className="space-y-4">
                {socialMetrics.map((metric, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        {metric.icon}
                      </div>
                      <div>
                        <p className="font-medium">{metric.platform}</p>
                        <p className="text-sm text-gray-600">{metric.followers} followers</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-500">{metric.engagement}</p>
                      <p className="text-xs text-gray-600">engagement</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">Latest News</h3>
              <div className="space-y-4">
                {newsItems.map((news, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 5 }}
                    className={`p-3 rounded-lg ${news.impact === 'positive' ? 'bg-green-50' : news.impact === 'negative' ? 'bg-red-50' : 'bg-blue-50'}`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-sm">{news.title}</h4>
                      <span className={`text-xs font-bold ${news.impact === 'positive' ? 'text-green-600' : news.impact === 'negative' ? 'text-red-600' : 'text-blue-600'}`}>
                        {news.impact.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="text-xs text-gray-600">
                        <p>{news.source}</p>
                        <p>{news.date}</p>
                      </div>
                      <button className="text-xs bg-primary text-white px-2 py-1 rounded">Read</button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-8 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="text-2xl font-bold mb-2">Invest with Confidence</h3>
              <p className="text-lg opacity-90">Access premium analytics and insights</p>
            </div>
            <button className="bg-white text-primary px-8 py-3 rounded-lg hover:bg-opacity-90 transition-all font-medium flex items-center space-x-2">
              <TrendingUp size={20} />
              <span>Get Premium Access</span>
            </button>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <button className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-opacity-90 transition-all font-medium">
            View Full Dashboard
          </button>
        </div>
      </div>
    </section>
  );
};

export default InvestorDashboard;