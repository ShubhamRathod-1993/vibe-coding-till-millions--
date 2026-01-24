# Quick Start Guide - Meme Coin Website Generator

## 🚀 1-Minute Setup

### Verify Service is Running
```bash
curl http://localhost:24000/
```

Expected response:
```json
{
  "message": "Crush service running"
}
```

## 📝 Generate Your First Website

```bash
curl -X POST http://localhost:24000/generate-website \
  -H "Content-Type: application/json" \
  -d '{
    "coinName": "YourCoin",
    "symbol": "YOUR",
    "description": "Amazing meme coin description"
  }'
```

## 📁 Access Generated Files

Files are saved at: `/data/output/YOUR-website/`

### Using Docker
```bash
docker exec mcp-memecoin-web ls -la /data/output/YOUR-website/
```

## 🏃 Run the Website

```bash
# Enter the generated directory
cd /data/output/YOUR-website/

# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
# http://localhost:3000
```

## 📦 Key Files in Generated Website

| File | Purpose |
|------|---------|
| `src/pages/index.tsx` | Landing page with hero, tokenomics, CTA |
| `tailwind.config.js` | Color scheme and styling |
| `package.json` | Dependencies (Next.js, React, Framer Motion) |
| `tsconfig.json` | TypeScript configuration |
| `README.md` | Project documentation |

## 🎨 Customization Examples

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#your-color',
  secondary: '#your-color',
  accent: '#your-color',
}
```

### Update Tokenomics
Edit `src/pages/index.tsx` tokenomics section:
```javascript
{ label: 'Total Supply', value: '2,000,000,000' },
{ label: 'Circulation', value: '1,000,000,000' },
{ label: 'Staking Rewards', value: '25% APY' },
{ label: 'Burn Rate', value: '1% Monthly' }
```

### Add Your Logo
Place image in `public/` folder, then import:
```jsx
<Image src="/your-logo.png" alt="Logo" />
```

## 🔧 Deployment Ready

The generated website is ready for:
- ✅ Vercel deployment (zero config)
- ✅ Netlify deployment
- ✅ Docker containerization
- ✅ Self-hosted servers
- ✅ CDN distribution

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

## 📞 Troubleshooting

### Port Already in Use
```bash
npm run dev -- -p 3001
```

### Clear npm Cache
```bash
npm cache clean --force
npm install
```

### Check Docker Service Status
```bash
docker ps | grep mcp-memecoin-web
docker logs mcp-memecoin-web
```

## 🎯 Next Steps

1. Generate multiple websites for different coins
2. Customize with your branding
3. Add your contract addresses
4. Deploy to hosting platform
5. Integrate with marketing channels

## 📚 Full Documentation

See [STANDALONE_WEBSITE_GENERATOR.md](./STANDALONE_WEBSITE_GENERATOR.md) for complete API docs and integration guides.

---

**That's it!** You now have a professional meme coin website ready to go! 🎉
