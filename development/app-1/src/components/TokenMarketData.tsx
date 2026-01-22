/**
 * Token Market Data Display Component
 * Displays comprehensive token market data
 */

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { useTokenMarketData, useBtcMarketData } from '@/hooks/useTokenMarketData'
import { useConfig } from '@/hooks/useConfig'

/**
 * Token Market Data Card Component
 * Displays market data for a specific token
 */
export function TokenMarketDataCard() {
  const config = useConfig()
  
  // Use BTC as default for testing
  const { 
    price, 
    marketCap, 
    volume24h, 
    circulatingSupply, 
    totalSupply, 
    holders, 
    liquidity, 
    priceChange24h, 
    priceChange24hColor, 
    fdv, 
    loading, 
    error, 
    refreshMarketData 
  } = useBtcMarketData()

  return (
    <Card className="border-gradient">
      <CardHeader>
        <CardTitle className="text-gradient">
          {config.coinName} Market Data
        </CardTitle>
        <CardDescription>
          Real-time market information (BTC data for testing)
        </CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Token Price</span>
              <div className="h-6 bg-gradient-accent rounded w-24 animate-pulse"></div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Market Cap</span>
              <div className="h-6 bg-gradient-accent rounded w-32 animate-pulse"></div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">24h Volume</span>
              <div className="h-6 bg-gradient-accent rounded w-32 animate-pulse"></div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Circulating Supply</span>
              <div className="h-6 bg-gradient-accent rounded w-24 animate-pulse"></div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Total Supply</span>
              <div className="h-6 bg-gradient-accent rounded w-24 animate-pulse"></div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Holders</span>
              <div className="h-6 bg-gradient-accent rounded w-16 animate-pulse"></div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Liquidity</span>
              <div className="h-6 bg-gradient-accent rounded w-24 animate-pulse"></div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">24h Change</span>
              <div className="h-6 bg-gradient-accent rounded w-20 animate-pulse"></div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Fully Diluted Valuation</span>
              <div className="h-6 bg-gradient-accent rounded w-24 animate-pulse"></div>
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">
              Error loading market data
            </p>
            <button
              onClick={refreshMarketData}
              className="text-sm text-gradient hover:underline"
            >
              Retry
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Token Price</span>
              <span className="font-bold text-gradient text-lg">{price}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Market Cap</span>
              <span className="font-bold text-gradient text-lg">{marketCap}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">24h Volume</span>
              <span className="font-bold text-gradient text-lg">{volume24h}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Circulating Supply</span>
              <span className="font-bold text-gradient text-lg">{circulatingSupply}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Total Supply</span>
              <span className="font-bold text-gradient text-lg">{totalSupply}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Holders</span>
              <span className="font-bold text-gradient text-lg">{holders}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Liquidity</span>
              <span className="font-bold text-gradient text-lg">{liquidity}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">24h Change</span>
              <span 
                className={`font-bold text-lg $
                  ${priceChange24hColor === 'green' ? 'text-green-500' : 
                  priceChange24hColor === 'red' ? 'text-red-500' : 
                  'text-muted-foreground'}
                `}
              >
                {priceChange24h}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Fully Diluted Valuation</span>
              <span className="font-bold text-gradient text-lg">{fdv}</span>
            </div>
          </div>
        )}
        
        {!loading && !error && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={refreshMarketData}
              className="text-sm text-gradient hover:underline flex items-center"
            >
              🔄 Refresh Data
            </button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

/**
 * Token Stats Dashboard Component
 * Displays key token statistics in a grid
 */
export function TokenStatsDashboard() {
  const config = useConfig()
  
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {/* Price Stat */}
      <StatCard 
        title="Token Price"
        value="$42,000.00"
        change="+2.5%"
        loading={false}
      />
      
      {/* Market Cap Stat */}
      <StatCard 
        title="Market Cap"
        value="$800B"
        change="+1.8%"
        loading={false}
      />
      
      {/* Volume Stat */}
      <StatCard 
        title="24h Volume"
        value="$1B"
        change="-0.5%"
        loading={false}
      />
      
      {/* Holders Stat */}
      <StatCard 
        title="Holders"
        value="10,000+"
        change="+0.2%"
        loading={false}
      />
    </div>
  )
}

/**
 * Individual Stat Card Component
 */
function StatCard({ title, value, change, loading }: {
  title: string
  value: string
  change: string
  loading: boolean
}) {
  const changeColor = change.startsWith('+') ? 'text-green-500' : 
                     change.startsWith('-') ? 'text-red-500' : 'text-muted-foreground'
  
  return (
    <Card className="border-gradient">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm text-muted-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2">
            <div className="h-6 bg-gradient-accent rounded w-full animate-pulse"></div>
            <div className="h-4 bg-gradient-secondary rounded w-1/2 animate-pulse"></div>
          </div>
        ) : (
          <>
            <div className="text-2xl font-bold text-gradient mb-1">{value}</div>
            <div className={`text-sm ${changeColor}`}>{change}</div>
          </>
        )}
      </CardContent>
    </Card>
  )
}

/**
 * Market Data Section Component
 * Complete market data section for token pages
 */
export function TokenMarketDataSection() {
  const config = useConfig()
  
  return (
    <section className="mt-16">
      <h2 className="text-3xl font-bold text-gradient mb-8 text-center">
        {config.coinName} Market Data
      </h2>
      
      {/* Stats Dashboard */}
      <div className="mb-8">
        <TokenStatsDashboard />
      </div>
      
      {/* Detailed Market Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Market Data Card */}
        <TokenMarketDataCard />
        
        {/* Additional Info Card */}
        <Card className="border-gradient">
          <CardHeader>
            <CardTitle className="text-gradient">About {config.coinName}</CardTitle>
            <CardDescription>
              {config.coinDescription}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gradient mb-2">Token Information</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Name</span>
                    <span className="font-medium">{config.coinName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Symbol</span>
                    <span className="font-medium">{config.coinSymbol}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Network</span>
                    <span className="font-medium">Ethereum</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type</span>
                    <span className="font-medium">ERC-20</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-gradient mb-2">Links</h3>
                <div className="space-y-2">
                  <a 
                    href={config.websiteUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="block text-sm text-gradient hover:underline"
                  >
                    Website
                  </a>
                  <a 
                    href={config.twitterUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="block text-sm text-gradient hover:underline"
                  >
                    Twitter
                  </a>
                  <a 
                    href={config.telegramUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="block text-sm text-gradient hover:underline"
                  >
                    Telegram
                  </a>
                  <a 
                    href={config.discordUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="block text-sm text-gradient hover:underline"
                  >
                    Discord
                  </a>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}