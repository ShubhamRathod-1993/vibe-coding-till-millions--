const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const port = process.env.PORT || 24001;

app.use(express.json());

// Simple meme coin website template generator
function generateMemecoinWebsite(coinName, symbol, description, config) {
    const baseDir = `/data/output/${symbol}-website`;
    
    // Create directory structure
    if (!fs.existsSync(baseDir)) {
        fs.mkdirSync(baseDir, { recursive: true });
    }
    
    // Create package.json
    const packageJson = {
        name: `${symbol.toLowerCase()}-website`,
        version: "1.0.0",
        description: `High-converting meme coin website for ${coinName}`,
        main: "index.js",
        scripts: {
            "dev": "next dev",
            "build": "next build",
            "start": "next start",
            "lint": "next lint"
        },
        dependencies: {
            "next": "^14.0.0",
            "react": "^18.0.0",
            "react-dom": "^18.0.0",
            "tailwindcss": "^3.3.0",
            "framer-motion": "^10.16.0",
            "lucide-react": "^0.263.0",
            "@headlessui/react": "^1.7.0",
            "web3": "^4.0.0",
            "ethers": "^6.9.0"
        },
        devDependencies: {
            "autoprefixer": "^10.4.0",
            "postcss": "^8.4.0"
        }
    };
    
    fs.writeFileSync(path.join(baseDir, 'package.json'), JSON.stringify(packageJson, null, 2));
    
    // Create next.config.js
    const nextConfig = `/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [''],
  },
  env: {
    NEXT_PUBLIC_COIN_NAME: '${coinName}',
    NEXT_PUBLIC_COIN_SYMBOL: '${symbol}',
    NEXT_PUBLIC_CONTRACT_ADDRESS: '0x',
    NEXT_PUBLIC_RPC_URL: 'https://eth-mainnet.g.alchemy.com/v2/',
  }
}

module.exports = nextConfig`;
    
    fs.writeFileSync(path.join(baseDir, 'next.config.js'), nextConfig);
    
    // Create tsconfig.json
    const tsconfig = {
        compilerOptions: {
            target: "es2020",
            lib: ["es2020", "dom", "dom.iterable"],
            jsx: "preserve",
            module: "esnext",
            moduleResolution: "bundler",
            allowJs: true,
            strict: true,
            esModuleInterop: true,
            skipLibCheck: true,
            forceConsistentCasingInFileNames: true,
            resolveJsonModule: true,
            isolatedModules: true,
            noEmit: true,
            incremental: true,
            plugins: [
                {
                    name: "next"
                }
            ],
            paths: {
                "@/*": ["./src/*"]
            }
        },
        include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
        exclude: ["node_modules"]
    };
    
    fs.writeFileSync(path.join(baseDir, 'tsconfig.json'), JSON.stringify(tsconfig, null, 2));
    
    // Create tailwind.config.js
    const tailwindConfig = `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3f308a',
        secondary: '#00bcd4',
        accent: '#f38020',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}`;
    
    fs.writeFileSync(path.join(baseDir, 'tailwind.config.js'), tailwindConfig);
    
    // Create postcss.config.js
    const postcssConfig = `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`;
    
    fs.writeFileSync(path.join(baseDir, 'postcss.config.js'), postcssConfig);
    
    // Create src directory structure
    const srcDir = path.join(baseDir, 'src');
    const dirsToCreate = [
        'pages',
        'components',
        'components/layout',
        'components/sections',
        'lib',
        'styles',
        'types'
    ];
    
    dirsToCreate.forEach(dir => {
        const dirPath = path.join(srcDir, dir);
        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
        }
    });
    
    // Create README.md
    const readme = `# ${coinName} (${symbol}) - Meme Coin Website

A high-converting, investor-appealing website for the ${coinName} meme coin.

## Features

- 🎨 Attractive hero section with animations
- 📊 Tokenomics visualization
- 🗺️ Roadmap timeline
- 🎪 NFT showcase gallery
- 👥 Community hub
- 💰 Staking rewards calculator
- 🔗 Wallet connection
- 📱 Mobile responsive design
- ⚡ High performance optimization
- 🔍 SEO friendly

## Technology Stack

- **Frontend**: Next.js, React, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **Web3**: ethers.js, Web3.js
- **Database**: MongoDB

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

## Description

${description}

## Deployment

Build for production:
\`\`\`bash
npm run build
npm run start
\`\`\`

## Configuration

Update environment variables in \`.env.local\`:
- NEXT_PUBLIC_CONTRACT_ADDRESS
- NEXT_PUBLIC_RPC_URL
- NEXT_PUBLIC_COIN_NAME
- NEXT_PUBLIC_COIN_SYMBOL

Generated on ${new Date().toISOString()}`;
    
    fs.writeFileSync(path.join(baseDir, 'README.md'), readme);
    
    // Create globals.css
    const globalsCss = `@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --primary: #3f308a;
  --secondary: #00bcd4;
  --accent: #f38020;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', sans-serif;
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
  color: #f5f5f5;
  overflow-x: hidden;
}

html {
  scroll-behavior: smooth;
}`;
    
    fs.writeFileSync(path.join(srcDir, 'styles', 'globals.css'), globalsCss);
    
    // Create pages/_document.tsx
    const document = `import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="High-converting ${coinName} meme coin website" />
        <meta name="og:title" content="${coinName} (${symbol})" />
        <meta name="og:description" content="Next generation meme coin" />
        <meta name="og:type" content="website" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}`;
    
    fs.writeFileSync(path.join(srcDir, 'pages', '_document.tsx'), document);
    
    // Create pages/_app.tsx
    const app = `import '../styles/globals.css'
import type { AppProps } from 'next/app'

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />
}`;
    
    fs.writeFileSync(path.join(srcDir, 'pages', '_app.tsx'), app);
    
    // Create pages/index.tsx with hero section
    const indexPage = `import Head from 'next/head'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function Home() {
  return (
    <>
      <Head>
        <title>${coinName} (${symbol}) - Meme Coin</title>
        <meta name="description" content="High-converting ${coinName} meme coin website" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-black overflow-hidden">
        
        {/* Animated background elements */}
        <div className="fixed inset-0 z-0">
          <motion.div
            className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20"
            animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
            transition={{ duration: 15, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20"
            animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
            transition={{ duration: 12, repeat: Infinity }}
          />
        </div>

        {/* Hero Section */}
        <section className="relative z-10 min-h-screen flex items-center justify-center px-4 pt-20">
          <div className="text-center max-w-4xl">
            <motion.h1
              className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              ${coinName}
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-gray-300 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              ${description}
            </motion.p>

            <motion.div
              className="flex gap-4 justify-center flex-wrap"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition transform hover:scale-105">
                Buy ${symbol}
              </button>
              <button className="px-8 py-4 border-2 border-purple-400 text-purple-400 font-bold rounded-lg hover:bg-purple-400/10 transition">
                Learn More
              </button>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-8 h-8 text-cyan-400" />
          </motion.div>
        </section>

        {/* Tokenomics Section */}
        <section className="relative z-10 py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl font-black text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Tokenomics
            </h2>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { label: 'Total Supply', value: '1,000,000,000' },
                { label: 'Circulation', value: '750,000,000' },
                { label: 'Staking Rewards', value: '15% APY' },
                { label: 'Burn Rate', value: '0.5% Monthly' }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="bg-gradient-to-br from-purple-900/30 to-black border border-purple-500/30 rounded-2xl p-6 text-center hover:border-purple-400/60 transition"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <p className="text-gray-400 mb-4">{item.label}</p>
                  <p className="text-3xl font-bold text-cyan-400">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="relative z-10 py-20 px-4">
          <motion.div
            className="max-w-4xl mx-auto bg-gradient-to-r from-purple-600 to-cyan-600 rounded-3xl p-12 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
          >
            <h3 className="text-4xl font-black text-white mb-6">Ready to Join the Moon?</h3>
            <p className="text-xl text-white/80 mb-8">Join thousands of investors in the next big meme coin revolution.</p>
            <button className="px-12 py-4 bg-white text-purple-600 font-bold rounded-lg hover:shadow-lg transition transform hover:scale-105">
              Connect Wallet
            </button>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="relative z-10 bg-black/50 border-t border-purple-500/20 py-12 px-4">
          <div className="max-w-6xl mx-auto text-center text-gray-400">
            <p>&copy; 2026 ${coinName}. All rights reserved.</p>
            <p className="mt-4">Disclaimer: This is a meme coin. Please DYOR before investing.</p>
          </div>
        </footer>
      </div>
    </>
  )
}`;
    
    fs.writeFileSync(path.join(srcDir, 'pages', 'index.tsx'), indexPage);
    
    // Create .gitignore
    const gitignore = `# Dependencies
/node_modules
/.pnp
.pnp.js

# Testing
/coverage

# Next.js
/.next/
/out/

# Production
/build

# Misc
.DS_Store
*.pem

# Debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Local env files
.env*.local

# Vercel
.vercel

# IDE
.vscode/
.idea/
*.swp
*.swo`;
    
    fs.writeFileSync(path.join(baseDir, '.gitignore'), gitignore);
    
    return {
        success: true,
        message: `Successfully generated ${coinName} (${symbol}) website`,
        path: baseDir,
        files: fs.readdirSync(baseDir)
    };
}

app.get('/', (req, res) => {
    res.json({
        service: 'Memecoin Website Generator',
        status: 'online',
        endpoints: {
            generate: 'POST /generate'
        }
    });
});

app.post('/generate', (req, res) => {
    const { coinName, symbol, description, config } = req.body;
    
    if (!coinName || !symbol) {
        return res.status(400).json({
            error: 'coinName and symbol are required',
            example: {
                coinName: 'DoggoCoin',
                symbol: 'DOGGO',
                description: 'A fun meme coin for the community',
                config: {}
            }
        });
    }
    
    try {
        const result = generateMemecoinWebsite(coinName, symbol, description, config || {});
        res.json(result);
    } catch (error) {
        console.error('Error generating website:', error);
        res.status(500).json({
            error: 'Failed to generate website',
            details: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});

app.listen(port, () => {
    console.log(`Memecoin Website Generator listening at http://localhost:${port}`);
});
