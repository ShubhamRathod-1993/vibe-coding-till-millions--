import { motion } from 'framer-motion'
import { siteConfig } from '@/config/site'
import { Button } from '../ui/button'
import { Dog, ArrowRight, Users, Zap, DollarSign } from 'lucide-react'

export function Hero() {
  const stats = [
    { icon: <Users className="h-6 w-6 text-primary" />, label: 'Community Members', value: '50,000+' },
    { icon: <Zap className="h-6 w-6 text-secondary" />, label: 'Transactions', value: '1M+' },
    { icon: <DollarSign className="h-6 w-6 text-accent" />, label: 'Market Cap', value: '$10M+' }
  ]

  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Background Animation */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
        <div className="absolute inset-0 opacity-30">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-primary/20"
              style={{ 
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 20 + 10}px`
              }}
              animate={{ 
                y: [0, -20, 0],
                x: [0, 10, 0]
              }}
              transition={{ 
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            >
              🐕
            </motion.div>
          ))}
        </div>
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center space-x-2 mb-4"
            >
              <span className="text-4xl font-bold text-gradient">🐕</span>
              <span className="text-2xl font-bold text-text dark:text-text-dark">{siteConfig.token.symbol}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl font-black tracking-tight mb-6"
            >
              <span className="text-gradient">The Next Generation</span><br />
              <span className="text-gradient">Meme Coin</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0"
            >
              {siteConfig.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
            >
              <Button variant="gradient" size="lg" className="px-8 py-4 text-lg font-semibold">
                Buy $DOGGO Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="px-8 py-4 text-lg font-semibold border-primary text-primary hover:bg-primary/10">
                Connect Wallet
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-3 gap-8 text-center lg:text-left"
            >
              {stats.map((stat, index) => (
                <div key={index} className="flex flex-col items-center lg:items-start">
                  <div className="flex items-center mb-2">
                    {stat.icon}
                    <span className="ml-2 text-2xl font-bold text-text dark:text-text-dark">{stat.value}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative z-10"
            >
              <div className="bg-gradient-to-br from-primary to-secondary p-8 rounded-3xl shadow-2xl">
                <div className="bg-background dark:bg-background-dark p-6 rounded-2xl">
                  <div className="text-center mb-4">
                    <div className="text-6xl mb-4">🐕</div>
                    <h3 className="text-2xl font-bold text-text dark:text-text-dark mb-2">DoggoCoin</h3>
                    <p className="text-muted-foreground">$DOGGO</p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Price</span>
                      <span className="text-xl font-bold text-success">$0.0042</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Market Cap</span>
                      <span className="text-xl font-bold">$10.5M</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Holders</span>
                      <span className="text-xl font-bold">50,000+</span>
                    </div>
                    <Button variant="gradient" className="w-full mt-6">
                      View Chart
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Doggo Icons */}
            <motion.div
              className="absolute -top-8 -right-8 text-primary/20 text-4xl"
              animate={{ 
                y: [0, -10, 0],
                x: [0, 5, 0]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              🐕
            </motion.div>

            <motion.div
              className="absolute -bottom-12 -left-12 text-secondary/20 text-6xl"
              animate={{ 
                y: [0, 10, 0],
                x: [0, -5, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              🦴
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}