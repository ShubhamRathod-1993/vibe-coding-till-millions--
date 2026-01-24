export interface TokenInfo {
  name: string
  symbol: string
  totalSupply: string
  blockchain: string
  contractAddress: string
}

export interface FeatureItem {
  name: string
  description?: string
  icon?: React.ReactNode
}

export interface RoadmapItem {
  phase: string
  title: string
  description: string
  status: 'completed' | 'in-progress' | 'planned'
  date: string
}

export interface TokenomicsDistribution {
  name: string
  value: number
  color: string
}

export interface TokenomicsData {
  totalSupply: string
  distribution: TokenomicsDistribution[]
}

export interface NFTItem {
  id: string
  name: string
  description: string
  image: string
  rarity: string
  price: string
}

export interface SiteConfig {
  name: string
  description: string
  url: string
  ogImage: string
  links: {
    twitter: string
    telegram: string
    discord: string
    github: string
  }
  token: TokenInfo
  features: string[]
  roadmap: RoadmapItem[]
  tokenomics: TokenomicsData
  nfts: NFTItem[]
}