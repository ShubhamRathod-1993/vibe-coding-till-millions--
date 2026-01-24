import { motion } from 'framer-motion'
import { Rocket, Dog, DollarSign, Users, Twitter, Discord } from 'lucide-react'
import WalletConnectButton from '../ui/WalletConnectButton'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 to-purple-900/20"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
        {/* Floating Doggo Icons */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-accent opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 3,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          >
            <Dog size={Math.random() * 40 + 20} />
          </motion.div>
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-accent to-secondary">
            DOGGO COIN
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-2xl mx-auto">
            The ultimate meme coin with real utility, community power, and endless possibilities
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <WalletConnectButton />

            <button className="bg-secondary hover:bg-secondary/90 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2">
              <Rocket size={18} /> Buy Now
            </button>

            <button className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2">
              <DollarSign size={18} /> Whitepaper
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
              <div className="text-2xl font-bold text-accent">$1.2B+</div>
              <div className="text-sm text-gray-400">Market Cap</div>
            </div>

            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
              <div className="text-2xl font-bold text-accent">50K+</div>
              <div className="text-sm text-gray-400">Holders</div>
            </div>

            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
              <div className="text-2xl font-bold text-accent">$15M+</div>
              <div className="text-sm text-gray-400">24h Volume</div>
            </div>

            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
              <div className="text-2xl font-bold text-accent">100+</div>
              <div className="text-sm text-gray-400">Partners</div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4 mt-8">
            <a href="#" className="bg-gray-700 hover:bg-gray-600 p-3 rounded-full transition-colors">
              <Twitter size={20} className="text-blue-400" />
            </a>
            <a href="#" className="bg-gray-700 hover:bg-gray-600 p-3 rounded-full transition-colors">
              <Discord size={20} className="text-indigo-400" />
            </a>
            <a href="#" className="bg-gray-700 hover:bg-gray-600 p-3 rounded-full transition-colors">
              <Users size={20} className="text-green-400" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}