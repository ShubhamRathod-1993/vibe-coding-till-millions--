import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card'
import { useEffect, useState } from 'react'
import { generateMockMeme } from '@/lib/utils'
import { usePageConfig, useImageConfig } from '@/hooks/useImageConfig'
import { getMemeImageByTitle } from '@/hooks/useImageConfig'
import { useConfig } from '@/hooks/useConfig'
import { Image, Search, Filter, Grid, List } from 'lucide-react'

export default function MemeGallery() {
  console.log('MemeGallery page rendering')
  const [memes, setMemes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')
  const { gallery } = usePageConfig()
  const { heroImages } = useImageConfig()
  const config = useConfig()

  useEffect(() => {
    // Generate mock memes
    const generatedMemes = Array.from({ length: 12 }, generateMockMeme)
    setMemes(generatedMemes)
    setLoading(false)
  }, [])

  const filteredMemes = memes.filter(meme => {
    const matchesSearch = meme.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         meme.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filter === 'all' || meme.rarity === filter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="min-h-screen container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <header className="mb-12 text-center">
        <div className="mb-8">
          <img
            src={heroImages.gallery}
            alt={gallery.title}
            className="w-full max-w-4xl mx-auto rounded-2xl shadow-xl border-4 border-border"
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
          {gallery.title}
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          {gallery.subtitle}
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
            <Link to="/contests">Contests</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link to="/nfts">NFT Rewards</Link>
          </Button>
        </div>
      </nav>

      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 space-y-4 md:space-y-0">
        <div className="flex items-center space-x-4 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search memes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-border rounded-lg bg-background w-full md:w-64"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-3 py-2 border border-border rounded-lg bg-background"
            >
              <option value="all">All Rarities</option>
              <option value="Common">Common</option>
              <option value="Rare">Rare</option>
              <option value="Epic">Epic</option>
              <option value="Legendary">Legendary</option>
            </select>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
            size="icon"
            onClick={() => setViewMode('grid')}
          >
            <Grid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'secondary' : 'ghost'}
            size="icon"
            onClick={() => setViewMode('list')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Gallery */}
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
      ) : filteredMemes.length === 0 ? (
        <div className="text-center py-12">
          <Image className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-xl font-semibold mb-2">No memes found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
          {filteredMemes.map((meme) => (
            <Card key={meme.id} className="border-gradient hover:shadow-glow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle>{meme.title}</CardTitle>
                <CardDescription>{meme.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-square bg-gradient-accent rounded-lg overflow-hidden mb-4">
                  <img
                    src={getMemeImageByTitle(meme.title)}
                    alt={meme.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className={`font-medium ${getRarityColor(meme.rarity)}`}>
                    {meme.rarity}
                  </span>
                  <span className="text-muted-foreground">
                    {new Date(meme.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="secondary" className="w-full">
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="mt-12 flex justify-center">
        <div className="flex space-x-2">
          <Button variant="outline" disabled>
            Previous
          </Button>
          <Button variant="secondary">1</Button>
          <Button variant="outline">2</Button>
          <Button variant="outline">3</Button>
          <Button variant="outline">Next</Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border pt-8 mt-16">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Image className="h-6 w-6 text-gradient" />
            <span className="font-semibold text-gradient">{config.appName} Gallery</span>
          </div>
          <div className="flex space-x-6">
            <Link to="/" className="text-sm hover:text-gradient transition-colors">
              Home
            </Link>
            <Link to="/token" className="text-sm hover:text-gradient transition-colors">
              Token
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
