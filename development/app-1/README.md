# AIROFL - AI Meme Fusion Coin

A complete AI-powered memecoin platform with NFT rewards and community contests.

## 🚀 Features

- **AI-Powered Memes**: AI-generated meme creation and gallery
- **NFT Rewards**: Collect unique AI-generated meme NFTs
- **Community Contests**: Participate in AI meme contests and win rewards
- **Token Economy**: AIROFL token with real utility and transparent tokenomics
- **Responsive Design**: Beautiful, mobile-first UI with animated backgrounds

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
│   ├── App.tsx              # Main application
│   └── main.tsx             # Entry point
├── .gitignore
├── package.json
├── README.md
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
└── index.html
```

## 🛠️ Technologies

- **Frontend**: React 18 + TypeScript + Vite
- **UI**: Tailwind CSS + Custom Components
- **State**: Zustand (future implementation)
- **Animations**: Framer Motion + tsparticles
- **Icons**: Lucide React
- **Routing**: React Router DOM

## 🎨 Design System

### Colors
- **Primary**: `#FF5733` (Vibrant Orange)
- **Secondary**: `#33B5FF` (Electric Blue)
- **Accent**: `#9933FF` (Vivid Purple)

### Typography
- **Display**: Custom font stack with bold weights
- **Body**: System font stack for readability

### Components
- **Buttons**: Gradient backgrounds with hover effects
- **Cards**: Border gradients with shadow effects
- **Animations**: Smooth transitions and particle effects

## 📱 Pages

### 1. HomePage
- Landing page with hero section
- Feature highlights (Token, Gallery, Contests)
- Token statistics overview
- Wallet connection interface

### 2. TokenOverview
- Detailed token information
- Tokenomics and distribution
- Live token statistics dashboard
- Roadmap and future plans

### 3. MemeGallery
- AI-generated meme showcase
- Search and filtering functionality
- Grid/List view toggle
- Meme details and rarity indicators

### 4. ContestHub
- Active, upcoming, and completed contests
- Contest participation interface
- Leaderboard and top winners
- Contest rules and guidelines

### 5. NFTRewards
- NFT collections showcase
- NFT details and rarity
- How to earn NFTs
- NFT benefits and utilities

## 🔧 Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
npm install
```

### Running the App
```bash
npm run dev
```

### Building for Production
```bash
npm run build
```

### Linting
```bash
npm run lint
```

## 🚀 Future Roadmap

### Phase 2: AI Integration
- Real AI meme generation API
- Dynamic meme creation interface
- AI-powered contest judging

### Phase 3: Blockchain Integration
- Real wallet connection (MetaMask, etc.)
- Smart contract integration
- Token transactions and NFT minting

### Phase 4: Community Features
- User profiles and dashboards
- Social features and sharing
- Enhanced contest platform

## 📝 License

MIT License - Free for personal and commercial use.

## 🤝 Contributing

Contributions are welcome! Please open issues and pull requests for any improvements or bug fixes.

## 📬 Contact

For questions or support, please contact the AIROFL team.
