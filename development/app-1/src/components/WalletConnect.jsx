import { Button } from './ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card';
import { useState, useEffect } from 'react';
import { connectWallet, disconnectWallet, getConnectedWallet, detectAvailableWallets } from '../services/walletService';
import { useCoinConfig } from '../hooks/useConfig';
export function WalletConnect() {
    const [isConnecting, setIsConnecting] = useState(false);
    const [connectedAddress, setConnectedAddress] = useState(null);
    const [network, setNetwork] = useState(null);
    const { coinName } = useCoinConfig();
    // Check for existing wallet connection on component mount
    useEffect(() => {
        const checkWalletConnection = async () => {
            try {
                const wallet = await getConnectedWallet();
                if (wallet) {
                    setConnectedAddress(wallet.address);
                    setNetwork(wallet.network.name);
                }
            }
            catch (error) {
                console.error('Error checking wallet connection:', error);
            }
        };
        checkWalletConnection();
    }, []);
    // Detect available wallets
    const availableWallets = detectAvailableWallets();
    const handleConnectWallet = async () => {
        try {
            setIsConnecting(true);
            const wallet = await connectWallet();
            setConnectedAddress(wallet.address);
            setNetwork(wallet.network.name);
            setIsConnecting(false);
        }
        catch (error) {
            console.error('Error connecting wallet:', error);
            setIsConnecting(false);
        }
    };
    const handleDisconnect = async () => {
        try {
            await disconnectWallet();
            setConnectedAddress(null);
            setNetwork(null);
        }
        catch (error) {
            console.error('Error disconnecting wallet:', error);
        }
    };
    return (<Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Connect Your Wallet</CardTitle>
        <CardDescription>
          Connect your crypto wallet to interact with {coinName}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {connectedAddress ? (<div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gradient-secondary rounded-lg">
              <span className="text-sm font-medium">Connected</span>
              <span className="text-sm font-mono">{connectedAddress}</span>
            </div>
            {network && (<div className="flex items-center justify-between p-3 bg-gradient-accent rounded-lg">
                <span className="text-sm font-medium">Network</span>
                <span className="text-sm font-mono">{network}</span>
              </div>)}
            <Button variant="destructive" onClick={handleDisconnect} className="w-full">
              Disconnect Wallet
            </Button>
          </div>) : (<div className="space-y-4">
            <Button onClick={handleConnectWallet} disabled={isConnecting} className="w-full bg-gradient-rainbow hover:opacity-90">
              {isConnecting ? 'Connecting...' : 'Connect Wallet'}
            </Button>
            <div className="text-center text-sm text-muted-foreground">
              <p>Supported wallets: {availableWallets.length > 0 ? availableWallets.join(', ') : 'MetaMask, Bitget, Coinbase Wallet, Trust Wallet'}</p>
            </div>
          </div>)}
      </CardContent>
    </Card>);
}
