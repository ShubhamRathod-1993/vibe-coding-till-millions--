import { motion } from 'framer-motion'
import { Image as ImageIcon, Gem, Tag, Info, ExternalLink } from 'lucide-react'

export default function NFTShowcase() {
  const nfts = [
    {
      id: 1,
      name: 'Golden DOGGO',
      image: '/nfts/golden-doggo.jpg',
      rarity: 'Legendary',
      price: '5 ETH',
      attributes: ['Golden Fur', 'Diamond Collar', 'Blue Eyes', 'Special Aura']
    },
    {
      id: 2,
      name: 'Silver DOGGO',
      image: '/nfts/silver-doggo.jpg',
      rarity: 'Epic',
      price: '2 ETH',
      attributes: ['Silver Fur', 'Platinum Collar', 'Green Eyes']
    },
    {
      id: 3,
      name: 'Bronze DOGGO',
      image: '/nfts/bronze-doggo.jpg',
      rarity: 'Rare',
      price: '0.5 ETH',
      attributes: ['Bronze Fur', 'Leather Collar', 'Amber Eyes']
    },
    {
      id: 4,
      name: 'Common DOGGO',
      image: '/nfts/common-doggo.jpg',
      rarity: 'Common',
      price: '0.1 ETH',
      attributes: ['Standard Fur', 'Fabric Collar', 'Brown Eyes']
    }
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-accent to-secondary">
            DOGGO NFT COLLECTION
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Exclusive NFTs with real utility and benefits in the DOGGO ecosystem
          </p>
        </motion.div>

        {/* Gallery */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {nfts.map((nft, index) => (
            <motion.div
              key={nft.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden hover:shadow-lg hover:shadow-accent/20 transition-all duration-300"
            >
              <div className="relative">
                <div className="aspect-square bg-gray-700 flex items-center justify-center">
                  <ImageIcon size={64} className="text-gray-500" />
                </div>
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold">
                  {nft.rarity}
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-white">{nft.name}</h3>
                  <div className="flex items-center gap-2">
                    <Gem size={16} className={nft.rarity === 'Legendary' ? 'text-yellow-400' : nft.rarity === 'Epic' ? 'text-purple-400' : nft.rarity === 'Rare' ? 'text-blue-400' : 'text-gray-400'} />
                    <span className="text-sm font-semibold" style={{
                      color: nft.rarity === 'Legendary' ? '#fbbf24' : nft.rarity === 'Epic' ? '#a855f7' : nft.rarity === 'Rare' ? '#3b82f6' : '#9ca3af'
                    }}>
                      {nft.rarity}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Tag size={16} className="text-accent" />
                    <span className="text-sm text-gray-300">{nft.price}</span>
                  </div>
                  <button className="bg-accent hover:bg-accent/90 text-white px-4 py-1 rounded-full text-sm font-semibold transition-colors">
                    Buy Now
                  </button>
                </div>

                <div className="flex gap-2 mb-3">
                  {nft.attributes.slice(0, 3).map((attr, attrIndex) => (
                    <span key={attrIndex} className="bg-gray-700 px-2 py-1 rounded text-xs text-gray-300">
                      {attr}
                    </span>
                  ))}
                  {nft.attributes.length > 3 && (
                    <span className="bg-gray-700 px-2 py-1 rounded text-xs text-gray-300">
                      +{nft.attributes.length - 3} more
                    </span>
                  )}
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded text-sm font-semibold transition-colors flex items-center justify-center gap-1">
                    <Info size={16} /> Details
                  </button>
                  <button className="flex-1 bg-secondary hover:bg-secondary/90 text-white py-2 rounded text-sm font-semibold transition-colors flex items-center justify-center gap-1">
                    <ExternalLink size={16} /> View
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Collection Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gray-800/50 p-8 rounded-xl border border-gray-700"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-accent mb-2">10,000</div>
              <div className="text-gray-300">Total NFTs</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary mb-2">5,000+</div>
              <div className="text-gray-300">Unique Holders</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-success mb-2">2.5K ETH</div>
              <div className="text-gray-300">Total Volume</div>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gray-700/50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">NFT Utilities</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full" />
                  <span>Exclusive airdrops and rewards</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full" />
                  <span>VIP community access</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full" />
                  <span>Staking bonuses and multipliers</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full" />
                  <span>Governance voting rights</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-700/50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">How to Buy</h3>
              <ol className="space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">1</div>
                  <span>Connect your wallet</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">2</div>
                  <span>Browse the collection</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">3</div>
                  <span>Select your favorite DOGGO</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">4</div>
                  <span>Complete the purchase</span>
                </li>
              </ol>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button className="bg-gradient-to-r from-accent to-secondary hover:from-accent/90 hover:to-secondary/90 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 inline-flex items-center gap-2">
              <ExternalLink size={18} />
              View Full Collection
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}