import { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'

/**
 * Sample Image Gallery Component
 * Demonstrates how to use local and remote images
 */

export function ImageGallery() {
  const [images, setImages] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Generate sample image URLs (mix of local and remote)
    const sampleImages = [
      // Local images (SVG format)
      '/images/memes/ai-doge.svg',
      '/images/memes/future-meme.svg',
      '/images/memes/robot-cat.svg',
      '/images/memes/cyber-shiba.svg',
      '/images/memes/neon-pepe.svg',
      '/images/memes/quantum-dog.svg',
      '/images/memes/ai-overlord.svg',
      '/images/memes/meme-machine.svg',
      '/images/nfts/ai-pioneers.svg',
      '/images/nfts/neon-legends.svg',
      '/images/nfts/cyber-dogs.svg',
      '/images/nfts/quantum-cats.svg',
      
      // Remote fallback images (for development)
      'https://source.unsplash.com/random/400x400/?meme,ai',
      'https://source.unsplash.com/random/400x400/?nft,digital',
      'https://source.unsplash.com/random/400x400/?crypto,art',
      'https://source.unsplash.com/random/400x400/?funny,tech'
    ]
    
    setImages(sampleImages)
    setLoading(false)
  }, [])

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-gradient mb-6 text-center">
        Sample Image Gallery
      </h2>
      
      {loading ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading images...</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((imageUrl, index) => (
            <Card key={index} className="border-gradient hover:shadow-glow-lg transition-all">
              <CardHeader className="p-2">
                <CardTitle className="text-sm">
                  {imageUrl.startsWith('/images/') ? 'Local Image' : 'Remote Image'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-2">
                <div className="aspect-square bg-gradient-accent rounded-lg overflow-hidden">
                  <img
                    src={imageUrl}
                    alt={`Sample ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback if image fails to load
                      e.currentTarget.src = 'https://source.unsplash.com/random/400x400/?placeholder'
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      
      <div className="mt-8 p-4 bg-gradient-secondary rounded-lg">
        <h3 className="font-semibold text-gradient mb-2">Image Implementation Guide</h3>
        <p className="text-sm text-muted-foreground">
          This demonstrates how to use both local and remote images. For production:
        </p>
        <ul className="text-sm text-muted-foreground mt-2 space-y-1">
          <li>1. Add image files to <code>public/images/</code></li>
          <li>2. Reference them with <code>/images/filename.jpg</code></li>
          <li>3. Use fallback remote URLs for development</li>
          <li>4. Add error handling for failed image loads</li>
        </ul>
      </div>
    </div>
  )
}