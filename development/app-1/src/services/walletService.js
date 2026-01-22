import { ethers } from 'ethers';
// Simple wallet detection and connection using injected providers
export const detectAvailableWallets = () => {
    const wallets = [];
    if (typeof window !== 'undefined' && window.ethereum) {
        // Check if MetaMask is available
        if (window.ethereum.isMetaMask) {
            wallets.push('MetaMask');
        }
        // Check for other injected wallets
        if (window.ethereum.isCoinbaseWallet) {
            wallets.push('Coinbase Wallet');
        }
        if (window.ethereum.isTrust) {
            wallets.push('Trust Wallet');
        }
        if (window.ethereum.isBitget) {
            wallets.push('Bitget');
        }
        // Generic injected wallet
        if (wallets.length === 0) {
            wallets.push('Injected Wallet');
        }
    }
    return wallets;
};
export const connectWallet = async () => {
    try {
        console.log('🔗 connectWallet called');
        if (typeof window === 'undefined' || !window.ethereum) {
            console.error('❌ No Ethereum provider detected');
            throw new Error('No Ethereum provider detected. Please install MetaMask or another wallet.');
        }
        console.log('✅ Ethereum provider detected:', window.ethereum);
        // Request account access
        console.log('📋 Requesting account access...');
        const accounts = await window.ethereum.request({
            method: 'eth_requestAccounts'
        });
        console.log('👤 Accounts received:', accounts);
        if (!accounts || accounts.length === 0) {
            throw new Error('No accounts available');
        }
        // Create ethers provider
        const ethersProvider = new ethers.BrowserProvider(window.ethereum);
        // Get signer and address
        const signer = await ethersProvider.getSigner();
        const address = await signer.getAddress();
        // Get network information
        const network = await ethersProvider.getNetwork();
        // Get wallet type
        let walletType = 'Unknown Wallet';
        if (window.ethereum.isMetaMask) {
            walletType = 'MetaMask';
        }
        else if (window.ethereum.isBitget) {
            walletType = 'Bitget';
        }
        else if (window.ethereum.isCoinbaseWallet) {
            walletType = 'Coinbase Wallet';
        }
        else if (window.ethereum.isTrust) {
            walletType = 'Trust Wallet';
        }
        return {
            provider: window.ethereum,
            ethersProvider,
            signer,
            address,
            network,
            walletType
        };
    }
    catch (error) {
        console.error('Error connecting wallet:', error);
        throw error;
    }
};
export const disconnectWallet = async () => {
    try {
        // For injected wallets, we can't truly disconnect, but we can clear our state
        // Some wallets support disconnect method
        if (window.ethereum && window.ethereum.disconnect) {
            await window.ethereum.disconnect();
        }
        // Return success
        return true;
    }
    catch (error) {
        console.error('Error disconnecting wallet:', error);
        // Even if disconnect fails, we can still clear our state
        return true;
    }
};
export const getConnectedWallet = async () => {
    try {
        if (typeof window === 'undefined' || !window.ethereum) {
            return null;
        }
        // Check if we have access to accounts
        const accounts = await window.ethereum.request({
            method: 'eth_accounts'
        });
        if (!accounts || accounts.length === 0) {
            return null;
        }
        // Create ethers provider
        const ethersProvider = new ethers.BrowserProvider(window.ethereum);
        // Get signer and address
        const signer = await ethersProvider.getSigner();
        const address = await signer.getAddress();
        // Get network information
        const network = await ethersProvider.getNetwork();
        // Get wallet type
        let walletType = 'Unknown Wallet';
        if (window.ethereum.isMetaMask) {
            walletType = 'MetaMask';
        }
        else if (window.ethereum.isBitget) {
            walletType = 'Bitget';
        }
        else if (window.ethereum.isCoinbaseWallet) {
            walletType = 'Coinbase Wallet';
        }
        else if (window.ethereum.isTrust) {
            walletType = 'Trust Wallet';
        }
        return {
            provider: window.ethereum,
            ethersProvider,
            signer,
            address,
            network,
            walletType
        };
    }
    catch (error) {
        console.error('Error getting connected wallet:', error);
        return null;
    }
};
export const switchNetwork = async (chainId) => {
    try {
        if (!window.ethereum) {
            throw new Error('Ethereum provider not found');
        }
        // Try to switch network
        await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: `0x${chainId.toString(16)}` }]
        });
        return true;
    }
    catch (error) {
        console.error('Error switching network:', error);
        return false;
    }
};
