export const ANALYTICS_CONFIG = {
  googleAnalyticsId: 'GA_MEASUREMENT_ID',
  plausibleDomain: 'memecoin.example.com',
  hotjarId: 'HOTJAR_ID',
  
  // Event tracking configuration
  trackPageViews: true,
  trackOutboundLinks: true,
  trackFileDownloads: true,
  
  // Conversion goals
  conversionGoals: {
    walletConnect: 'WALLET_CONNECT',
    nftPurchase: 'NFT_PURCHASE',
    newsletterSignup: 'NEWSLETTER_SIGNUP',
    communityJoin: 'COMMUNITY_JOIN',
  }
};