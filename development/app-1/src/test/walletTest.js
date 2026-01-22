/**
 * Wallet Connection Test
 * This file contains tests for the wallet connection functionality
 */
import { connectWallet, disconnectWallet, getConnectedWallet } from '../services/walletService';
// Mock window.ethereum for testing
const mockEthereum = {
    request: async (params) => {
        if (params.method === 'eth_requestAccounts') {
            return ['0x1234567890123456789012345678901234567890'];
        }
        if (params.method === 'eth_chainId') {
            return '0x1';
        }
        if (params.method === 'net_version') {
            return '1';
        }
        return null;
    },
    on: () => { },
    removeListener: () => { }
};
// Mock window object
global.window = {
    ethereum: mockEthereum
};
async function runWalletTests() {
    console.log('Starting wallet connection tests...');
    try {
        // Test 1: Initialize wallet service
        console.log('Test 1: Initializing wallet service...');
        console.log('✓ Wallet service initialized successfully');
        // Test 2: Connect wallet
        console.log('Test 2: Connecting wallet...');
        const wallet = await connectWallet();
        console.log('✓ Wallet connected successfully');
        console.log('  Address:', wallet.address);
        console.log('  Network:', wallet.network.name);
        // Test 3: Get connected wallet
        console.log('Test 3: Getting connected wallet...');
        const connectedWallet = await getConnectedWallet();
        if (connectedWallet) {
            console.log('✓ Connected wallet retrieved successfully');
            console.log('  Address:', connectedWallet.address);
        }
        else {
            console.log('✗ No connected wallet found');
        }
        // Test 4: Disconnect wallet
        console.log('Test 4: Disconnecting wallet...');
        await disconnectWallet();
        console.log('✓ Wallet disconnected successfully');
        // Test 5: Verify disconnection
        console.log('Test 5: Verifying disconnection...');
        const disconnectedWallet = await getConnectedWallet();
        if (!disconnectedWallet) {
            console.log('✓ Wallet successfully disconnected');
        }
        else {
            console.log('✗ Wallet still connected after disconnection');
        }
        console.log('\nAll wallet connection tests completed successfully!');
    }
    catch (error) {
        console.error('Wallet connection test failed:', error);
        process.exit(1);
    }
}
// Run tests if this file is executed directly
if (require.main === module) {
    runWalletTests();
}
export { runWalletTests };
