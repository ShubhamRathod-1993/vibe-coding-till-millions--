import { motion } from 'framer-motion'
import { siteConfig } from '@/config/site'
import { Twitter, Telegram, Discord, Github, Users, MessageCircle, Award } from 'lucide-react'

export function CommunityHub() {
  const communityStats = [
    { icon: <Users className="h-8 w-8 text-primary" />, label: 'Community Members', value: '50,000+' },
    { icon: <MessageCircle className="h-8 w-8 text-secondary" />, label: 'Daily Messages', value: '10,000+' },
    { icon: <Award className="h-8 w-8 text-accent" />, label: 'Active Projects', value: '15+' }
  ]

  const socialPlatforms = [
    {
      name: 'Twitter',
      icon: Twitter,
      href: siteConfig.links.twitter,
      description: 'Follow us for latest news and announcements',
      color: 'bg-blue-500'
    },
    {
      name: 'Telegram',
      icon: Telegram,
      href: siteConfig.links.telegram,
      description: 'Join our active community discussions',
      color: 'bg-blue-600'
    },
    {
      name: 'Discord',
      icon: Discord,
      href: siteConfig.links.discord,
      description: 'Connect with fellow DoggoCoin enthusiasts',
      color: 'bg-indigo-500'
    },
    {
      name: 'GitHub',
      icon: Github,
      href: siteConfig.links.github,
      description: 'Explore our open-source projects',
      color: 'bg-gray-800'
    }
  ]

  return (
    <section id="community" className="py-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            <span className="text-gradient">Join Our Community</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Be part of the growing DoggoCoin family and help shape the future
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          {communityStats.map((stat, index) => (
            <div key={index} className="bg-background dark:bg-background-dark p-6 rounded-2xl border border-border/40 text-center">
              <div className="flex justify-center mb-4">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-text dark:text-text-dark mb-2">{stat.value}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gradient-to-r from-primary/10 to-secondary/10 p-8 rounded-2xl border border-primary/20 mb-16"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-text dark:text-text-dark mb-4">Why Join DoggoCoin?</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-success mr-2 mt-1">✓</span>
                  <span>Be part of a fun and engaging crypto community</span>
                </li>
                <li className="flex items-start">
                  <span className="text-success mr-2 mt-1">✓</span>
                  <span>Get early access to new features and projects</span>
                </li>
                <li className="flex items-start">
                  <span className="text-success mr-2 mt-1">✓</span>
                  <span>Participate in governance and decision making</span>
                </li>
                <li className="flex items-start">
                  <span className="text-success mr-2 mt-1">✓</span>
                  <span>Exclusive rewards and giveaways</span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">🐕</div>
              <p className="text-muted-foreground">Join 50,000+ DoggoCoin enthusiasts worldwide</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {socialPlatforms.map((platform, index) => (
            <a
              key={platform.name}
              href={platform.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`bg-background dark:bg-background-dark p-6 rounded-2xl border border-border/40 card-hover block ${platform.color}`}
            >
              <div className="flex items-center mb-4">
                <platform.icon className="h-8 w-8 text-white mr-3" />
                <h4 className="text-xl font-bold text-white">{platform.name}</h4>
              </div>
              <p className="text-white/80 text-sm mb-4">{platform.description}</p>
              <div className="text-white/60 text-sm">Join Now →</div>
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-text dark:text-text-dark mb-4">Stay Connected</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            Follow us on social media and join our community platforms to stay updated with the latest news and developments
          </p>
          <button className="btn-gradient px-8 py-3 font-semibold">
            Join DoggoCoin Community
          </button>
        </motion.div>
      </div>
    </section>
  )
}