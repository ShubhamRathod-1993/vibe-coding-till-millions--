export const siteConfig = {
  name: "DoggoCoin",
  description: "The next generation meme coin with NFT marketplace, staking rewards, and community governance",
  url: "https://doggocoin.com",
  ogImage: "https://doggocoin.com/og.jpg",
  links: {
    twitter: "https://twitter.com/doggocoin",
    telegram: "https://t.me/doggocoin",
    discord: "https://discord.gg/doggocoin",
    github: "https://github.com/doggocoin",
  },
  token: {
    name: "DoggoCoin",
    symbol: "DOGGO",
    totalSupply: "1,000,000,000",
    blockchain: "Ethereum",
    contractAddress: "0x1234567890abcdef1234567890abcdef12345678",
  },
  features: [
    "NFT Marketplace",
    "Staking Rewards", 
    "Community Governance",
    "Low Transaction Fees",
    "Fast Transactions"
  ],
  roadmap: [
    {
      phase: "Phase 1",
      title: "Launch & Community Building",
      description: "Launch DoggoCoin with initial liquidity and build core community",
      status: "completed",
      date: "Q1 2024"
    },
    {
      phase: "Phase 2",
      title: "NFT Marketplace Development",
      description: "Develop and launch the DoggoCoin NFT marketplace",
      status: "in-progress",
      date: "Q2 2024"
    },
    {
      phase: "Phase 3",
      title: "Staking Platform",
      description: "Launch staking platform with attractive rewards",
      status: "planned",
      date: "Q3 2024"
    },
    {
      phase: "Phase 4",
      title: "Community Governance",
      description: "Implement DAO governance for community decisions",
      status: "planned",
      date: "Q4 2024"
    }
  ],
  tokenomics: {
    totalSupply: "1,000,000,000",
    distribution: [
      { name: "Community Rewards", value: 40, color: "#3f308a" },
      { name: "Staking Rewards", value: 25, color: "#00bcd4" },
      { name: "Team & Advisors", value: 15, color: "#f38020" },
      { name: "Marketing & Partnerships", value: 10, color: "#4caf50" },
      { name: "Liquidity Pool", value: 10, color: "#ff9800" }
    ]
  },
  nfts: [
    {
      id: "1",
      name: "Golden Doggo",
      description: "Exclusive golden edition Doggo NFT",
      image: "/nfts/golden-doggo.jpg",
      rarity: "Legendary",
      price: "5 ETH"
    },
    {
      id: "2",
      name: "Silver Doggo",
      description: "Rare silver edition Doggo NFT",
      image: "/nfts/silver-doggo.jpg",
      rarity: "Rare",
      price: "1 ETH"
    },
    {
      id: "3",
      name: "Bronze Doggo",
      description: "Common bronze edition Doggo NFT",
      image: "/nfts/bronze-doggo.jpg",
      rarity: "Common",
      price: "0.1 ETH"
    }
  ]
}