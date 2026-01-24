# 🤖 AGENTS.md - AI Agent Guide for AIROFL Codebase

## 📋 Overview

This document provides essential information for AI agents working with the AIROFL codebase - a React + TypeScript + Vite application for an AI-powered memecoin platform with NFT rewards and community contests.

## 🛠️ Essential Commands

### Build & Development
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Testing
```bash
# Run test files (JavaScript/TypeScript)
node src/test/configTest.js
node src/test/walletTest.ts
```

## 📁 Project Structure

```
airofl/
├── public/                  # Static assets
├── src/
│   ├── components/          # React components
│   │   ├── ui/              # UI primitives (shadcn-inspired)
│   │   ├── AnimatedBackground.tsx
│   │   ├── ThemeProvider.tsx
│   │   ├── WalletConnect.tsx
│   │   ├── StatsDashboard.tsx
│   │   └── AIROFLCard.tsx
│   ├── lib/                 # Utilities and helpers
│   │   ├── utils.ts         # Utility functions
│   │   └── chat.ts          # (Future) Chat utilities
│   ├── pages/               # Application pages
│   │   ├── HomePage.tsx
│   │   ├── TokenOverview.tsx
│   │   ├── MemeGallery.tsx
│   │   ├── ContestHub.tsx
│   │   └── NFTRewards.tsx
│   ├── services/            # Service implementations
│   │   └── walletService.ts # Wallet connection service
│   ├── config/              # Configuration system
│   │   └── appConfig.ts     # Configuration loader
│   ├── hooks/               # Custom React hooks
│   │   └── useConfig.ts     # Configuration hooks
│   ├── App.tsx              # Main application
│   └── main.tsx             # Entry point
├── .env.example             # Environment configuration template
├── package.json
├── README.md
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js
├── eslint.config.ts         # ESLint configuration
├── index.html
└── AGENTS.md                # This file
```

## 🎯 Key Files and Their Purpose

### Configuration System
- **`src/config/appConfig.ts`**: Central configuration loader that reads from environment variables with TypeScript type safety
- **`src/hooks/useConfig.ts`**: React hooks for accessing configuration (`useConfig()`, `useCoinConfig()`, `useFeatureFlags()`, `useBranding()`)
- **`.env.example`**: Template for environment configuration

### Core Components
- **`src/components/ThemeProvider.tsx`**: Theme management with light/dark mode support
- **`src/components/WalletConnect.tsx`**: Wallet connection interface
- **`src/services/walletService.ts`**: Wallet detection and connection logic using ethers.js

### Pages
- **`src/pages/HomePage.tsx`**: Main landing page with hero section, features, and stats
- **`src/pages/TokenOverview.tsx`**: Token information and statistics
- **`src/pages/MemeGallery.tsx`**: AI-generated meme showcase
- **`src/pages/ContestHub.tsx`**: Community contest platform
- **`src/pages/NFTRewards.tsx`**: NFT collections and rewards

### Utilities
- **`src/lib/utils.ts`**: Utility functions including `cn()` for class merging, formatting functions, and mock data generators

## 🔧 Configuration System

### Environment Variables
All configuration is handled through `.env` files using Vite's environment variable system. Variables must start with `VITE_` to be exposed to client code.

**Key Configuration Categories:**
- **App Configuration**: `VITE_APP_NAME`, `VITE_APP_DESCRIPTION`
- **Coin/Token**: `VITE_COIN_NAME`, `VITE_COIN_SYMBOL`, `VITE_COIN_FULL_NAME`
- **Branding**: `VITE_BRAND_COLOR`, `VITE_SECONDARY_COLOR`, `VITE_ACCENT_COLOR`
- **API**: `VITE_API_BASE_URL`, `VITE_WALLETCONNECT_PROJECT_ID`
- **Feature Flags**: `VITE_ENABLE_WALLETCONNECT`, `VITE_ENABLE_TESTNET`, `VITE_ENABLE_ANALYTICS`
- **Content**: `VITE_HERO_TITLE`, `VITE_HERO_SUBTITLE`
- **Social Media**: `VITE_TWITTER_URL`, `VITE_TELEGRAM_URL`, `VITE_DISCORD_URL`
- **Blockchain**: `VITE_DEFAULT_NETWORK`, `VITE_SUPPORTED_NETWORKS`, `VITE_DEFAULT_CHAIN_ID`
- **Development**: `VITE_MOCK_DATA`, `VITE_DEBUG_MODE`

### Using Configuration in Code
```typescript
// Import configuration hooks
import { useConfig, useCoinConfig, useFeatureFlags, useBranding } from '../hooks/useConfig'

// In a React component
function MyComponent() {
  const config = useConfig()
  const { coinName, coinSymbol } = useCoinConfig()
  const { walletConnectEnabled } = useFeatureFlags()
  const { brandColor } = useBranding()
  
  return (
    <div>
      <h1>{coinName}</h1>
      <p>Brand color: {brandColor}</p>
    </div>
  )
}
```

## 🧪 Testing Approach

### Test Files Location
Tests are located in `src/test/` directory with various test files:
- `configTest.js`: Configuration system tests
- `walletTest.ts`: Wallet connection tests
- `contestTest.js`, `nftTest.js`, `tokenMarketTest.js`: Feature-specific tests

### Running Tests
```bash
# Run configuration tests
node src/test/configTest.js

# Run wallet tests
node src/test/walletTest.ts
```

### Test Patterns
- Tests use console.log for reporting
- Mock objects are used for browser APIs (window.ethereum)
- Tests verify configuration loading, component integration, and functionality

## 💡 Code Patterns and Conventions

### React + TypeScript
- Functional components with TypeScript interfaces
- Custom hooks for shared logic
- React Router for navigation
- Zustand for state management (planned)

### Styling
- **Tailwind CSS**: Primary styling system
- **Custom Colors**: Defined in `tailwind.config.js`
- **Animations**: Custom animations using Framer Motion and tsparticles
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

### Utility Functions
- **`cn()`**: Class name merging using `clsx` and `tailwind-merge`
- **Formatting**: Currency, number, and address formatting utilities
- **Mock Data**: Functions for generating mock tokens, memes, contests, and NFTs

### Wallet Integration
- **ethers.js**: For blockchain interactions
- **Injected Providers**: MetaMask, Coinbase Wallet, Trust Wallet, Bitget
- **Wallet Detection**: Automatic detection of available wallets
- **Connection Flow**: Request accounts → Create provider → Get signer → Return wallet info

## ⚠️ Gotchas and Important Notes

### 1. Environment Variables
- **Must start with `VITE_`** to be exposed to client code
- **Boolean values** should be strings (`"true"` or `"false"`)
- **Arrays** should be comma-separated strings
- **Never commit `.env` files** with sensitive data

### 2. Wallet Integration
- **Browser-only**: Wallet code runs only in browser environment
- **Type checking**: `typeof window !== 'undefined'` before accessing `window.ethereum`
- **Error handling**: Comprehensive error handling for wallet operations

### 3. Configuration Loading
- **Singleton pattern**: Configuration is loaded once and cached
- **Debug mode**: When `VITE_DEBUG_MODE="true"`, configuration is logged to console
- **Default values**: All configuration has sensible defaults

### 4. TypeScript
- **Strict typing**: Full TypeScript support throughout
- **Interfaces**: Well-defined interfaces for configuration and data structures
- **Type safety**: Configuration hooks return typed objects

### 5. Build Process
- **Vite**: Fast build tool with TypeScript support
- **ESLint**: Code linting with TypeScript support
- **Tailwind**: CSS processing with PostCSS

## 🔄 Common Workflows

### Adding a New Page
1. Create new `.tsx` file in `src/pages/`
2. Add route in `src/App.tsx`
3. Import and use configuration hooks as needed
4. Style with Tailwind CSS classes
5. Add navigation links in components

### Adding Configuration
1. Add new variable to `.env.example`
2. Add to `DEFAULT_CONFIG` in `src/config/appConfig.ts`
3. Add to `AppConfig` interface
4. Add to environment variable loader
5. Create hook if needed (or extend existing hooks)

### Adding Utility Function
1. Add function to `src/lib/utils.ts`
2. Export the function
3. Import and use in components
4. Add tests in `src/test/` if applicable

## 📚 Documentation Resources

### Internal Documentation
- **`README.md`**: Project overview and setup instructions
- **`CONFIGURATION.md`**: Complete configuration guide
- **`CONFIGURATION_SUMMARY.md`**: Quick configuration reference
- **`.env.example`**: Environment variable template with comments

### External Resources
- **Vite**: https://vitejs.dev/
- **React**: https://react.dev/
- **TypeScript**: https://www.typescriptlang.org/
- **Tailwind CSS**: https://tailwindcss.com/
- **ethers.js**: https://docs.ethers.org/
- **ESLint**: https://eslint.org/

## 🎯 Best Practices for Agents

### 1. Configuration First
- **Always check configuration** before modifying code
- **Use existing hooks** (`useConfig`, `useCoinConfig`, etc.)
- **Leverage environment variables** for customization

### 2. Follow Existing Patterns
- **Match code style** (indentation, naming, structure)
- **Use existing utilities** (`cn()`, formatting functions)
- **Follow component structure** (props, hooks, JSX)

### 3. Type Safety
- **Always use TypeScript interfaces**
- **Type all function parameters and returns**
- **Use type guards** for runtime checks

### 4. Error Handling
- **Handle browser environment** (`typeof window` checks)
- **Validate inputs** before processing
- **Provide helpful error messages**

### 5. Testing
- **Run existing tests** before making changes
- **Add tests** for new functionality
- **Verify configuration** loads correctly

### 6. Documentation
- **Update documentation** when adding features
- **Add comments** for complex logic
- **Keep READMEs** up to date

## 🚀 Quick Start for New Agents

1. **Read the codebase**: Start with `src/App.tsx`, `src/main.tsx`, and `src/config/appConfig.ts`
2. **Understand configuration**: Review `.env.example` and `CONFIGURATION.md`
3. **Run the app**: `npm install && npm run dev`
4. **Explore components**: Look at `src/components/` and `src/pages/`
5. **Check utilities**: Review `src/lib/utils.ts` and `src/hooks/`
6. **Run tests**: Execute test files in `src/test/`

## 💡 Pro Tips

### Finding Things Quickly
- **Search for configuration**: Look for `useConfig()` calls in components
- **Find wallet usage**: Search for `useWallet` or `connectWallet`
- **Locate routes**: Check `src/App.tsx` for route definitions
- **Style references**: Search for `className="` in components

### Common Issues
- **Configuration not loading**: Check `.env` file exists and variables start with `VITE_`
- **Wallet not detected**: Ensure `window.ethereum` is available (browser only)
- **Type errors**: Verify TypeScript interfaces match actual data
- **Build failures**: Run `npm run lint` to check for linting issues

### Debugging
- **Enable debug mode**: Set `VITE_DEBUG_MODE="true"` in `.env`
- **Check console logs**: Configuration is logged when debug mode is enabled
- **Verify environment**: Use `import.meta.env` to check loaded variables
- **Test incrementally**: Make small changes and verify each step

## 🎓 Learning Resources

### For Understanding This Codebase
1. **Vite Environment Variables**: Learn how Vite handles `.env` files
2. **React Hooks**: Understand custom hooks pattern
3. **TypeScript with React**: Type-safe React development
4. **Tailwind CSS**: Utility-first CSS framework
5. **ethers.js**: Ethereum wallet and blockchain interactions

### For Extending Functionality
1. **Zustand**: State management (planned integration)
2. **React Router**: Advanced routing patterns
3. **Framer Motion**: Advanced animations
4. **Web3Modal**: Wallet connection UI (planned)
5. **API Integration**: Connecting to backend services

---

**Last Updated**: 2026-01-21
**Maintainer**: AIROFL Development Team
**Purpose**: Help AI agents work effectively with the AIROFL codebase
