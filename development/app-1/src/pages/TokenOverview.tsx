import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { StatsDashboard } from '@/components/StatsDashboard'
import { TokenMarketDataSection } from '@/components/TokenMarketData'
import { useConfig, useCoinConfig } from '@/hooks/useConfig'
import { usePageConfig, useImageConfig } from '@/hooks/useImageConfig'
import { Rocket, Gem, Users, BarChart, Shield, Zap } from 'lucide-react'

export default function TokenOverview() {
  console.log('TokenOverview page rendering')
  const config = useConfig()
  const { coinName, coinFullName, coinDescription } = useCoinConfig()
  const { token } = usePageConfig()
  const { heroImages } = useImageConfig()
  return (
    <div className="min-h-screen container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <header className="mb-12 text-center">
        <div className="mb-8">
          <img
            src={heroImages.token}
            alt={`${coinName} Token`}
            className="w-full max-w-3xl mx-auto rounded-2xl shadow-xl border-4 border-border"
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
          {token.title}
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          {token.description}
        </p>
      </header>

      {/* Navigation */}
      <nav className="mb-12">
        <div className="flex space-x-4">
          <Button asChild variant="secondary">
            <Link to="/">Home</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link to="/gallery">Meme Gallery</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link to="/contests">Contests</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link to="/nfts">NFT Rewards</Link>
          </Button>
        </div>
      </nav>

      {/* Token Features */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gradient mb-8">Token Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gem className="h-6 w-6 text-gradient" />
                AI-Powered
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                {config.appName} integrates AI technology for meme generation, NFT creation, and community engagement
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-6 w-6 text-gradient" />
                Community Rewards
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Earn AIROFL tokens by participating in community contests and creating AI memes
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-6 w-6 text-gradient" />
                NFT Integration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Collect unique AI-generated meme NFTs and earn rewards through our NFT ecosystem
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart className="h-6 w-6 text-gradient" />
                Transparent Tokenomics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Clear distribution model with community allocation, team vesting, and ecosystem development
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-gradient" />
                Secure & Decentralized
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Built on secure blockchain technology with decentralized governance and transparent operations
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="h-6 w-6 text-gradient" />
                Future Growth
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Roadmap includes AI enhancements, NFT marketplace, and expanded community features
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Tokenomics */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gradient mb-8">Tokenomics</h2>
        <Card className="border-gradient">
          <CardHeader>
            <CardTitle>AIROFL Token Distribution</CardTitle>
            <CardDescription>
              Transparent allocation for sustainable growth
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-medium">Community & Rewards</span>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-gradient">50%</span>
                  <div className="w-32 h-2 bg-gradient-primary rounded-full" />
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className="font-medium">Ecosystem Development</span>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-gradient">25%</span>
                  <div className="w-16 h-2 bg-gradient-secondary rounded-full" />
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className="font-medium">Team & Advisors</span>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-gradient">15%</span>
                  <div className="w-10 h-2 bg-gradient-accent rounded-full" />
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className="font-medium">Marketing & Partnerships</span>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-gradient">10%</span>
                  <div className="w-6 h-2 bg-gradient-rainbow rounded-full" />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <h3 className="font-semibold mb-2 text-gradient">Key Details</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between">
                  <span>Total Supply:</span>
                  <span className="font-bold text-gradient">1,000,000,000 AIROFL</span>
                </div>
                <div className="flex justify-between">
                  <span>Blockchain:</span>
                  <span className="font-bold text-gradient">Ethereum</span>
                </div>
                <div className="flex justify-between">
                  <span>Token Standard:</span>
                  <span className="font-bold text-gradient">ERC-20</span>
                </div>
                <div className="flex justify-between">
                  <span>Contract Address:</span>
                  <span className="font-bold text-gradient font-mono">0xAIROFL...</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Stats Dashboard */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gradient mb-8">Live Token Stats</h2>
        <StatsDashboard />
      </section>
      
      {/* Market Data Section */}
      <TokenMarketDataSection />

      {/* Roadmap */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gradient mb-8">Roadmap</h2>
        <div className="space-y-8">
          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="text-gradient">Phase 1: Launch & Community</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 list-disc list-inside">
                <li>Token launch and liquidity provision</li>
                <li>Community building and social presence</li>
                <li>AI meme generation platform development</li>
                <li>Initial NFT collection release</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="text-gradient">Phase 2: AI Integration</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 list-disc list-inside">
                <li>AI-powered meme generation API</li>
                <li>Community contest platform</li>
                <li>NFT marketplace integration</li>
                <li>AI-generated NFT collections</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="text-gradient">Phase 3: Ecosystem Expansion</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 list-disc list-inside">
                <li>Decentralized governance implementation</li>
                <li>Cross-chain bridge development</li>
                <li>AI meme contest enhancements</li>
                <li>Partnerships and integrations</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="text-gradient">Phase 4: Future Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 list-disc list-inside">
                <li>AI-driven tokenomics optimization</li>
                <li>Global community events</li>
                <li>Advanced NFT utility features</li>
                <li>Continued ecosystem growth</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-6 text-gradient">
          Get Involved with AIROFL
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Join our community, participate in contests, and be part of the AI memecoin revolution
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-gradient-primary">
            <Link to="/gallery">Explore Meme Gallery</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link to="/contests">Join Contests</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border pt-8 mt-16">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Rocket className="h-6 w-6 text-gradient" />
            <span className="font-semibold text-gradient">AIROFL</span>
          </div>
          <div className="flex space-x-6">
            <Link to="/" className="text-sm hover:text-gradient transition-colors">
              Home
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
