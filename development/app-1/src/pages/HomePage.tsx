import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { WalletConnect } from '@/components/WalletConnect'
import { useTheme } from '@/components/ThemeProvider'
import { useConfig, useCoinConfig } from '@/hooks/useConfig'
import { usePageConfig, useImageConfig } from '@/hooks/useImageConfig'
import { Moon, Sun, Rocket, Gem, Image, Trophy, Wallet } from 'lucide-react'

export default function HomePage() {
  const { theme, toggleTheme } = useTheme()
  const config = useConfig()
  const { coinName, coinFullName, coinDisplayName } = useCoinConfig()
  const { home } = usePageConfig()
  const { heroImages } = useImageConfig()

  return (
    <div className="min-h-screen container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <header className="flex justify-between items-center mb-12">
        <div className="flex items-center space-x-2">
          <Rocket className="h-8 w-8 text-gradient" />
          <h1 className="text-3xl font-bold text-gradient">{coinName}</h1>
        </div>
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="hover:bg-accent"
          >
            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </Button>
          <WalletConnect />
        </div>
      </header>

      {/* Hero Section */}
      <section className="text-center mb-16">
        <div className="mb-8">
          <img
            src={heroImages.home}
            alt={`${coinName} - ${home.title}`}
            className="w-full max-w-4xl mx-auto rounded-2xl shadow-2xl border-4 border-border"
          />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gradient">
          {home.title}
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8">
          {home.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-gradient-primary">
            <Link to="/token">Explore Token</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link to="/gallery">View Meme Gallery</Link>
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        <Card className="border-gradient hover:shadow-glow-lg transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gem className="h-6 w-6 text-gradient" />
              AIROFL Token
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              The AI-powered memecoin with real utility and community rewards
            </CardDescription>
            <Button asChild className="mt-4 bg-gradient-secondary">
              <Link to="/token">Learn More</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-gradient hover:shadow-glow-lg transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Image className="h-6 w-6 text-gradient" />
              AI Meme Gallery
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Explore AI-generated memes and NFTs created by our community
            </CardDescription>
            <Button asChild className="mt-4 bg-gradient-accent">
              <Link to="/gallery">View Gallery</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-gradient hover:shadow-glow-lg transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-6 w-6 text-gradient" />
              Community Contests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Participate in AI meme contests and win AIROFL rewards
            </CardDescription>
            <Button asChild className="mt-4 bg-gradient-rainbow">
              <Link to="/contests">Join Contests</Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Stats Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8 text-gradient">
          AIROFL Token Stats
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="border-gradient">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gradient">
                Current Price
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gradient">$0.000420</div>
            </CardContent>
          </Card>

          <Card className="border-gradient">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gradient">
                Market Cap
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gradient">$4.2M</div>
            </CardContent>
          </Card>

          <Card className="border-gradient">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gradient">
                Holders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gradient">12,345</div>
            </CardContent>
          </Card>

          <Card className="border-gradient">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gradient">
                Volume (24h)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gradient">$1.2M</div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-6 text-gradient">
          Join the AIROFL Revolution
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Connect your wallet and start exploring the future of AI-powered memecoins
        </p>
        <WalletConnect />
      </section>

      {/* Footer */}
      <footer className="border-t border-border pt-8 mt-16">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Rocket className="h-6 w-6 text-gradient" />
            <span className="font-semibold text-gradient">{coinName}</span>
          </div>
          <div className="flex space-x-6">
            <Link to="/token" className="text-sm hover:text-gradient transition-colors">
              Token
            </Link>
            <Link to="/gallery" className="text-sm hover:text-gradient transition-colors">
              Gallery
            </Link>
            <Link to="/contests" className="text-sm hover:text-gradient transition-colors">
              Contests
            </Link>
            <Link to="/nfts" className="text-sm hover:text-gradient transition-colors">
              NFTs
            </Link>
          </div>
        </div>
        <div className="text-center text-sm text-muted-foreground mt-8">
          © {new Date().getFullYear()} AIROFL. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
