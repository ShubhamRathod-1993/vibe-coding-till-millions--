import { motion } from 'framer-motion'
import { PieChart, DollarSign, Shield, Fire, Gift, TrendingUp } from 'lucide-react'

export default function TokenomicsSection() {
  const tokenomicsData = [
    { name: 'Community Rewards', value: 40, color: 'text-accent', icon: Gift },
    { name: 'Liquidity Pool', value: 25, color: 'text-secondary', icon: DollarSign },
    { name: 'Development', value: 15, color: 'text-success', icon: Shield },
    { name: 'Marketing', value: 10, color: 'text-warning', icon: TrendingUp },
    { name: 'Burn', value: 10, color: 'text-danger', icon: Fire },
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-accent to-secondary">
            TOKENOMICS
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Fair distribution, sustainable growth, and community-focused economics
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="w-80 h-80 mx-auto relative">
              <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                {tokenomicsData.map((item, index) => {
                  const cumulativeValue = tokenomicsData.slice(0, index).reduce((sum, item) => sum + item.value, 0)
                  const startAngle = cumulativeValue * 3.6
                  const endAngle = (cumulativeValue + item.value) * 3.6
                  const largeArcFlag = item.value > 50 ? 1 : 0

                  const startX = 18 + 18 * Math.cos((startAngle - 90) * Math.PI / 180)
                  const startY = 18 + 18 * Math.sin((startAngle - 90) * Math.PI / 180)
                  const endX = 18 + 18 * Math.cos((endAngle - 90) * Math.PI / 180)
                  const endY = 18 + 18 * Math.sin((endAngle - 90) * Math.PI / 180)

                  return (
                    <path
                      key={index}
                      d={`M18 18 L${startX} ${startY} A18 18 0 ${largeArcFlag} 1 ${endX} ${endY} Z`}
                      fill={`var(--${item.color.replace('text-', '')})`}
                      className="transition-all duration-300 hover:opacity-80"
                    />
                  )
                })}
              </svg>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">DOGGO</div>
                  <div className="text-sm text-gray-400">Total Supply: 1B</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Details */}
          <div className="space-y-6">
            {tokenomicsData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`bg-gray-800/50 p-6 rounded-xl border-l-4 ${item.color.replace('text-', 'border-')}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-full ${item.color.replace('text-', 'bg-')} bg-opacity-20`}>
                    <item.icon size={24} className={item.color} />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-white">{item.name}</div>
                    <div className="text-sm text-gray-400">{item.value}% of total supply</div>
                  </div>
                  <div className="font-bold text-white">{item.value}%</div>
                </div>

                <div className="mt-3 h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color.replace('text-', 'bg-')}`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 text-center">
            <PieChart size={48} className="mx-auto mb-4 text-secondary" />
            <h3 className="text-xl font-bold mb-2">Fair Distribution</h3>
            <p className="text-gray-300">No team allocation, 100% community owned</p>
          </div>

          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 text-center">
            <Shield size={48} className="mx-auto mb-4 text-success" />
            <h3 className="text-xl font-bold mb-2">Secure Contract</h3>
            <p className="text-gray-300">Audited and verified smart contract</p>
          </div>

          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 text-center">
            <Fire size={48} className="mx-auto mb-4 text-danger" />
            <h3 className="text-xl font-bold mb-2">Deflationary</h3>
            <p className="text-gray-300">Regular token burns to increase value</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}