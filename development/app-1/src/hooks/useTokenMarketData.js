/**
 * useTokenMarketData Hook
 * React hook for fetching and managing token market data
 */
import { useState, useEffect } from 'react';
import { getTokenMarketSummary } from '../services/tokenMarketService';
import { getConfig } from '../config/appConfig';
/**
 * Custom hook for fetching token market data
 * @param tokenSymbol Token symbol to fetch data for
 * @param refreshInterval Optional refresh interval in milliseconds
 * @returns Token market data state and functions
 */
export function useTokenMarketData(tokenSymbol, refreshInterval) {
    const [marketData, setMarketData] = useState({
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
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const config = getConfig();
    /**
     * Fetch market data
     */
    const fetchMarketData = async () => {
        try {
            if (config.debugMode) {
                console.log(`📊 Fetching market data for ${tokenSymbol}...`);
            }
            setLoading(true);
            setError(null);
            const summary = await getTokenMarketSummary(tokenSymbol);
            setMarketData(summary);
            setLoading(false);
        }
        catch (error) {
            console.error(`❌ Error fetching market data for ${tokenSymbol}:`, error);
            setError(error instanceof Error ? error : new Error('Unknown error'));
            setLoading(false);
        }
    };
    /**
     * Refresh market data
     */
    const refreshMarketData = () => {
        fetchMarketData();
    };
    // Fetch data on mount
    useEffect(() => {
        fetchMarketData();
    }, [tokenSymbol]);
    // Set up refresh interval if specified
    useEffect(() => {
        if (refreshInterval && refreshInterval > 0) {
            const intervalId = setInterval(fetchMarketData, refreshInterval);
            return () => {
                clearInterval(intervalId);
            };
        }
    }, [tokenSymbol, refreshInterval]);
    return {
        ...marketData,
        loading,
        error,
        refreshMarketData
    };
}
/**
 * Custom hook for fetching BTC market data (specific implementation)
 * @returns BTC market data state
 */
export function useBtcMarketData() {
    return useTokenMarketData('BTC', 60000); // Refresh every 60 seconds
}
/**
 * Custom hook for fetching ETH market data
 * @returns ETH market data state
 */
export function useEthMarketData() {
    return useTokenMarketData('ETH', 60000); // Refresh every 60 seconds
}
/**
 * Custom hook for fetching multiple tokens market data
 * @param tokenSymbols Array of token symbols
 * @returns Multiple tokens market data state
 */
export function useMultipleTokenMarketData(tokenSymbols) {
    const [tokensData, setTokensData] = useState(tokenSymbols.map(symbol => ({
        symbol,
        price: '$0.00',
        marketCap: '$0',
        volume24h: '$0',
        circulatingSupply: '0',
        totalSupply: '0',
        holders: '0',
        liquidity: '$0',
        priceChange24h: '0.00%',
        priceChange24hColor: 'gray',
        fdv: '$0',
        loading: true,
        error: null
    })));
    const config = getConfig();
    const fetchMultipleMarketData = async () => {
        try {
            if (config.debugMode) {
                console.log(`📊 Fetching market data for ${tokenSymbols.length} tokens...`);
            }
            const results = await Promise.all(tokenSymbols.map(async (symbol) => {
                try {
                    const data = await getTokenMarketSummary(symbol);
                    return { symbol, ...data, loading: false, error: null };
                }
                catch (error) {
                    console.error(`❌ Error fetching data for ${symbol}:`, error);
                    return {
                        symbol,
                        price: '$0.00',
                        marketCap: '$0',
                        volume24h: '$0',
                        circulatingSupply: '0',
                        totalSupply: '0',
                        holders: '0',
                        liquidity: '$0',
                        priceChange24h: '0.00%',
                        priceChange24hColor: 'gray',
                        fdv: '$0',
                        loading: false,
                        error: error instanceof Error ? error : new Error('Unknown error')
                    };
                }
            }));
            setTokensData(results);
        }
        catch (error) {
            console.error('❌ Error fetching multiple tokens data:', error);
            const errorObj = error instanceof Error ? error : new Error('Unknown error');
            setTokensData(tokenSymbols.map(symbol => ({
                symbol,
                price: '$0.00',
                marketCap: '$0',
                volume24h: '$0',
                circulatingSupply: '0',
                totalSupply: '0',
                holders: '0',
                liquidity: '$0',
                priceChange24h: '0.00%',
                priceChange24hColor: 'gray',
                fdv: '$0',
                loading: false,
                error: errorObj
            })));
        }
    };
    // Fetch data on mount
    useEffect(() => {
        fetchMultipleMarketData();
    }, [tokenSymbols.join(',')]);
    return {
        tokensData,
        refresh: fetchMultipleMarketData
    };
}
