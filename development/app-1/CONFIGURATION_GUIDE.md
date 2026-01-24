# 🛠️ AIROFL Complete Configuration Guide

## 🎯 Make the Application Fully Configurable for Any Memecoin

This guide explains how to **completely reconfigure** the AIROFL application for any memecoin by simply updating the `.env` file.

## 📋 Overview

The application is now **100% configurable** through environment variables. You can change:
- **Coin/Token Information** (name, symbol, description)
- **Branding & Colors** (gradients, themes)
- **All Images** (hero images, memes, NFTs)
- **Page Content** (titles, descriptions)
- **Feature Flags** (enable/disable features)
- **API Endpoints** (connect to your services)

## 🔧 Quick Start: Rebrand for Your Memecoin

### Step 1: Copy the Example File
```bash
cp .env.example .env
```

### Step 2: Update Coin Information
```env
# Change these to your coin details
VITE_COIN_NAME="YOURCOIN"
VITE_COIN_SYMBOL="YCOIN"
VITE_COIN_FULL_NAME="Your Coin Full Name"
VITE_COIN_DESCRIPTION="Your amazing memecoin with unique features"
```

### Step 3: Update Branding Colors
```env
# Use your brand colors (hex codes)
VITE_BRAND_COLOR="#FF0000"          # Primary color
VITE_SECONDARY_COLOR="#00FF00"      # Secondary color  
VITE_ACCENT_COLOR="#0000FF"         # Accent color
```

### Step 4: Update Page Content
```env
# Home page
VITE_PAGE_HOME_TITLE="YOURCOIN - Revolutionary Memecoin"
VITE_PAGE_HOME_SUBTITLE="The future of crypto with AI, NFTs, and community rewards"

# Token page
VITE_PAGE_TOKEN_TITLE="YOURCOIN Token Overview"
VITE_PAGE_TOKEN_DESCRIPTION="Revolutionary memecoin with real utility and community benefits"
```

### Step 5: Update Image Paths (Optional)
```env
# If you have custom images, update paths
VITE_HERO_IMAGE_HOME="/images/yourcoin-hero.svg"
VITE_MEME_IMAGE_AI_DOGE="/images/yourcoin-meme-1.svg"
# ... update all image paths as needed
```

### Step 6: Restart and Test
```bash
npm run dev
```

Visit `http://localhost:3001` to see your rebranded application!

## 📁 Complete Configuration Categories

### 1. Coin/Token Configuration
**Purpose**: Define your coin's identity
**Variables**:
```env
VITE_COIN_NAME="AIROFL"
VITE_COIN_SYMBOL="AIROFL"
VITE_COIN_FULL_NAME="AI Meme Fusion Coin"
VITE_COIN_DESCRIPTION="The AI-powered memecoin with real utility..."
```

### 2. Branding Configuration
**Purpose**: Set your visual identity
**Variables**:
```env
VITE_BRAND_COLOR="#6366F1"      # Primary brand color
VITE_SECONDARY_COLOR="#8B5CF6"  # Secondary color
VITE_ACCENT_COLOR="#EC4899"     # Accent color
```

### 3. Image Configuration (NEW!)
**Purpose**: Control all images in the application
**Variables**:
```env
# Base path for all images
VITE_IMAGE_BASE_PATH="/images"

# Hero images (5 pages)
VITE_HERO_IMAGE_HOME="/images/hero/hero-ai-crypto.svg"
VITE_HERO_IMAGE_TOKEN="/images/tokens/token-crypto-blockchain.svg"
VITE_HERO_IMAGE_GALLERY="/images/memes/meme-ai-funny.svg"
VITE_HERO_IMAGE_CONTESTS="/images/contests/contest-competition-trophy.svg"
VITE_HERO_IMAGE_NFTS="/images/nfts/nft-digital-art.svg"

# Meme images (8 memes)
VITE_MEME_IMAGE_AI_DOGE="/images/memes/ai-doge.svg"
VITE_MEME_IMAGE_FUTURE_MEME="/images/memes/future-meme.svg"
VITE_MEME_IMAGE_ROBOT_CAT="/images/memes/robot-cat.svg"
VITE_MEME_IMAGE_CYBER_SHIBA="/images/memes/cyber-shiba.svg"
VITE_MEME_IMAGE_NEON_PEPE="/images/memes/neon-pepe.svg"
VITE_MEME_IMAGE_QUANTUM_DOG="/images/memes/quantum-dog.svg"
VITE_MEME_IMAGE_AI_OVERLORD="/images/memes/ai-overlord.svg"
VITE_MEME_IMAGE_MEME_MACHINE="/images/memes/meme-machine.svg"

# NFT images (8 collections)
VITE_NFT_IMAGE_AI_PIONEERS="/images/nfts/ai-pioneers.svg"
VITE_NFT_IMAGE_NEON_LEGENDS="/images/nfts/neon-legends.svg"
VITE_NFT_IMAGE_CYBER_DOGS="/images/nfts/cyber-dogs.svg"
VITE_NFT_IMAGE_QUANTUM_CATS="/images/nfts/quantum-cats.svg"
VITE_NFT_IMAGE_DIGITAL_DREAMERS="/images/nfts/digital-dreamers.svg"
VITE_NFT_IMAGE_FUTURE_CREATORS="/images/nfts/future-creators.svg"
VITE_NFT_IMAGE_MEME_MASTERS="/images/nfts/meme-masters.svg"
VITE_NFT_IMAGE_AI_VISIONARIES="/images/nfts/ai-visionaries.svg"
```

### 4. Page-Specific Content (NEW!)
**Purpose**: Customize content for each page
**Variables**:
```env
# Home page
VITE_PAGE_HOME_TITLE="AIROFL - AI Meme Fusion Coin"
VITE_PAGE_HOME_SUBTITLE="The future of memecoins powered by AI..."

# Token page
VITE_PAGE_TOKEN_TITLE="AIROFL Token Overview"
VITE_PAGE_TOKEN_DESCRIPTION="The AI-powered memecoin with real utility..."

# Gallery page
VITE_PAGE_GALLERY_TITLE="AI Meme Gallery"
VITE_PAGE_GALLERY_SUBTITLE="Explore AI-generated memes and NFTs..."

# Contests page
VITE_PAGE_CONTESTS_TITLE="AIROFL Contest Hub"
VITE_PAGE_CONTESTS_SUBTITLE="Participate in AI meme contests..."

# NFTs page
VITE_PAGE_NFTS_TITLE="AIROFL NFT Rewards"
VITE_PAGE_NFTS_SUBTITLE="Collect unique AI-generated meme NFTs..."
```

### 5. API Configuration
**Purpose**: Connect to your services
**Variables**:
```env
VITE_API_BASE_URL="https://api.yourcoin.com"
VITE_WALLETCONNECT_PROJECT_ID="your-walletconnect-project-id"
VITE_DEX_SCREENER_API="https://api.dexscreener.com/latest/dex"
VITE_DEX_SCREENER_ENABLED="true"
VITE_DEX_SCREENER_TOKEN_SYMBOL="BTC"
```

### 6. Feature Flags
**Purpose**: Enable/disable features
**Variables**:
```env
VITE_ENABLE_WALLETCONNECT="false"
VITE_ENABLE_TESTNET="false"
VITE_ENABLE_ANALYTICS="false"
```

### 7. Social Media Links
**Purpose**: Connect your community
**Variables**:
```env
VITE_TWITTER_URL="https://twitter.com/yourcoin"
VITE_TELEGRAM_URL="https://t.me/yourcoin"
VITE_DISCORD_URL="https://discord.gg/yourcoin"
VITE_WEBSITE_URL="https://yourcoin.com"
```

### 8. Blockchain Configuration
**Purpose**: Set blockchain parameters
**Variables**:
```env
VITE_DEFAULT_NETWORK="mainnet"
VITE_SUPPORTED_NETWORKS="mainnet,goerli,sepolia"
VITE_DEFAULT_CHAIN_ID="1"
```

### 9. Development Configuration
**Purpose**: Control development behavior
**Variables**:
```env
VITE_MOCK_DATA="true"
VITE_DEBUG_MODE="true"
```

## 🎨 Example: Complete Rebranding

### Before (AIROFL)
```env
VITE_COIN_NAME="AIROFL"
VITE_BRAND_COLOR="#6366F1"
VITE_PAGE_HOME_TITLE="AIROFL - AI Meme Fusion Coin"
```

### After (MEMEAI)
```env
VITE_COIN_NAME="MEMEAI"
VITE_BRAND_COLOR="#FF00FF"
VITE_PAGE_HOME_TITLE="MEMEAI - Ultimate AI Meme Coin"
VITE_PAGE_HOME_SUBTITLE="The future of AI-powered memecoins with NFT rewards"
VITE_PAGE_TOKEN_TITLE="MEMEAI Token Overview"
VITE_PAGE_TOKEN_DESCRIPTION="The ultimate AI meme coin with real utility"
```

### Result
- All instances of "AIROFL" change to "MEMEAI"
- Brand color changes to magenta
- All page titles and content update automatically
- No code changes required!

## 🔄 Advanced Configuration

### Environment-Specific Configurations

Create multiple `.env` files:
```bash
.env                # Default configuration
.env.development    # Development configuration
.env.production     # Production configuration
.env.staging        # Staging configuration
```

### Load Environment-Specific Config
```bash
# Development
cp .env.development .env
npm run dev

# Production
cp .env.production .env
npm run build
```

### Example `.env.production`
```env
# Production Configuration
VITE_APP_NAME="MEMEAI"
VITE_API_BASE_URL="https://api.memeai.com"
VITE_ENABLE_ANALYTICS="true"
VITE_GA_ID="UA-XXXXXX-X"
VITE_MOCK_DATA="false"
VITE_DEBUG_MODE="false"
```

## 📋 Configuration Reference Table

### All Available Variables

| Category | Variable | Type | Default | Description |
|----------|----------|------|---------|-------------|
| **App** | `VITE_APP_NAME` | string | "AIROFL" | Application name |
| **App** | `VITE_APP_DESCRIPTION` | string | "AI Meme Fusion Coin..." | Application description |
| **Coin** | `VITE_COIN_NAME` | string | "AIROFL" | Coin name |
| **Coin** | `VITE_COIN_SYMBOL` | string | "AIROFL" | Coin symbol |
| **Coin** | `VITE_COIN_FULL_NAME` | string | "AI Meme Fusion Coin" | Coin full name |
| **Coin** | `VITE_COIN_DESCRIPTION` | string | "The AI-powered memecoin..." | Coin description |
| **Brand** | `VITE_BRAND_COLOR` | string | "#6366F1" | Primary brand color |
| **Brand** | `VITE_SECONDARY_COLOR` | string | "#8B5CF6" | Secondary color |
| **Brand** | `VITE_ACCENT_COLOR` | string | "#EC4899" | Accent color |
| **Images** | `VITE_IMAGE_BASE_PATH` | string | "/images" | Base image path |
| **Images** | `VITE_HERO_IMAGE_HOME` | string | "/images/hero/..." | Home hero image |
| **Images** | `VITE_HERO_IMAGE_TOKEN` | string | "/images/tokens/..." | Token hero image |
| **Images** | `VITE_HERO_IMAGE_GALLERY` | string | "/images/memes/..." | Gallery hero image |
| **Images** | `VITE_HERO_IMAGE_CONTESTS` | string | "/images/contests/..." | Contests hero image |
| **Images** | `VITE_HERO_IMAGE_NFTS` | string | "/images/nfts/..." | NFTs hero image |
| **Images** | `VITE_MEME_IMAGE_*` | string | Various | Meme images (8 total) |
| **Images** | `VITE_NFT_IMAGE_*` | string | Various | NFT images (8 total) |
| **Pages** | `VITE_PAGE_HOME_TITLE` | string | "AIROFL - AI Meme..." | Home page title |
| **Pages** | `VITE_PAGE_HOME_SUBTITLE` | string | "The future of..." | Home page subtitle |
| **Pages** | `VITE_PAGE_TOKEN_TITLE` | string | "AIROFL Token..." | Token page title |
| **Pages** | `VITE_PAGE_TOKEN_DESCRIPTION` | string | "The AI-powered..." | Token page description |
| **Pages** | `VITE_PAGE_GALLERY_TITLE` | string | "AI Meme Gallery" | Gallery page title |
| **Pages** | `VITE_PAGE_GALLERY_SUBTITLE` | string | "Explore AI-generated..." | Gallery page subtitle |
| **Pages** | `VITE_PAGE_CONTESTS_TITLE` | string | "AIROFL Contest Hub" | Contests page title |
| **Pages** | `VITE_PAGE_CONTESTS_SUBTITLE` | string | "Participate in..." | Contests page subtitle |
| **Pages** | `VITE_PAGE_NFTS_TITLE` | string | "AIROFL NFT Rewards" | NFTs page title |
| **Pages** | `VITE_PAGE_NFTS_SUBTITLE` | string | "Collect unique..." | NFTs page subtitle |
| **API** | `VITE_API_BASE_URL` | string | "https://api.airofl.com" | API base URL |
| **API** | `VITE_WALLETCONNECT_PROJECT_ID` | string | "your-project-id" | WalletConnect ID |
| **API** | `VITE_DEX_SCREENER_API` | string | "https://api.dexscreener.com/..." | DEX Screener API |
| **API** | `VITE_DEX_SCREENER_ENABLED` | boolean | "false" | Enable DEX Screener |
| **API** | `VITE_DEX_SCREENER_TOKEN_SYMBOL` | string | "BTC" | DEX Screener symbol |
| **Features** | `VITE_ENABLE_WALLETCONNECT` | boolean | "false" | Enable WalletConnect |
| **Features** | `VITE_ENABLE_TESTNET` | boolean | "false" | Enable testnet mode |
| **Features** | `VITE_ENABLE_ANALYTICS` | boolean | "false" | Enable analytics |
| **Social** | `VITE_TWITTER_URL` | string | "https://twitter.com/airofl" | Twitter URL |
| **Social** | `VITE_TELEGRAM_URL` | string | "https://t.me/airofl" | Telegram URL |
| **Social** | `VITE_DISCORD_URL` | string | "https://discord.gg/airofl" | Discord URL |
| **Social** | `VITE_WEBSITE_URL` | string | "https://airofl.com" | Website URL |
| **Blockchain** | `VITE_DEFAULT_NETWORK` | string | "mainnet" | Default network |
| **Blockchain** | `VITE_SUPPORTED_NETWORKS` | string | "mainnet,goerli,sepolia" | Supported networks |
| **Blockchain** | `VITE_DEFAULT_CHAIN_ID` | string | "1" | Default chain ID |
| **Analytics** | `VITE_GA_ID` | string | "" | Google Analytics ID |
| **Other** | `VITE_MAINTENANCE_MODE` | boolean | "false" | Maintenance mode |
| **Other** | `VITE_MAINTENANCE_MESSAGE` | string | "We'll be back soon!" | Maintenance message |
| **Dev** | `VITE_MOCK_DATA` | boolean | "true" | Enable mock data |
| **Dev** | `VITE_DEBUG_MODE` | boolean | "true" | Enable debug mode |

## 🎯 Best Practices

### 1. Use Descriptive Names
```env
# Good
VITE_COIN_NAME="MEMEAI"

# Bad
VITE_NAME="MEMEAI"
```

### 2. Group Related Settings
```env
# Coin Configuration
VITE_COIN_NAME="MEMEAI"
VITE_COIN_SYMBOL="MEMEAI"
VITE_COIN_FULL_NAME="Meme AI Coin"
```

### 3. Use Comments
```env
# Blockchain Configuration
# Supported networks: mainnet, goerli, sepolia
VITE_SUPPORTED_NETWORKS="mainnet,goerli"
```

### 4. Boolean Values
```env
# Use "true" or "false" (strings)
VITE_ENABLE_FEATURE="true"
```

### 5. Arrays
```env
# Comma-separated values
VITE_SUPPORTED_NETWORKS="mainnet,goerli,sepolia"
```

## 🚀 Migration Guide

### From Hardcoded to Configurable

**Before** (Hardcoded):
```jsx
// src/pages/HomePage.tsx
<h1>AIROFL - AI Meme Fusion Coin</h1>
<img src="/images/hero/hero-ai-crypto.svg" />
```

**After** (Configurable):
```jsx
// src/pages/HomePage.tsx
const { home } = usePageConfig()
const { heroImages } = useImageConfig()

<h1>{home.title}</h1>
<img src={heroImages.home} />
```

### Configuration Files

**Updated Files**:
- `.env.example` - Complete configuration template
- `src/config/appConfig.ts` - Extended configuration interface
- `src/hooks/useImageConfig.ts` - New image configuration hooks
- `src/hooks/usePageConfig.ts` - New page configuration hooks
- All page components - Updated to use configuration

## 📚 Additional Resources

### Configuration Files
- `.env.example` - Template with all options
- `.env` - Your active configuration
- `CONFIGURATION.md` - Full configuration guide
- `CONFIGURATION_GUIDE.md` - This file

### Code Files
- `src/config/appConfig.ts` - Configuration loader
- `src/hooks/useConfig.ts` - Configuration hooks
- `src/hooks/useImageConfig.ts` - Image hooks
- `src/hooks/usePageConfig.ts` - Page hooks

## 🎉 Success Checklist

- [ ] Create `.env` file from template
- [ ] Update coin name and branding
- [ ] Configure all page content
- [ ] Set up API endpoints
- [ ] Configure feature flags
- [ ] Add social media links
- [ ] Set blockchain parameters
- [ ] Test configuration changes
- [ ] Add `.env` to `.gitignore`
- [ ] Create `.env.example` for sharing

## 💡 Pro Tips

### 1. Version Control
```bash
# Add .env to .gitignore for security
echo ".env" >> .gitignore

# Add example .env file
cp .env .env.example
```

### 2. Security
- Never commit `.env` files with sensitive data
- Use `.env.example` with placeholder values
- Add `.env` to `.gitignore`

### 3. Testing
```bash
# Test configuration loading
npm run dev

# Check browser console for config
console.log('Config:', getConfig())
```

### 4. Debugging
```env
# Enable debug mode
VITE_DEBUG_MODE="true"
```

## 🚨 Troubleshooting

### Configuration Not Loading
1. Check `.env` file exists
2. Verify Vite is running
3. Check browser console for errors
4. Restart development server

### Changes Not Appearing
1. Clear browser cache
2. Restart development server
3. Check for typos in variable names
4. Verify environment variable format

### Missing Variables
1. Check `.env` file for variable
2. Verify variable name matches
3. Use default values as fallback
4. Check for typos

---

**Last Updated**: 2026-01-21
**Status**: Complete Configuration System
**Maintainer**: AIROFL Development Team
**Purpose**: Enable easy rebranding for any memecoin