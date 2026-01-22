/**
 * useImageConfig Hook
 * React hook for accessing image configuration
 */
import { useConfig } from './useConfig';
/**
 * Get image configuration
 * @returns Image configuration object with all image paths
 */
export function useImageConfig() {
    const config = useConfig();
    return {
        // Base image path
        imageBasePath: config.imageBasePath,
        // Hero images
        heroImages: {
            home: config.heroImages.home,
            token: config.heroImages.token,
            gallery: config.heroImages.gallery,
            contests: config.heroImages.contests,
            nfts: config.heroImages.nfts
        },
        // Meme images
        memeImages: {
            aiDoge: config.memeImages.aiDoge,
            futureMeme: config.memeImages.futureMeme,
            robotCat: config.memeImages.robotCat,
            cyberShiba: config.memeImages.cyberShiba,
            neonPepe: config.memeImages.neonPepe,
            quantumDog: config.memeImages.quantumDog,
            aiOverlord: config.memeImages.aiOverlord,
            memeMachine: config.memeImages.memeMachine
        },
        // NFT images
        nftImages: {
            aiPioneers: config.nftImages.aiPioneers,
            neonLegends: config.nftImages.neonLegends,
            cyberDogs: config.nftImages.cyberDogs,
            quantumCats: config.nftImages.quantumCats,
            digitalDreamers: config.nftImages.digitalDreamers,
            futureCreators: config.nftImages.futureCreators,
            memeMasters: config.nftImages.memeMasters,
            aiVisionaries: config.nftImages.aiVisionaries
        },
        // Get image URL helper
        getImageUrl: (path) => {
            return path.startsWith('http') ? path : `${config.imageBasePath}${path}`;
        }
    };
}
/**
 * Get page content configuration
 * @returns Page-specific content configuration
 */
export function usePageConfig() {
    const config = useConfig();
    return {
        home: config.pageContent.home,
        token: config.pageContent.token,
        gallery: config.pageContent.gallery,
        contests: config.pageContent.contests,
        nfts: config.pageContent.nfts
    };
}
/**
 * Get meme image by title
 * @param title Meme title
 * @returns Image path for the meme
 */
export function getMemeImageByTitle(title) {
    const config = useConfig();
    const memeImageMap = {
        'AI Doge': config.memeImages.aiDoge,
        'Future Meme': config.memeImages.futureMeme,
        'Robot Cat': config.memeImages.robotCat,
        'Cyber Shiba': config.memeImages.cyberShiba,
        'Neon Pepe': config.memeImages.neonPepe,
        'Quantum Dog': config.memeImages.quantumDog,
        'AI Overlord': config.memeImages.aiOverlord,
        'Meme Machine': config.memeImages.memeMachine
    };
    return memeImageMap[title] || config.memeImages.aiDoge;
}
/**
 * Get NFT image by collection name
 * @param collection NFT collection name
 * @returns Image path for the NFT collection
 */
export function getNFTImageByCollection(collection) {
    const config = useConfig();
    const nftImageMap = {
        'AI Pioneers': config.nftImages.aiPioneers,
        'Neon Legends': config.nftImages.neonLegends,
        'Cyber Dogs': config.nftImages.cyberDogs,
        'Quantum Cats': config.nftImages.quantumCats,
        'Digital Dreamers': config.nftImages.digitalDreamers,
        'Future Creators': config.nftImages.futureCreators,
        'Meme Masters': config.nftImages.memeMasters,
        'AI Visionaries': config.nftImages.aiVisionaries
    };
    return nftImageMap[collection] || config.nftImages.aiPioneers;
}
