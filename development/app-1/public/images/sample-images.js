/**
 * Sample Image References
 * This file provides references to sample images for development
 */

// Sample image URLs for development
const sampleImages = {
  // Hero images
  hero: {
    aiCrypto: '/images/hero-ai-crypto.jpg',
    token: '/images/hero-token.jpg',
    gallery: '/images/hero-gallery.jpg',
    contests: '/images/hero-contests.jpg',
    nfts: '/images/hero-nfts.jpg'
  },
  
  // Sample memes
  memes: [
    '/images/meme-ai-dog.jpg',
    '/images/meme-ai-cat.jpg',
    '/images/meme-futuristic.jpg',
    '/images/meme-crypto.jpg',
    '/images/meme-funny.jpg',
    '/images/meme-digital.jpg'
  ],
  
  // Sample NFTs
  nfts: [
    '/images/nft-ai-art.jpg',
    '/images/nft-digital.jpg',
    '/images/nft-abstract.jpg',
    '/images/nft-cyberpunk.jpg',
    '/images/nft-neon.jpg',
    '/images/nft-futuristic.jpg'
  ],
  
  // Fallback images (remote URLs for development)
  fallbacks: {
    hero: 'https://source.unsplash.com/random/1200x600/?ai,crypto,futuristic',
    token: 'https://source.unsplash.com/random/1200x600/?crypto,token,blockchain',
    gallery: 'https://source.unsplash.com/random/1200x600/?meme,ai,funny',
    contests: 'https://source.unsplash.com/random/1200x600/?contest,trophy,competition',
    nfts: 'https://source.unsplash.com/random/1200x600/?nft,digital,art',
    meme: 'https://source.unsplash.com/random/400x400/?meme,funny',
    nft: 'https://source.unsplash.com/random/400x400/?nft,art'
  }
}

// Get a random sample image
function getRandomSampleImage(type) {
  if (sampleImages[type] && sampleImages[type].length > 0) {
    const randomIndex = Math.floor(Math.random() * sampleImages[type].length)
    return sampleImages[type][randomIndex]
  }
  return sampleImages.fallbacks.meme // Default fallback
}

// Get fallback image
function getFallbackImage(type) {
  return sampleImages.fallbacks[type] || sampleImages.fallbacks.meme
}

// Export for use in components
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    sampleImages,
    getRandomSampleImage,
    getFallbackImage
  }
}

// For browser console testing
if (typeof window !== 'undefined') {
  window.sampleImages = sampleImages
  window.getRandomSampleImage = getRandomSampleImage
  window.getFallbackImage = getFallbackImage
}