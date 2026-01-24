const fs = require('fs');
const path = require('path');

function generateMemecoinWebsite(coinName, symbol, description) {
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
    
    // Create src directory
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
    
    // Create configuration files
    const configs = {
        'next.config.js': `const nextConfig = {
  reactStrictMode: true,
  images: { domains: [] },
  env: {
    NEXT_PUBLIC_COIN_NAME: '${coinName}',
    NEXT_PUBLIC_COIN_SYMBOL: '${symbol}',
  }
}
module.exports = nextConfig`,
        
        'tsconfig.json': JSON.stringify({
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
                paths: { "@/*": ["./src/*"] }
            },
            include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
            exclude: ["node_modules"]
        }, null, 2),
        
        'tailwind.config.js': `module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3f308a',
        secondary: '#00bcd4',
        accent: '#f38020',
      },
    },
  },
  plugins: [],
}`,
        
        'postcss.config.js': `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`,
        
        '.gitignore': `/node_modules
/.next/
/out/
.env*.local
npm-debug.log*`,
        
        'README.md': `# ${coinName} (${symbol}) - Meme Coin Website

## Features
- 🎨 Attractive hero section
- 📊 Tokenomics visualization  
- 🗺️ Roadmap timeline
- 🎪 NFT showcase
- 👥 Community hub
- 💰 Staking calculator
- 🔗 Wallet connection
- 📱 Mobile responsive

## Tech Stack
- Next.js + React
- Tailwind CSS + Framer Motion
- ethers.js + Web3.js
- MongoDB

## Getting Started
\`\`\`bash
npm install
npm run dev
\`\`\`

## Description
${description}

Generated: ${new Date().toISOString()}`
    };
    
    Object.entries(configs).forEach(([filename, content]) => {
        fs.writeFileSync(path.join(baseDir, filename), content);
    });
    
    // Create CSS
    fs.writeFileSync(path.join(srcDir, 'styles', 'globals.css'), `@tailwind base;
@tailwind components;
@tailwind utilities;

* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Inter', sans-serif; background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%); color: #f5f5f5; overflow-x: hidden; }
html { scroll-behavior: smooth; }`);
    
    // Create pages
    fs.writeFileSync(path.join(srcDir, 'pages', '_document.tsx'), `import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="description" content="${coinName} meme coin website" />
      </Head>
      <body><Main /><NextScript /></body>
    </Html>
  )
}`);
    
    fs.writeFileSync(path.join(srcDir, 'pages', '_app.tsx'), `import '../styles/globals.css'
import type { AppProps } from 'next/app'

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />
}`);
    
    fs.writeFileSync(path.join(srcDir, 'pages', 'index.tsx'), `import Head from 'next/head'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function Home() {
  return (
    <>
      <Head>
        <title>${coinName} (${symbol})</title>
      </Head>
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-black overflow-hidden">
        <div className="fixed inset-0 z-0">
          <motion.div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20" animate={{ x: [0, 100, 0], y: [0, 50, 0] }} transition={{ duration: 15, repeat: Infinity }} />
          <motion.div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20" animate={{ x: [0, -100, 0], y: [0, -50, 0] }} transition={{ duration: 12, repeat: Infinity }} />
        </div>
        
        <section className="relative z-10 min-h-screen flex items-center justify-center px-4 pt-20">
          <div className="text-center max-w-4xl">
            <motion.h1 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              ${coinName}
            </motion.h1>
            <motion.p className="text-xl md:text-2xl text-gray-300 mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
              ${description || 'The next generation meme coin'}
            </motion.p>
            <motion.div className="flex gap-4 justify-center flex-wrap" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}>
              <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition transform hover:scale-105">
                Buy ${symbol}
              </button>
              <button className="px-8 py-4 border-2 border-purple-400 text-purple-400 font-bold rounded-lg hover:bg-purple-400/10 transition">
                Learn More
              </button>
            </motion.div>
          </div>
          <motion.div className="absolute bottom-10 left-1/2 transform -translate-x-1/2" animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <ChevronDown className="w-8 h-8 text-cyan-400" />
          </motion.div>
        </section>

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
                <motion.div key={i} className="bg-gradient-to-br from-purple-900/30 to-black border border-purple-500/30 rounded-2xl p-6 text-center hover:border-purple-400/60 transition" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                  <p className="text-gray-400 mb-4">{item.label}</p>
                  <p className="text-3xl font-bold text-cyan-400">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative z-10 py-20 px-4">
          <motion.div className="max-w-4xl mx-auto bg-gradient-to-r from-purple-600 to-cyan-600 rounded-3xl p-12 text-center" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}>
            <h3 className="text-4xl font-black text-white mb-6">Ready to Join the Moon?</h3>
            <button className="px-12 py-4 bg-white text-purple-600 font-bold rounded-lg hover:shadow-lg transition transform hover:scale-105">
              Connect Wallet
            </button>
          </motion.div>
        </section>

        <footer className="relative z-10 bg-black/50 border-t border-purple-500/20 py-12 px-4 text-center text-gray-400">
          <p>&copy; 2026 ${coinName}. All rights reserved.</p>
        </footer>
      </div>
    </>
  )
}`);
    
    return {
        success: true,
        message: `Successfully generated ${coinName} (${symbol}) website`,
        path: baseDir,
        coinName,
        symbol,
        timestamp: new Date().toISOString()
    };
}

module.exports = generateMemecoinWebsite;
