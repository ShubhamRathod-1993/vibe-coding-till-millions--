# 🖼️ AIROFL Images

This directory contains all local image assets for the AIROFL application.

## Image Organization

### Current Structure
```
public/images/
├── README.md          # This file
├── placeholder.js     # Placeholder generator info
```

### Recommended Structure
```
public/images/
├── README.md
├── hero/              # Hero section images
│   ├── hero-ai-crypto.jpg
│   └── hero-background.jpg
├── tokens/            # Token-related images
│   ├── token-icon.png
│   └── token-chart.jpg
├── memes/             # Meme gallery images
│   ├── meme-1.jpg
│   ├── meme-2.jpg
│   └── ...
├── nfts/              # NFT images
│   ├── nft-1.png
│   ├── nft-2.png
│   └── ...
├── contests/          # Contest images
│   ├── contest-1.jpg
│   └── contest-2.jpg
└── ui/                # UI elements
    ├── logo.png
    └── icons/
```

## Image Guidelines

### File Formats
- **Photos/Backgrounds**: JPG (80-90% quality)
- **Graphics/Icons**: PNG (with transparency if needed)
- **Modern Web**: WebP (best compression)
- **Vector**: SVG (for logos and icons)

### Dimensions
- **Hero Images**: 1200x600px (16:9 aspect ratio)
- **Content Images**: 800x600px (4:3 aspect ratio)
- **Thumbnails**: 400x400px (1:1 aspect ratio)
- **Icons**: 64x64px or 128x128px

### Optimization
- **Max Size**: 200KB for hero, 150KB for content, 50KB for thumbnails
- **Tools**: Use TinyPNG, ImageOptim, or Squoosh
- **CDN**: Consider using Cloudinary or Imgix for dynamic optimization

## Adding New Images

### Steps
1. **Prepare Image**: Optimize and resize to correct dimensions
2. **Name Convention**: Use descriptive names with theme (e.g., `meme-ai-dog.jpg`)
3. **Place in Folder**: Organize by category (memes/, nfts/, etc.)
4. **Update Reference**: Change image path in component
5. **Test**: Verify image displays correctly

### Example
```javascript
// Before (remote URL)
<img src="https://source.unsplash.com/random/800x400/?meme,ai" />

// After (local image)
<img src="/images/memes/meme-ai-sample.jpg" />
```

## Current Implementation

### Remote Images (Unsplash)
The application currently uses Unsplash for dynamic sample images:
- **Pros**: Always fresh, no storage needed, high quality
- **Cons**: Requires internet, potential rate limits, less control

### Local Images (Recommended)
For production, use local images:
- **Pros**: Faster loading, offline support, full control
- **Cons**: Storage space, manual updates

## Migration Plan

### Phase 1: Critical Images (Current)
- Add logo and key branding images
- Replace hero images with local versions
- Add fallback images for offline use

### Phase 2: Content Images
- Download sample memes and NFTs
- Organize by category
- Update mock data generators

### Phase 3: Dynamic Content
- Implement image upload for user content
- Add CDN integration
- Set up image optimization pipeline

## Image Sources

### Free Stock Photos
- [Unsplash](https://unsplash.com/) - Free high-quality photos
- [Pexels](https://www.pexels.com/) - Free stock photos
- [Pixabay](https://pixabay.com/) - Free images and videos

### AI-Generated
- [DALL·E](https://openai.com/dall-e-2/) - AI image generation
- [Midjourney](https://www.midjourney.com/) - AI art
- [Stable Diffusion](https://stability.ai/) - Open-source AI

### Tools
- [Canva](https://www.canva.com/) - Graphic design
- [Figma](https://www.figma.com/) - UI design
- [Photoshop](https://www.adobe.com/products/photoshop.html) - Advanced editing

## Best Practices

1. **Descriptive Names**: `meme-ai-dog-funny.jpg` > `image1.jpg`
2. **Consistent Sizing**: All hero images same dimensions
3. **Accessibility**: Add proper `alt` text to all images
4. **Fallbacks**: Provide fallback images for offline use
5. **Lazy Loading**: Use for images below the fold
6. **CDN**: Use for better performance globally
7. **Backup**: Keep original high-res versions

## Performance Tips

```html
<!-- Basic image -->
<img src="/images/meme-sample.jpg" alt="AI Meme" />

<!-- With lazy loading -->
<img src="/images/meme-sample.jpg" alt="AI Meme" loading="lazy" />

<!-- With responsive sizes -->
<img 
  src="/images/meme-sample.jpg" 
  alt="AI Meme"
  srcset="
    /images/meme-sample-400.jpg 400w,
    /images/meme-sample-800.jpg 800w,
    /images/meme-sample-1200.jpg 1200w
  "
  sizes="(max-width: 600px) 400px, (max-width: 1200px) 800px, 1200px"
/>

<!-- With modern format fallback -->
<picture>
  <source type="image/webp" srcset="/images/meme-sample.webp" />
  <source type="image/jpeg" srcset="/images/meme-sample.jpg" />
  <img src="/images/meme-sample.jpg" alt="AI Meme" />
</picture>
```

## License Considerations

- **Unsplash**: Free to use (check individual photo licenses)
- **Pexels**: Free for commercial use
- **Pixabay**: Free for commercial use
- **AI-Generated**: Check terms of service
- **Your Own**: Full rights

Always keep a record of image sources and licenses!