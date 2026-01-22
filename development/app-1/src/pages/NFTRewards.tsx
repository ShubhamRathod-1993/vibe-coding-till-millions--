import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card'
import { useEffect, useState } from 'react'
import { generateMockNFT } from '@/lib/utils'
import { usePageConfig, useImageConfig } from '@/hooks/useImageConfig'
import { getNFTImageByCollection } from '@/hooks/useImageConfig'
import { useConfig } from '@/hooks/useConfig'
import { Gem, Image, Star, Users, Calendar, Award, DollarSign, Trophy } from 'lucide-react'

export default function NFTRewards() {
  const [nfts, setNfts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'all' | 'collections' | 'rewards'>('all')
  const { nfts: nftsContent } = usePageConfig()
  const { heroImages } = useImageConfig()
  const config = useConfig()

  useEffect(() => {
    // Generate mock NFTs
    try {
      console.log('Generating mock NFTs...')
      const generatedNFTs = Array.from({ length: 12 }, generateMockNFT)
      console.log('Generated NFTs:', generatedNFTs)
      setNfts(generatedNFTs)
      setLoading(false)
    } catch (error) {
      console.error('Error generating NFTs:', error)
      setLoading(false)
    }
  }, [])

  const filteredNFTs = nfts.filter(nft => {
    if (activeTab === 'collections') return true // Show all for collections view
    if (activeTab === 'rewards') return true // Show all for rewards view
    return true
  })

  return (
    <div className="min-h-screen container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <header className="mb-12 text-center">
        <div className="mb-8">
          <img
            src={heroImages.nfts}
            alt={nftsContent.title}
            className="w-full max-w-4xl mx-auto rounded-2xl shadow-xl border-4 border-border"
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
          {nftsContent.title}
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          {nftsContent.subtitle}
        </p>
      </header>

      {/* Navigation */}
      <nav className="mb-8">
        <div className="flex space-x-4">
          <Button asChild variant="secondary">
            <Link to="/">Home</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link to="/token">Token</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link to="/gallery">Gallery</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link to="/contests">Contests</Link>
          </Button>
        </div>
      </nav>

      {/* Tabs */}
      <div className="flex space-x-2 mb-8">
        <Button
          variant={activeTab === 'all' ? 'secondary' : 'ghost'}
          onClick={() => setActiveTab('all')}
        >
          <Gem className="h-4 w-4 mr-2" />
          All NFTs
        </Button>
        <Button
          variant={activeTab === 'collections' ? 'secondary' : 'ghost'}
          onClick={() => setActiveTab('collections')}
        >
          <Image className="h-4 w-4 mr-2" />
          Collections
        </Button>
        <Button
          variant={activeTab === 'rewards' ? 'secondary' : 'ghost'}
          onClick={() => setActiveTab('rewards')}
        >
          <Award className="h-4 w-4 mr-2" />
          Rewards
        </Button>
      </div>

      {/* Debug: Check if page is rendering */}
      <div className="fixed bottom-4 left-4 bg-blue-500 text-white p-2 rounded">
        NFT Page Rendering: {loading ? 'Loading' : 'Ready'}
      </div>
      
      {/* NFT Gallery */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <Card key={index} className="border-gradient animate-pulse">
              <CardHeader>
                <div className="h-6 bg-gradient-primary rounded w-3/4" />
                <div className="h-4 bg-gradient-secondary rounded w-1/2 mt-2" />
              </CardHeader>
              <CardContent>
                <div className="h-48 bg-gradient-accent rounded-lg" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredNFTs.length === 0 ? (
        <div className="text-center py-12">
          <Gem className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-xl font-semibold mb-2">No NFTs found</h3>
          <p className="text-muted-foreground">Check back later for new NFT collections</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNFTs.map((nft) => (
            <Card key={nft.id} className="border-gradient hover:shadow-glow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-sm font-medium">{nft.name}</CardTitle>
                <CardDescription className="text-xs">{nft.collection}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-square bg-gradient-accent rounded-lg overflow-hidden mb-4">
                  <img
                    src={getNFTImageByCollection(nft.collection)}
                    alt={nft.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      console.error('Image failed to load:', nft.collection)
                      e.currentTarget.src = '/images/nfts/nft-digital-art.svg' // Fallback image
                    }}
                  />
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Rarity</span>
                    <span className={`font-medium ${getRarityColor(nft.rarity)}`}>
                      {nft.rarity}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Minted</span>
                    <span>{new Date(nft.mintedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="secondary" className="w-full">
                  View NFT Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Collections Section */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold text-gradient mb-8">NFT Collections</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gem className="h-6 w-6 text-gradient" />
                AI Pioneers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                The original collection featuring AI-generated meme pioneers and digital art innovators
              </CardDescription>
              <div className="mt-4">
                <div className="text-sm text-muted-foreground">Total NFTs</div>
                <div className="text-2xl font-bold text-gradient">1,000</div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-6 w-6 text-gradient" />
                Neon Legends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Vibrant neon-themed meme NFTs with futuristic and cyberpunk aesthetics
              </CardDescription>
              <div className="mt-4">
                <div className="text-sm text-muted-foreground">Total NFTs</div>
                <div className="text-2xl font-bold text-gradient">500</div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-6 w-6 text-gradient" />
                Community Creators
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                NFTs created by our community members through contests and collaborations
              </CardDescription>
              <div className="mt-4">
                <div className="text-sm text-muted-foreground">Total NFTs</div>
                <div className="text-2xl font-bold text-gradient">2,500+</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How to Earn NFTs */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold text-gradient mb-8">How to Earn NFT Rewards</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-6 w-6 text-gradient" />
                Win Contests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Participate in AI meme contests and win exclusive NFT rewards for top submissions
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-6 w-6 text-gradient" />
                Community Events
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Join special community events and promotions to earn limited edition NFTs
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gem className="h-6 w-6 text-gradient" />
                Token Holdings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Hold {config.coinName} tokens to qualify for exclusive NFT airdrops and rewards
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* NFT Benefits */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold text-gradient mb-8">NFT Benefits</h2>
        <Card className="border-gradient">
          <CardHeader>
            <CardTitle>Why Collect AIROFL NFTs?</CardTitle>
            <CardDescription>
              Our NFTs offer unique benefits and utilities within the AIROFL ecosystem
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center flex-shrink-0">
                <Gem className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gradient mb-2">Exclusive Access</h3>
                <p className="text-muted-foreground text-sm">
                  NFT holders get access to exclusive contests, events, and community features
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-secondary rounded-full flex items-center justify-center flex-shrink-0">
                <DollarSign className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gradient mb-2">Token Rewards</h3>
                <p className="text-muted-foreground text-sm">
                  Earn AIROFL tokens through NFT staking and participation rewards
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center flex-shrink-0">
                <Award className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gradient mb-2">Voting Power</h3>
                <p className="text-muted-foreground text-sm">
                  Participate in governance and vote on community decisions with your NFTs
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-rainbow rounded-full flex items-center justify-center flex-shrink-0">
                <Star className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gradient mb-2">Digital Collectibles</h3>
                <p className="text-muted-foreground text-sm">
                  Unique AI-generated digital art with rarity and collectible value
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border pt-8 mt-16">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Gem className="h-6 w-6 text-gradient" />
            <span className="font-semibold text-gradient">{config.appName} NFTs</span>
          </div>
          <div className="flex space-x-6">
            <Link to="/" className="text-sm hover:text-gradient transition-colors">
              Home
            </Link>
            <Link to="/token" className="text-sm hover:text-gradient transition-colors">
              Token
            </Link>
            <Link to="/gallery" className="text-sm hover:text-gradient transition-colors">
              Gallery
            </Link>
            <Link to="/contests" className="text-sm hover:text-gradient transition-colors">
              Contests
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

function getRarityColor(rarity: string) {
  switch (rarity) {
    case 'Common':
      return 'text-gray-500'
    case 'Rare':
      return 'text-blue-500'
    case 'Epic':
      return 'text-purple-500'
    case 'Legendary':
      return 'text-yellow-500'
    default:
      return 'text-muted-foreground'
  }
}
