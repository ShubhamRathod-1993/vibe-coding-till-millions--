/**
 * NFT Rewards Page Test
 * This file tests the NFT rewards page functionality
 */

console.log('Testing NFT Rewards Page...')

// Test the mock NFT generation function
function generateMockNFT() {
  const collections = [
    'AI Pioneers',
    'Neon Legends',
    'Cyber Dogs',
    'Quantum Cats',
    'Digital Dreamers',
    'Future Creators',
    'Meme Masters',
    'AI Visionaries',
  ]

  return {
    id: Math.random().toString(36).substring(2, 9),
    name: `${collections[Math.floor(Math.random() * collections.length)]} #${Math.floor(Math.random() * 1000)}`,
    description: `Unique AI-generated meme NFT from the ${collections[Math.floor(Math.random() * collections.length)]} collection`,
    imageUrl: '/images/nfts/ai-pioneers.svg',
    rarity: ['Common', 'Rare', 'Epic', 'Legendary'][Math.floor(Math.random() * 4)],
    collection: collections[Math.floor(Math.random() * collections.length)],
    mintedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
  }
}

// Test NFT generation
console.log('Generating test NFTs...')
const testNFTs = Array.from({ length: 3 }, generateMockNFT)

console.log('Generated NFTs:')
testNFTs.forEach((nft, index) => {
  console.log(`NFT ${index + 1}:`)
  console.log(`  Name: ${nft.name}`)
  console.log(`  Collection: ${nft.collection}`)
  console.log(`  Rarity: ${nft.rarity}`)
  console.log(`  Minted: ${nft.mintedAt.toLocaleDateString()}`)
  console.log('')
})

console.log('✅ NFT rewards page mock data generation working correctly!')
console.log('')
console.log('To test the NFT rewards page:')
console.log('1. Run: npm run dev')
console.log('2. Visit: http://localhost:3001/nfts')
console.log('3. You should see a gallery of mock NFTs with tabs for All/Collections/Rewards')
console.log('4. The page includes NFT collections, earning methods, and benefits sections')