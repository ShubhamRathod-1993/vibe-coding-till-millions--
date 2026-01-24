import { motion } from 'framer-motion'
import { Button } from '../ui/button'
import { ArrowRight } from 'lucide-react'

export function CTA() {
  return (
    <section className="py-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-primary to-secondary p-12 md:p-16 rounded-3xl text-center text-white"
        >
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-6">
            Ready to Join the DoggoCoin Revolution?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Be part of the next generation meme coin with real utility, community governance, and attractive rewards
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" className="px-8 py-4 text-lg font-semibold bg-white text-primary hover:bg-white/90">
              Buy $DOGGO Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="px-8 py-4 text-lg font-semibold border-white text-white hover:bg-white/10">
              Join Community
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}