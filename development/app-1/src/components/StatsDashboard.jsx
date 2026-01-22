import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { useEffect, useState } from 'react';
import { generateMockTokenStats } from '@/lib/utils';
export function StatsDashboard() {
    const [stats, setStats] = useState({
        price: 0,
        marketCap: 0,
        circulatingSupply: 0,
        totalSupply: 0,
        holders: 0,
        volume24h: 0,
    });
    useEffect(() => {
        // Generate mock stats
        const mockStats = generateMockTokenStats();
        setStats(mockStats);
    }, []);
    return (<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card className="border-gradient">
        <CardHeader>
          <CardTitle className="text-gradient">Token Price</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-gradient">
            ${stats.price.toFixed(6)}
          </div>
          <div className="text-sm text-muted-foreground mt-2">
            Current market price
          </div>
        </CardContent>
      </Card>

      <Card className="border-gradient">
        <CardHeader>
          <CardTitle className="text-gradient">Market Cap</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-gradient">
            ${(stats.marketCap / 1000000).toFixed(2)}M
          </div>
          <div className="text-sm text-muted-foreground mt-2">
            Total market capitalization
          </div>
        </CardContent>
      </Card>

      <Card className="border-gradient">
        <CardHeader>
          <CardTitle className="text-gradient">24h Volume</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-gradient">
            ${(stats.volume24h / 1000).toFixed(1)}K
          </div>
          <div className="text-sm text-muted-foreground mt-2">
            Trading volume (24h)
          </div>
        </CardContent>
      </Card>

      <Card className="border-gradient">
        <CardHeader>
          <CardTitle className="text-gradient">Circulating Supply</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-gradient">
            {Math.floor(stats.circulatingSupply / 1000000)}M
          </div>
          <div className="text-sm text-muted-foreground mt-2">
            Tokens in circulation
          </div>
        </CardContent>
      </Card>

      <Card className="border-gradient">
        <CardHeader>
          <CardTitle className="text-gradient">Total Supply</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-gradient">
            {Math.floor(stats.totalSupply / 1000000)}M
          </div>
          <div className="text-sm text-muted-foreground mt-2">
            Maximum token supply
          </div>
        </CardContent>
      </Card>

      <Card className="border-gradient">
        <CardHeader>
          <CardTitle className="text-gradient">Holders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-gradient">
            {stats.holders.toLocaleString()}
          </div>
          <div className="text-sm text-muted-foreground mt-2">
            Unique token holders
          </div>
        </CardContent>
      </Card>
    </div>);
}
