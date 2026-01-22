/**
 * Application Configuration
 * Centralized configuration system that reads from environment variables
 */

// Default configuration values
const DEFAULT_CONFIG = {
  // App Configuration
  appName: 'AIROFL',
  appDescription: 'AI Meme Fusion Coin - The future of memecoins powered by AI-generated memes, NFT rewards, and community contests',
  
  // Coin/Token Configuration
  coinName: 'AIROFL',
  coinSymbol: 'AIROFL',
  coinFullName: 'AI Meme Fusion Coin',
  coinDescription: 'The AI-powered memecoin with real utility, community rewards, and NFT integration',
  
  // Branding Configuration
  brandColor: '#6366F1',
  secondaryColor: '#8B5CF6',
  accentColor: '#EC4899',
  
  // Image Configuration - NEW: Make all images configurable
  imageBasePath: '/images',
  heroImages: {
    home: '/images/hero/hero-ai-crypto.svg',
    token: '/images/tokens/token-crypto-blockchain.svg',
    gallery: '/images/memes/meme-ai-funny.svg',
    contests: '/images/contests/contest-competition-trophy.svg',
    nfts: '/images/nfts/nft-digital-art.svg'
  },
  memeImages: {
    aiDoge: '/images/memes/ai-doge.svg',
    futureMeme: '/images/memes/future-meme.svg',
    robotCat: '/images/memes/robot-cat.svg',
    cyberShiba: '/images/memes/cyber-shiba.svg',
    neonPepe: '/images/memes/neon-pepe.svg',
    quantumDog: '/images/memes/quantum-dog.svg',
    aiOverlord: '/images/memes/ai-overlord.svg',
    memeMachine: '/images/memes/meme-machine.svg'
  },
  nftImages: {
    aiPioneers: '/images/nfts/ai-pioneers.svg',
    neonLegends: '/images/nfts/neon-legends.svg',
    cyberDogs: '/images/nfts/cyber-dogs.svg',
    quantumCats: '/images/nfts/quantum-cats.svg',
    digitalDreamers: '/images/nfts/digital-dreamers.svg',
    futureCreators: '/images/nfts/future-creators.svg',
    memeMasters: '/images/nfts/meme-masters.svg',
    aiVisionaries: '/images/nfts/ai-visionaries.svg'
  },
  
  // API Configuration
  apiBaseUrl: 'https://api.airofl.com',
  walletConnectProjectId: 'your-walletconnect-project-id',
  dexScreenerApi: 'https://api.dexscreener.com/latest/dex',
  dexScreenerEnabled: false,
  dexScreenerTokenSymbol: 'BTC',
  
  // Feature Flags
  enableWalletConnect: false,
  enableTestnet: false,
  enableAnalytics: false,
  
  // Content Configuration
  heroTitle: 'AIROFL - AI Meme Fusion Coin',
  heroSubtitle: 'The future of memecoins powered by AI-generated memes, NFT rewards, and community contests',
  
  // Page-Specific Content - NEW: Make all page content configurable
  pageContent: {
    home: {
      title: 'AIROFL - AI Meme Fusion Coin',
      subtitle: 'The future of memecoins powered by AI-generated memes, NFT rewards, and community contests'
    },
    token: {
      title: 'AIROFL Token Overview',
      description: 'The AI-powered memecoin with real utility, community rewards, and NFT integration'
    },
    gallery: {
      title: 'AI Meme Gallery',
      subtitle: 'Explore AI-generated memes and NFTs created by our community'
    },
    contests: {
      title: 'AIROFL Contest Hub',
      subtitle: 'Participate in AI meme contests, win AIROFL tokens, and earn exclusive NFT rewards'
    },
    nfts: {
      title: 'AIROFL NFT Rewards',
      subtitle: 'Collect unique AI-generated meme NFTs and earn exclusive rewards'
    }
  },
  
  // Social Media Links
  twitterUrl: 'https://twitter.com/airofl',
  telegramUrl: 'https://t.me/airofl',
  discordUrl: 'https://discord.gg/airofl',
  websiteUrl: 'https://airofl.com',
  
  // Blockchain Configuration
  defaultNetwork: 'mainnet',
  supportedNetworks: ['mainnet', 'goerli', 'sepolia'],
  defaultChainId: '1',
  
  // Analytics Configuration
  gaId: '',
  
  // Other Configuration
  maintenanceMode: false,
  maintenanceMessage: 'We\'ll be back soon!',
  
  // Development Configuration
  mockData: true,
  debugMode: true
}

// Configuration type
interface AppConfig {
  // App Configuration
  appName: string
  appDescription: string
  
  // Coin/Token Configuration
  coinName: string
  coinSymbol: string
  coinFullName: string
  coinDescription: string
  
  // Branding Configuration
  brandColor: string
  secondaryColor: string
  accentColor: string
  
  // Image Configuration - NEW
  imageBasePath: string
  heroImages: {
    home: string
    token: string
    gallery: string
    contests: string
    nfts: string
  }
  memeImages: {
    aiDoge: string
    futureMeme: string
    robotCat: string
    cyberShiba: string
    neonPepe: string
    quantumDog: string
    aiOverlord: string
    memeMachine: string
  }
  nftImages: {
    aiPioneers: string
    neonLegends: string
    cyberDogs: string
    quantumCats: string
    digitalDreamers: string
    futureCreators: string
    memeMasters: string
    aiVisionaries: string
  }
  
  // API Configuration
  apiBaseUrl: string
  walletConnectProjectId: string
  dexScreenerApi: string
  dexScreenerEnabled: boolean
  dexScreenerTokenSymbol: string
  
  // Feature Flags
  enableWalletConnect: boolean
  enableTestnet: boolean
  enableAnalytics: boolean
  
  // Content Configuration
  heroTitle: string
  heroSubtitle: string
  
  // Page-Specific Content - NEW
  pageContent: {
    home: {
      title: string
      subtitle: string
    }
    token: {
      title: string
      description: string
    }
    gallery: {
      title: string
      subtitle: string
    }
    contests: {
      title: string
      subtitle: string
    }
    nfts: {
      title: string
      subtitle: string
    }
  }
  
  // Social Media Links
  twitterUrl: string
  telegramUrl: string
  discordUrl: string
  websiteUrl: string
  
  // Blockchain Configuration
  defaultNetwork: string
  supportedNetworks: string[]
  defaultChainId: string
  
  // Analytics Configuration
  gaId: string
  
  // Other Configuration
  maintenanceMode: boolean
  maintenanceMessage: string
  
  // Development Configuration
  mockData: boolean
  debugMode: boolean
}

// Load configuration from environment variables
function loadConfig(): AppConfig {
  // Check if running in browser environment
  if (typeof window !== 'undefined') {
    // Client-side configuration (from Vite environment variables)
    return {
      // App Configuration
      appName: import.meta.env.VITE_APP_NAME || DEFAULT_CONFIG.appName,
      appDescription: import.meta.env.VITE_APP_DESCRIPTION || DEFAULT_CONFIG.appDescription,
      
      // Coin/Token Configuration
      coinName: import.meta.env.VITE_COIN_NAME || DEFAULT_CONFIG.coinName,
      coinSymbol: import.meta.env.VITE_COIN_SYMBOL || DEFAULT_CONFIG.coinSymbol,
      coinFullName: import.meta.env.VITE_COIN_FULL_NAME || DEFAULT_CONFIG.coinFullName,
      coinDescription: import.meta.env.VITE_COIN_DESCRIPTION || DEFAULT_CONFIG.coinDescription,
      
      // Branding Configuration
      brandColor: import.meta.env.VITE_BRAND_COLOR || DEFAULT_CONFIG.brandColor,
      secondaryColor: import.meta.env.VITE_SECONDARY_COLOR || DEFAULT_CONFIG.secondaryColor,
      accentColor: import.meta.env.VITE_ACCENT_COLOR || DEFAULT_CONFIG.accentColor,
      
      // API Configuration
      apiBaseUrl: import.meta.env.VITE_API_BASE_URL || DEFAULT_CONFIG.apiBaseUrl,
      walletConnectProjectId: import.meta.env.VITE_WALLETCONNECT_PROJECT_ID || DEFAULT_CONFIG.walletConnectProjectId,
      dexScreenerApi: import.meta.env.VITE_DEX_SCREENER_API || DEFAULT_CONFIG.dexScreenerApi,
      dexScreenerEnabled: import.meta.env.VITE_DEX_SCREENER_ENABLED === 'true' || DEFAULT_CONFIG.dexScreenerEnabled,
      dexScreenerTokenSymbol: import.meta.env.VITE_DEX_SCREENER_TOKEN_SYMBOL || DEFAULT_CONFIG.dexScreenerTokenSymbol,
      
      // Feature Flags
      enableWalletConnect: import.meta.env.VITE_ENABLE_WALLETCONNECT === 'true' || DEFAULT_CONFIG.enableWalletConnect,
      enableTestnet: import.meta.env.VITE_ENABLE_TESTNET === 'true' || DEFAULT_CONFIG.enableTestnet,
      enableAnalytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true' || DEFAULT_CONFIG.enableAnalytics,
      
      // Content Configuration
      heroTitle: import.meta.env.VITE_HERO_TITLE || DEFAULT_CONFIG.heroTitle,
      heroSubtitle: import.meta.env.VITE_HERO_SUBTITLE || DEFAULT_CONFIG.heroSubtitle,
      
      // Social Media Links
      twitterUrl: import.meta.env.VITE_TWITTER_URL || DEFAULT_CONFIG.twitterUrl,
      telegramUrl: import.meta.env.VITE_TELEGRAM_URL || DEFAULT_CONFIG.telegramUrl,
      discordUrl: import.meta.env.VITE_DISCORD_URL || DEFAULT_CONFIG.discordUrl,
      websiteUrl: import.meta.env.VITE_WEBSITE_URL || DEFAULT_CONFIG.websiteUrl,
      
      // Blockchain Configuration
      defaultNetwork: import.meta.env.VITE_DEFAULT_NETWORK || DEFAULT_CONFIG.defaultNetwork,
      supportedNetworks: import.meta.env.VITE_SUPPORTED_NETWORKS 
        ? import.meta.env.VITE_SUPPORTED_NETWORKS.split(',') 
        : DEFAULT_CONFIG.supportedNetworks,
      defaultChainId: import.meta.env.VITE_DEFAULT_CHAIN_ID || DEFAULT_CONFIG.defaultChainId,
      
      // Analytics Configuration
      gaId: import.meta.env.VITE_GA_ID || DEFAULT_CONFIG.gaId,
      
      // Other Configuration
      maintenanceMode: import.meta.env.VITE_MAINTENANCE_MODE === 'true' || DEFAULT_CONFIG.maintenanceMode,
      maintenanceMessage: import.meta.env.VITE_MAINTENANCE_MESSAGE || DEFAULT_CONFIG.maintenanceMessage,
      
      // Image Configuration - NEW
      imageBasePath: import.meta.env.VITE_IMAGE_BASE_PATH || DEFAULT_CONFIG.imageBasePath,
      heroImages: {
        home: import.meta.env.VITE_HERO_IMAGE_HOME || DEFAULT_CONFIG.heroImages.home,
        token: import.meta.env.VITE_HERO_IMAGE_TOKEN || DEFAULT_CONFIG.heroImages.token,
        gallery: import.meta.env.VITE_HERO_IMAGE_GALLERY || DEFAULT_CONFIG.heroImages.gallery,
        contests: import.meta.env.VITE_HERO_IMAGE_CONTESTS || DEFAULT_CONFIG.heroImages.contests,
        nfts: import.meta.env.VITE_HERO_IMAGE_NFTS || DEFAULT_CONFIG.heroImages.nfts
      },
      memeImages: {
        aiDoge: import.meta.env.VITE_MEME_IMAGE_AI_DOGE || DEFAULT_CONFIG.memeImages.aiDoge,
        futureMeme: import.meta.env.VITE_MEME_IMAGE_FUTURE_MEME || DEFAULT_CONFIG.memeImages.futureMeme,
        robotCat: import.meta.env.VITE_MEME_IMAGE_ROBOT_CAT || DEFAULT_CONFIG.memeImages.robotCat,
        cyberShiba: import.meta.env.VITE_MEME_IMAGE_CYBER_SHIBA || DEFAULT_CONFIG.memeImages.cyberShiba,
        neonPepe: import.meta.env.VITE_MEME_IMAGE_NEON_PEPE || DEFAULT_CONFIG.memeImages.neonPepe,
        quantumDog: import.meta.env.VITE_MEME_IMAGE_QUANTUM_DOG || DEFAULT_CONFIG.memeImages.quantumDog,
        aiOverlord: import.meta.env.VITE_MEME_IMAGE_AI_OVERLORD || DEFAULT_CONFIG.memeImages.aiOverlord,
        memeMachine: import.meta.env.VITE_MEME_IMAGE_MEME_MACHINE || DEFAULT_CONFIG.memeImages.memeMachine
      },
      nftImages: {
        aiPioneers: import.meta.env.VITE_NFT_IMAGE_AI_PIONEERS || DEFAULT_CONFIG.nftImages.aiPioneers,
        neonLegends: import.meta.env.VITE_NFT_IMAGE_NEON_LEGENDS || DEFAULT_CONFIG.nftImages.neonLegends,
        cyberDogs: import.meta.env.VITE_NFT_IMAGE_CYBER_DOGS || DEFAULT_CONFIG.nftImages.cyberDogs,
        quantumCats: import.meta.env.VITE_NFT_IMAGE_QUANTUM_CATS || DEFAULT_CONFIG.nftImages.quantumCats,
        digitalDreamers: import.meta.env.VITE_NFT_IMAGE_DIGITAL_DREAMERS || DEFAULT_CONFIG.nftImages.digitalDreamers,
        futureCreators: import.meta.env.VITE_NFT_IMAGE_FUTURE_CREATORS || DEFAULT_CONFIG.nftImages.futureCreators,
        memeMasters: import.meta.env.VITE_NFT_IMAGE_MEME_MASTERS || DEFAULT_CONFIG.nftImages.memeMasters,
        aiVisionaries: import.meta.env.VITE_NFT_IMAGE_AI_VISIONARIES || DEFAULT_CONFIG.nftImages.aiVisionaries
      },
      
      // Page Content Configuration - NEW
      pageContent: {
        home: {
          title: import.meta.env.VITE_PAGE_HOME_TITLE || DEFAULT_CONFIG.pageContent.home.title,
          subtitle: import.meta.env.VITE_PAGE_HOME_SUBTITLE || DEFAULT_CONFIG.pageContent.home.subtitle
        },
        token: {
          title: import.meta.env.VITE_PAGE_TOKEN_TITLE || DEFAULT_CONFIG.pageContent.token.title,
          description: import.meta.env.VITE_PAGE_TOKEN_DESCRIPTION || DEFAULT_CONFIG.pageContent.token.description
        },
        gallery: {
          title: import.meta.env.VITE_PAGE_GALLERY_TITLE || DEFAULT_CONFIG.pageContent.gallery.title,
          subtitle: import.meta.env.VITE_PAGE_GALLERY_SUBTITLE || DEFAULT_CONFIG.pageContent.gallery.subtitle
        },
        contests: {
          title: import.meta.env.VITE_PAGE_CONTESTS_TITLE || DEFAULT_CONFIG.pageContent.contests.title,
          subtitle: import.meta.env.VITE_PAGE_CONTESTS_SUBTITLE || DEFAULT_CONFIG.pageContent.contests.subtitle
        },
        nfts: {
          title: import.meta.env.VITE_PAGE_NFTS_TITLE || DEFAULT_CONFIG.pageContent.nfts.title,
          subtitle: import.meta.env.VITE_PAGE_NFTS_SUBTITLE || DEFAULT_CONFIG.pageContent.nfts.subtitle
        }
      },

      // Development Configuration
      mockData: import.meta.env.VITE_MOCK_DATA === 'true' || DEFAULT_CONFIG.mockData,
      debugMode: import.meta.env.VITE_DEBUG_MODE === 'true' || DEFAULT_CONFIG.debugMode
    }
  } else {
    // Server-side configuration (Node.js environment)
    return {
      ...DEFAULT_CONFIG,
      // Add any server-specific overrides here
    }
  }
}

// Singleton configuration instance
let config: AppConfig | null = null

/**
 * Get the application configuration
 * @returns The application configuration object
 */
export function getConfig(): AppConfig {
  if (!config) {
    config = loadConfig()
    
    if (config.debugMode) {
      console.log('📋 Configuration loaded:', config)
    }
  }
  
  return config
}

/**
 * Update configuration (for testing or dynamic changes)
 * @param newConfig Partial configuration to update
 */
export function updateConfig(newConfig: Partial<AppConfig>): void {
  if (!config) {
    config = loadConfig()
  }
  
  config = { ...config, ...newConfig }
  
  if (config.debugMode) {
    console.log('🔄 Configuration updated:', config)
  }
}

/**
 * Reset configuration to defaults
 */
export function resetConfig(): void {
  config = { ...DEFAULT_CONFIG }
  
  if (config.debugMode) {
    console.log('🔄 Configuration reset to defaults')
  }
}

// Export configuration type for use in other files
export type { AppConfig }