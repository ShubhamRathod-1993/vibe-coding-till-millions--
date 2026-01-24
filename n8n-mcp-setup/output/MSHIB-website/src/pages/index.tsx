import Head from 'next/head'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function Home() {
  return (
    <>
      <Head>
        <title>MoonShib (MSHIB)</title>
      </Head>
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-black overflow-hidden">
        <div className="fixed inset-0 z-0">
          <motion.div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20" animate={{ x: [0, 100, 0], y: [0, 50, 0] }} transition={{ duration: 15, repeat: Infinity }} />
          <motion.div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20" animate={{ x: [0, -100, 0], y: [0, -50, 0] }} transition={{ duration: 12, repeat: Infinity }} />
        </div>
        
        <section className="relative z-10 min-h-screen flex items-center justify-center px-4 pt-20">
          <div className="text-center max-w-4xl">
            <motion.h1 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              MoonShib
            </motion.h1>
            <motion.p className="text-xl md:text-2xl text-gray-300 mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
              The most profitable meme coin in the galaxy
            </motion.p>
            <motion.div className="flex gap-4 justify-center flex-wrap" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}>
              <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition transform hover:scale-105">
                Buy MSHIB
              </button>
              <button className="px-8 py-4 border-2 border-purple-400 text-purple-400 font-bold rounded-lg hover:bg-purple-400/10 transition">
                Learn More
              </button>
            </motion.div>
          </div>
          <motion.div className="absolute bottom-10 left-1/2 transform -translate-x-1/2" animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <ChevronDown className="w-8 h-8 text-cyan-400" />
          </motion.div>
        </section>

        <section className="relative z-10 py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl font-black text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Tokenomics
            </h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { label: 'Total Supply', value: '1,000,000,000' },
                { label: 'Circulation', value: '750,000,000' },
                { label: 'Staking Rewards', value: '15% APY' },
                { label: 'Burn Rate', value: '0.5% Monthly' }
              ].map((item, i) => (
                <motion.div key={i} className="bg-gradient-to-br from-purple-900/30 to-black border border-purple-500/30 rounded-2xl p-6 text-center hover:border-purple-400/60 transition" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                  <p className="text-gray-400 mb-4">{item.label}</p>
                  <p className="text-3xl font-bold text-cyan-400">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative z-10 py-20 px-4">
          <motion.div className="max-w-4xl mx-auto bg-gradient-to-r from-purple-600 to-cyan-600 rounded-3xl p-12 text-center" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}>
            <h3 className="text-4xl font-black text-white mb-6">Ready to Join the Moon?</h3>
            <button className="px-12 py-4 bg-white text-purple-600 font-bold rounded-lg hover:shadow-lg transition transform hover:scale-105">
              Connect Wallet
            </button>
          </motion.div>
        </section>

        <footer className="relative z-10 bg-black/50 border-t border-purple-500/20 py-12 px-4 text-center text-gray-400">
          <p>&copy; 2026 MoonShib. All rights reserved.</p>
        </footer>
      </div>
    </>
  )
}