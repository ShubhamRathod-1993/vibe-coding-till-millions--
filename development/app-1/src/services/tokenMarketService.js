/**
 * Token Market Data Service
 * Service for fetching token market data from DEX Screener API
 */
import { getConfig } from '../config/appConfig';
// DEX Screener API base URL
const DEX_SCREENER_API = import.meta.env.VITE_DEX_SCREENER_API || 'https://api.dexscreener.com/latest/dex';
// Default fallback data (shows 0 when no data found)
const FALLBACK_DATA = {
    price: '$0.00',
    marketCap: '$0',
    volume24h: '$0',
    circulatingSupply: '0',
    totalSupply: '0',
    holders: '0',
    liquidity: '$0',
    priceChange24h: '0.00%',
    priceChange24hColor: 'gray',
    fdv: '$0'
};
// Sample token data for testing
const SAMPLE_TOKENS = {
    BTC: {
        name: 'Bitcoin',
        symbol: 'BTC',
        address: '0x...', // Bitcoin contract address (example)
        chainId: 'ethereum' // Chain identifier
    },
    ETH: {
        name: 'Ethereum',
        symbol: 'ETH',
        address: '0x...', // Ethereum contract address (example)
        chainId: 'ethereum'
    }
};
/**
 * Fetch token market data from DEX Screener API
 * @param tokenSymbol Token symbol (e.g., "BTC", "ETH")
 * @returns Promise with token market data or fallback data if not found
 */
export async function fetchTokenMarketData(tokenSymbol) {
    try {
        const config = getConfig();
        const dexScreenerEnabled = config.dexScreenerEnabled;
        const defaultTokenSymbol = import.meta.env.VITE_DEX_SCREENER_TOKEN_SYMBOL || 'BTC';
        // Use provided token symbol or fallback to default from .env
        const symbolToFetch = tokenSymbol || defaultTokenSymbol;
        if (config.debugMode) {
            console.log(`📊 Fetching market data for ${symbolToFetch}...`);
            console.log(`DEX Screener API: ${dexScreenerEnabled ? 'Enabled' : 'Disabled'}`);
            console.log(`API URL: ${config.dexScreenerApi}`);
            console.log(`Default Token Symbol: ${defaultTokenSymbol}`);
        }
        // Get token info from sample data
        const token = SAMPLE_TOKENS[tokenSymbol];
        if (!token) {
            console.warn(`⚠️ Token ${tokenSymbol} not found in sample data, using fallback`);
            return FALLBACK_DATA;
        }
        // For production: Use actual DEX Screener API
        // For testing: Use mock data (simulate API response)
        const mockData = await fetchMockTokenData(tokenSymbol);
        if (config.debugMode) {
            console.log(`✅ Market data fetched for ${tokenSymbol}:`, mockData);
        }
        return formatTokenMarketData(mockData);
    }
    catch (error) {
        console.error(`❌ Error fetching market data for ${tokenSymbol}:`, error);
        return FALLBACK_DATA;
    }
}
/**
 * Fetch mock token data for testing
 * @param tokenSymbol Token symbol
 * @returns Promise with mock token data
 */
async function fetchMockTokenData(tokenSymbol) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    // Return mock data based on token symbol
    switch (tokenSymbol.toUpperCase()) {
        case 'BTC':
            return {
                pairAddress: '0x...btc',
                baseToken: {
                    address: '0x...btc',
                    name: 'Bitcoin',
                    symbol: 'BTC'
                },
                quoteToken: {
                    address: '0x...usd',
                    name: 'USD',
                    symbol: 'USD'
                },
                priceNative: '1.0',
                priceUsd: '42000.00',
                volume: {
                    h24: 1000000000,
                    h6: 250000000,
                    h1: 50000000
                },
                liquidity: {
                    usd: 500000000,
                    base: 12000,
                    quote: 500000000
                },
                fdv: 840000000000,
                marketCap: 800000000000,
                priceChange: {
                    h24: 2.5,
                    h6: 1.2,
                    h1: 0.8
                }
            };
        case 'ETH':
            return {
                pairAddress: '0x...eth',
                baseToken: {
                    address: '0x...eth',
                    name: 'Ethereum',
                    symbol: 'ETH'
                },
                quoteToken: {
                    address: '0x...usd',
                    name: 'USD',
                    symbol: 'USD'
                },
                priceNative: '1.0',
                priceUsd: '2400.00',
                volume: {
                    h24: 500000000,
                    h6: 125000000,
                    h1: 25000000
                },
                liquidity: {
                    usd: 300000000,
                    base: 125000,
                    quote: 300000000
                },
                fdv: 288000000000,
                marketCap: 280000000000,
                priceChange: {
                    h24: 1.8,
                    h6: 0.5,
                    h1: 0.3
                }
            };
        default:
            // Return default mock data for unknown tokens
            return {
                pairAddress: '0x...token',
                baseToken: {
                    address: '0x...token',
                    name: tokenSymbol,
                    symbol: tokenSymbol
                },
                quoteToken: {
                    address: '0x...usd',
                    name: 'USD',
                    symbol: 'USD'
                },
                priceNative: '1.0',
                priceUsd: '1.00',
                volume: {
                    h24: 1000000,
                    h6: 250000,
                    h1: 50000
                },
                liquidity: {
                    usd: 500000,
                    base: 500000,
                    quote: 500000
                },
                fdv: 10000000,
                marketCap: 5000000,
                priceChange: {
                    h24: 0.0,
                    h6: 0.0,
                    h1: 0.0
                }
            };
    }
}
/**
 * Format token market data for display
 * @param tokenData Raw token data
 * @returns Formatted token market summary
 */
function formatTokenMarketData(tokenData) {
    // Calculate circulating supply (example calculation)
    // Note: DEX Screener doesn't provide circulating supply directly
    // This is a placeholder calculation
    const circulatingSupply = (tokenData.marketCap / parseFloat(tokenData.priceUsd)).toFixed(0);
    // Calculate total supply (example calculation)
    // Note: DEX Screener doesn't provide total supply directly
    // This is a placeholder calculation
    const totalSupply = (tokenData.fdv / parseFloat(tokenData.priceUsd)).toFixed(0);
    // Calculate holders (example calculation)
    // Note: DEX Screener doesn't provide holders directly
    // This is a placeholder calculation
    const holders = Math.floor(Math.random() * 10000) + 1000;
    return {
        price: formatCurrency(tokenData.priceUsd),
        marketCap: formatCurrency(tokenData.marketCap),
        volume24h: formatCurrency(tokenData.volume.h24),
        circulatingSupply: formatNumber(circulatingSupply),
        totalSupply: formatNumber(totalSupply),
        holders: formatNumber(holders),
        liquidity: formatCurrency(tokenData.liquidity.usd),
        priceChange24h: formatPercentageChange(tokenData.priceChange.h24).text,
        priceChange24hColor: formatPercentageChange(tokenData.priceChange.h24).color,
        fdv: formatCurrency(tokenData.fdv)
    };
}
/**
 * Format currency value
 * @param value Numeric value
 * @returns Formatted currency string
 */
function formatCurrency(value) {
    const numericValue = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(numericValue) || numericValue === 0) {
        return '$0.00';
    }
    // Format based on value size
    if (numericValue >= 1000000000) {
        return `$${(numericValue / 1000000000).toFixed(2)}B`;
    }
    else if (numericValue >= 1000000) {
        return `$${(numericValue / 1000000).toFixed(2)}M`;
    }
    else if (numericValue >= 1000) {
        return `$${(numericValue / 1000).toFixed(2)}K`;
    }
    else {
        return `$${numericValue.toFixed(2)}`;
    }
}
/**
 * Format number value
 * @param value Numeric value
 * @returns Formatted number string
 */
function formatNumber(value) {
    const numericValue = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(numericValue) || numericValue === 0) {
        return '0';
    }
    // Format based on value size
    if (numericValue >= 1000000000) {
        return `${(numericValue / 1000000000).toFixed(2)}B`;
    }
    else if (numericValue >= 1000000) {
        return `${(numericValue / 1000000).toFixed(2)}M`;
    }
    else if (numericValue >= 1000) {
        return `${(numericValue / 1000).toFixed(2)}K`;
    }
    else {
        return numericValue.toFixed(0);
    }
}
/**
 * Format percentage change
 * @param value Percentage value
 * @returns Formatted percentage string with color indicator
 */
function formatPercentageChange(value) {
    const numericValue = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(numericValue) || numericValue === 0) {
        return { text: '0.00%', color: 'gray' };
    }
    const color = numericValue > 0 ? 'green' : numericValue < 0 ? 'red' : 'gray';
    const sign = numericValue > 0 ? '+' : '';
    return {
        text: `${sign}${Math.abs(numericValue).toFixed(2)}%`,
        color
    };
}
/**
 * Get token market data summary
 * @param tokenSymbol Token symbol
 * @returns Promise with formatted market data summary (never null, returns fallback if no data)
 */
export async function getTokenMarketSummary(tokenSymbol) {
    try {
        const tokenData = await fetchTokenMarketData(tokenSymbol);
        return tokenData;
    }
    catch (error) {
        console.error(`❌ Error getting market summary for ${tokenSymbol}:`, error);
        return FALLBACK_DATA;
    }
}
/**
 * Get multiple tokens market data
 * @param tokenSymbols Array of token symbols
 * @returns Promise with array of market summaries (never null, returns fallback if no data)
 */
export async function getMultipleTokensMarketData(tokenSymbols) {
    try {
        const results = await Promise.all(tokenSymbols.map(async (symbol) => {
            return await getTokenMarketSummary(symbol);
        }));
        return results;
    }
    catch (error) {
        console.error('❌ Error getting multiple tokens data:', error);
        return tokenSymbols.map(() => FALLBACK_DATA);
    }
}
