import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
export function cn(...inputs) {
    return twMerge(clsx(inputs));
}
export function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 6,
    }).format(value);
}
export function formatNumber(value) {
    return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    }).format(value);
}
export function truncateAddress(address, length = 4) {
    if (!address)
        return '';
    return `${address.substring(0, length + 2)}...${address.substring(address.length - length)}`;
}
export function generateMockTokenStats() {
    return {
        price: Math.random() * 0.1,
        marketCap: Math.random() * 10000000,
        circulatingSupply: Math.random() * 1000000000,
        totalSupply: 1000000000,
        holders: Math.floor(Math.random() * 10000),
        volume24h: Math.random() * 1000000,
    };
}
export function generateMockMeme() {
    const titles = [
        'AI Doge',
        'Future Meme',
        'Robot Cat',
        'Cyber Shiba',
        'Neon Pepe',
        'Quantum Dog',
        'AI Overlord',
        'Meme Machine',
    ];
    const descriptions = [
        'AI-generated meme fusion',
        'The future of memes',
        'Robot revolution',
        'Cyberpunk vibes',
        'Neon dreams',
        'Quantum computing meets memes',
        'AI takes over',
        'Meme generation 2.0',
    ];
    const selectedTitle = titles[Math.floor(Math.random() * titles.length)];
    const selectedDescription = descriptions[Math.floor(Math.random() * descriptions.length)];
    return {
        id: Math.random().toString(36).substring(2, 9),
        title: selectedTitle,
        description: selectedDescription,
        imageUrl: '', // Will be set by getMemeImageByTitle function
        rarity: ['Common', 'Rare', 'Epic', 'Legendary'][Math.floor(Math.random() * 4)],
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
    };
}
export function generateMockContest() {
    const themes = [
        'AI Revolution',
        'Future Tech',
        'Cyberpunk City',
        'Neon Dreams',
        'Quantum World',
        'Robot Uprising',
        'Digital Art',
        'Meme Fusion',
    ];
    const statuses = ['Active', 'Upcoming', 'Completed'];
    return {
        id: Math.random().toString(36).substring(2, 9),
        title: `${themes[Math.floor(Math.random() * themes.length)]} Contest`,
        description: `Create the best meme about ${themes[Math.floor(Math.random() * themes.length)]}`,
        prizePool: Math.random() * 10000,
        startDate: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000 + Math.random() * 30 * 24 * 60 * 60 * 1000),
        status: statuses[Math.floor(Math.random() * statuses.length)],
        participants: Math.floor(Math.random() * 1000),
    };
}
export function generateMockNFT() {
    const collections = [
        'AI Pioneers',
        'Neon Legends',
        'Cyber Dogs',
        'Quantum Cats',
        'Digital Dreamers',
        'Future Creators',
        'Meme Masters',
        'AI Visionaries',
    ];
    const selectedCollection = collections[Math.floor(Math.random() * collections.length)];
    const nftNumber = Math.floor(Math.random() * 1000);
    return {
        id: Math.random().toString(36).substring(2, 9),
        name: `${selectedCollection} #${nftNumber}`,
        description: `Unique AI-generated meme NFT from the ${selectedCollection} collection`,
        imageUrl: '', // Will be set by getNFTImageByCollection function
        rarity: ['Common', 'Rare', 'Epic', 'Legendary'][Math.floor(Math.random() * 4)],
        collection: selectedCollection,
        mintedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
    };
}
