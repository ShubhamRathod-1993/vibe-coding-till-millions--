import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const Tokenomics = () => {
  const data = [
    { name: 'Community', value: 60, color: '#3f308a' },
    { name: 'Development', value: 20, color: '#00bcd4' },
    { name: 'Marketing', value: 15, color: '#f38020' },
    { name: 'Team', value: 5, color: '#4caf50' },
  ];

  const allocation = [
    { category: 'Liquidity Pool', percentage: '40%', description: 'Locked for 2 years' },
    { category: 'Staking Rewards', percentage: '25%', description: 'Vesting over 3 years' },
    { category: 'Ecosystem Fund', percentage: '20%', description: 'For partnerships and development' },
    { category: 'Community Airdrops', percentage: '10%', description: 'Ongoing distribution' },
    { category: 'Team & Advisors', percentage: '5%', description: '1 year cliff, 4 year vesting' },
  ];

  return (
    <section id="tokenomics" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary mb-4">Tokenomics</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our transparent tokenomics ensure fair distribution and long-term sustainability
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-gray-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-6">Token Distribution</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 space-y-3">
              {data.map((item, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-3" style={{ backgroundColor: item.color }}></div>
                  <span className="font-medium">{item.name}</span>
                  <span className="ml-auto font-bold">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-6">Key Metrics</h3>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-gray-600">Total Supply</p>
                    <p className="text-3xl font-bold text-primary">1,000,000,000</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-600">Circulating Supply</p>
                    <p className="text-3xl font-bold text-secondary">600,000,000</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h4 className="font-semibold mb-4">Token Details</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Blockchain</span>
                    <span className="font-medium">Ethereum</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Token Standard</span>
                    <span className="font-medium">ERC-20</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Contract Address</span>
                    <span className="font-medium text-sm">0x123...abc</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Decimals</span>
                    <span className="font-medium">18</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-50 rounded-xl p-8">
          <h3 className="text-2xl font-bold mb-6">Allocation Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 font-semibold text-gray-600">Category</th>
                  <th className="text-left py-3 font-semibold text-gray-600">Percentage</th>
                  <th className="text-left py-3 font-semibold text-gray-600">Details</th>
                </tr>
              </thead>
              <tbody>
                {allocation.map((item, index) => (
                  <tr key={index} className="border-b last:border-none">
                    <td className="py-4 font-medium">{item.category}</td>
                    <td className="py-4">{item.percentage}</td>
                    <td className="py-4 text-gray-600">{item.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <button className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-opacity-90 transition-all font-medium">
            View Full Tokenomics
          </button>
        </div>
      </div>
    </section>
  );
};

export default Tokenomics;