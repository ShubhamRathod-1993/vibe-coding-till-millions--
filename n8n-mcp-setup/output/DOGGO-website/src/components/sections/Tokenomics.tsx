import { motion } from 'framer-motion'
import { siteConfig } from '@/config/site'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { formatNumber } from '@/lib/utils'

export function Tokenomics() {
  const tokenomicsData = siteConfig.tokenomics.distribution.map(item => ({
    name: item.name,
    value: item.value,
    color: item.color
  }))

  const features = [
    {
      title: "Fair Distribution",
      description: "40% allocated to community rewards and growth",
      icon: "🎁"
    },
    {
      title: "Staking Rewards", 
      description: "25% reserved for staking rewards to incentivize holders",
      icon: "💰"
    },
    {
      title: "Team Commitment",
      description: "15% for team with vesting schedule to ensure long-term commitment",
      icon: "👥"
    }
  ]

  return (
    <section id="tokenomics" className="py-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            <span className="text-gradient">Tokenomics</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transparent and fair token distribution designed for long-term growth
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="w-full h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={tokenomicsData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      fill="#8884d8"
                      paddingAngle={2}
                      dataKey="value"
                      labelLine={false}
                    >
                      {tokenomicsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ 
                        backgroundColor: 'rgba(10, 10, 10, 0.9)',
                        borderRadius: '8px',
                        border: 'none'
                      }}
                      itemStyle={{ color: '#f5f5f5' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl font-bold text-text dark:text-text-dark mb-2">
                    {formatNumber(siteConfig.tokenomics.totalSupply)}
                  </div>
                  <div className="text-sm text-muted-foreground">Total Supply</div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-background dark:bg-background-dark p-6 rounded-2xl border border-border/40"
            >
              <h3 className="text-2xl font-bold text-text dark:text-text-dark mb-4">Token Distribution</h3>
              <div className="space-y-4">
                {siteConfig.tokenomics.distribution.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-4 h-4 rounded-full mr-3" style={{ backgroundColor: item.color }}></div>
                      <div>
                        <div className="font-medium text-text dark:text-text-dark">{item.name}</div>
                        <div className="text-sm text-muted-foreground">{item.value}%</div>
                      </div>
                    </div>
                    <div className="font-bold text-text dark:text-text-dark">{item.value}%</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              {features.map((feature, index) => (
                <div key={index} className="bg-muted p-4 rounded-xl text-center">
                  <div className="text-3xl mb-2">{feature.icon}</div>
                  <h4 className="font-semibold text-text dark:text-text-dark mb-1">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 bg-gradient-to-r from-primary/10 to-secondary/10 p-8 rounded-2xl border border-primary/20"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-text dark:text-text-dark mb-4">Why DoggoCoin?</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-success mr-2 mt-1">✓</span>
                  <span>Transparent tokenomics with fair distribution</span>
                </li>
                <li className="flex items-start">
                  <span className="text-success mr-2 mt-1">✓</span>
                  <span>Strong community focus and governance</span>
                </li>
                <li className="flex items-start">
                  <span className="text-success mr-2 mt-1">✓</span>
                  <span>Attractive staking rewards for long-term holders</span>
                </li>
                <li className="flex items-start">
                  <span className="text-success mr-2 mt-1">✓</span>
                  <span>Low transaction fees on Ethereum network</span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <div className="text-8xl font-black text-gradient mb-4">
                {siteConfig.token.symbol}
              </div>
              <p className="text-muted-foreground">The meme coin with real utility</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}