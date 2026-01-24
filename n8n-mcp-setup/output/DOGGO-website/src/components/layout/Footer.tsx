import Link from 'next/link'
import { siteConfig } from '@/config/site'
import { Twitter, Telegram, Discord, Github } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { name: 'Twitter', icon: Twitter, href: siteConfig.links.twitter },
    { name: 'Telegram', icon: Telegram, href: siteConfig.links.telegram },
    { name: 'Discord', icon: Discord, href: siteConfig.links.discord },
    { name: 'GitHub', icon: Github, href: siteConfig.links.github }
  ]

  const footerLinks = [
    { name: 'Tokenomics', href: '/#tokenomics' },
    { name: 'Roadmap', href: '/#roadmap' },
    { name: 'NFTs', href: '/#nfts' },
    { name: 'Community', href: '/#community' },
    { name: 'Whitepaper', href: '/whitepaper.pdf' }
  ]

  return (
    <footer className="border-t border-border/40 bg-background dark:bg-background-dark">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <span className="text-3xl font-bold text-gradient">🐕</span>
              <span className="text-2xl font-bold text-text dark:text-text-dark">{siteConfig.name}</span>
            </Link>
            <p className="text-muted-foreground text-sm mb-6">
              {siteConfig.description}
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-text dark:text-text-dark mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-text dark:text-text-dark mb-4">Token Info</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name:</span>
                <span className="font-medium">{siteConfig.token.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Symbol:</span>
                <span className="font-medium">{siteConfig.token.symbol}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Supply:</span>
                <span className="font-medium">{siteConfig.token.totalSupply}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Blockchain:</span>
                <span className="font-medium">{siteConfig.token.blockchain}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border/40 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground mb-4 md:mb-0">
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-muted-foreground">
            <Link href="/terms" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <Link href="/privacy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}