import { motion } from 'framer-motion'
import { CheckCircle, Clock, Rocket, Star, Target, Zap } from 'lucide-react'

export default function RoadmapSection() {
  const roadmapItems = [
    {
      phase: 'Phase 1',
      title: 'Launch & Foundation',
      description: 'Building the community and establishing the project',
      status: 'completed',
      icon: Rocket,
      items: ['Token Launch', 'Website Live', 'Social Media Setup', 'Initial Marketing']
    },
    {
      phase: 'Phase 2',
      title: 'Growth & Expansion',
      description: 'Scaling the project and building partnerships',
      status: 'in-progress',
      icon: TrendingUp,
      items: ['Exchange Listings', 'Influencer Partnerships', 'Community Events', 'NFT Collection Launch']
    },
    {
      phase: 'Phase 3',
      title: 'Ecosystem Development',
      description: 'Building the DOGGO ecosystem and utilities',
      status: 'upcoming',
      icon: Star,
      items: ['Staking Platform', 'Merchandise Store', 'Charity Initiatives', 'Gaming Integration']
    },
    {
      phase: 'Phase 4',
      title: 'Global Dominance',
      description: 'Becoming a top meme coin with real utility',
      status: 'upcoming',
      icon: Target,
      items: ['Major Exchange Listings', 'Global Marketing Campaign', 'Ecosystem Expansion', 'Community Governance']
    }
  ]

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-indigo-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-accent to-secondary">
            ROADMAP
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Our journey to becoming the ultimate meme coin with real utility
          </p>
        </motion.div>

        <div className="space-y-8">
          {roadmapItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}
            >
              {/* Timeline */}
              <div className="flex flex-col items-center md:w-32">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{
                  background: item.status === 'completed' ? 'linear-gradient(135deg, var(--accent), var(--secondary))' : 
                                item.status === 'in-progress' ? 'linear-gradient(135deg, var(--secondary), var(--success))' : 
                                'linear-gradient(135deg, var(--warning), var(--danger))'
                }}>
                  {item.status === 'completed' ? (
                    <CheckCircle size={32} className="text-white" />
                  ) : item.status === 'in-progress' ? (
                    <Clock size={32} className="text-white" />
                  ) : (
                    <Zap size={32} className="text-white" />
                  )}
                </div>
                <div className="text-sm font-semibold text-gray-400">{item.phase}</div>
                <div className="text-xs text-gray-500 uppercase">{item.status.replace('-', ' ')}</div>
              </div>

              {/* Content */}
              <div className="flex-1 bg-gray-800/50 p-6 rounded-xl border border-gray-700">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-full ${item.status === 'completed' ? 'bg-accent/20' : item.status === 'in-progress' ? 'bg-secondary/20' : 'bg-warning/20'}`}>
                    <item.icon size={24} className={item.status === 'completed' ? 'text-accent' : item.status === 'in-progress' ? 'text-secondary' : 'text-warning'} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-300 mb-4">{item.description}</p>
                  </div>
                </div>

                <div className="space-y-2 ml-12">
                  {item.items.map((subItem, subIndex) => (
                    <div key={subIndex} className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 ${item.status === 'completed' ? 'bg-accent' : item.status === 'in-progress' ? 'bg-secondary' : 'bg-gray-500'}`} />
                      <span className={`text-sm ${item.status === 'completed' ? 'text-gray-300 line-through' : 'text-white'}`}>
                        {subItem}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16"
        >
          <div className="bg-gray-700 rounded-full h-4 overflow-hidden">
            <div className="bg-gradient-to-r from-accent to-secondary h-full w-3/4" />
          </div>
          <div className="text-center mt-4 text-gray-300">
            Overall Progress: 75% Complete
          </div>
        </motion.div>
      </div>
    </section>
  )
}