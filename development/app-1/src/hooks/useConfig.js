/**
 * useConfig Hook
 * React hook for accessing application configuration
 */
import { useState, useEffect } from 'react';
import { getConfig } from '../config/appConfig';
export function useConfig() {
    const [config, setConfig] = useState(getConfig());
    useEffect(() => {
        // Update config if it changes (for dynamic configuration)
        const handleConfigUpdate = () => {
            setConfig(getConfig());
        };
        // Listen for configuration changes (if implemented)
        // This would be used for dynamic configuration updates
        return () => {
            // Cleanup
        };
    }, []);
    return config;
}
/**
 * useCoinConfig Hook
 * Specialized hook for coin/token configuration
 */
export function useCoinConfig() {
    const config = useConfig();
    return {
        coinName: config.coinName,
        coinSymbol: config.coinSymbol,
        coinFullName: config.coinFullName,
        coinDescription: config.coinDescription,
        // Add any coin-specific derived values
        coinDisplayName: `${config.coinName} (${config.coinSymbol})`,
        coinTagline: `The future of ${config.coinName} memecoins`
    };
}
/**
 * useFeatureFlags Hook
 * Specialized hook for feature flags
 */
export function useFeatureFlags() {
    const config = useConfig();
    return {
        walletConnectEnabled: config.enableWalletConnect,
        testnetEnabled: config.enableTestnet,
        analyticsEnabled: config.enableAnalytics,
        maintenanceMode: config.maintenanceMode,
        mockDataEnabled: config.mockData,
        debugMode: config.debugMode
    };
}
/**
 * useBranding Hook
 * Specialized hook for branding configuration
 */
export function useBranding() {
    const config = useConfig();
    return {
        brandColor: config.brandColor,
        secondaryColor: config.secondaryColor,
        accentColor: config.accentColor,
        // Derived branding values
        brandColors: [
            config.brandColor,
            config.secondaryColor,
            config.accentColor
        ]
    };
}
