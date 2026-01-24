import { motion } from 'framer-motion'
import { siteConfig } from '@/config/site'
import { Check, Clock, Flag } from 'lucide-react'

export function Roadmap() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <Check className="h-6 w-6 text-success" />
      case 'in-progress': return <Clock className="h-6 w-6 text-warning" />
      case 'planned': return <Flag className="h-6 w-6 text-muted-foreground" />
      default: return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-success/10 border-success/20'
      case 'in-progress': return 'bg-warning/10 border-warning/20'
      case 'planned': return 'bg-muted border-border/20'
      default: return 'bg-muted border-border/20'
    }
  }

  return (
    <section id="roadmap" className="py-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            <span className="text-gradient">Our Roadmap</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Journey to becoming the leading meme coin with real utility
          </p>
        </motion.div>

        <div className="space-y-8">
          {siteConfig.roadmap.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`p-6 rounded-2xl border ${getStatusColor(item.status)}`}
            >
              <div className="grid md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-1 flex justify-center md:justify-start">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xl">
                    {index + 1}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <div className="text-sm text-muted-foreground mb-1">{item.phase}</div>
                  <div className="text-lg font-semibold text-text dark:text-text-dark">{item.title}</div>
                  <div className="text-sm text-muted-foreground mt-2">
                    <span className="flex items-center">
                      {getStatusIcon(item.status)}
                      <span className="ml-2 capitalize">{item.status.replace('-', ' ')}</span>
                    </span>
                  </div>
                </div>

                <div className="md:col-span-7">
                  <p className="text-muted-foreground mb-4">{item.description}</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-primary/10 text-primary text-xs px-3 py-1 rounded-full">{item.date}</span>
                    {item.status === 'completed' && (
                      <span className="bg-success/10 text-success text-xs px-3 py-1 rounded-full">Completed</span>
                    )}
                    {item.status === 'in-progress' && (
                      <span className="bg-warning/10 text-warning text-xs px-3 py-1 rounded-full">In Progress</span>
                    )}
                  </div>
                </div>

                <div className="md:col-span-2 flex justify-center md:justify-end">
                  <div className="text-4xl">🐕</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: siteConfig.roadmap.length * 0.1 + 0.2 }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-text dark:text-text-dark mb-4">Join Our Journey</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            Be part of the DoggoCoin revolution and help us build the future of meme coins with real utility
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-gradient px-8 py-3 font-semibold">
              Join Community
            </button>
            <button className="bg-background dark:bg-background-dark border border-primary text-primary hover:bg-primary/10 px-8 py-3 font-semibold rounded-full transition-colors">
              View Whitepaper
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}