/**
 * Wallet Connection Debug Test
 * This file helps debug wallet connection issues
 */

console.log('🔍 Wallet Connection Debug Test')
console.log('')

// Check if this is running in a browser environment
if (typeof window !== 'undefined') {
  console.log('✅ Running in browser environment')
  
  // Check if window.ethereum is available
  if (window.ethereum) {
    console.log('✅ window.ethereum detected')
    console.log('   Provider:', window.ethereum)
    
    // Check wallet type
    if (window.ethereum.isMetaMask) {
      console.log('   Wallet Type: MetaMask')
    } else if (window.ethereum.isBitget) {
      console.log('   Wallet Type: Bitget')
    } else if (window.ethereum.isCoinbaseWallet) {
      console.log('   Wallet Type: Coinbase Wallet')
    } else if (window.ethereum.isTrust) {
      console.log('   Wallet Type: Trust Wallet')
    } else {
      console.log('   Wallet Type: Unknown Injected Wallet')
    }
    
    // Check available methods
    console.log('   Available Methods:', Object.keys(window.ethereum))
    
    // Test if request method exists
    if (window.ethereum.request) {
      console.log('✅ window.ethereum.request method available')
    } else {
      console.log('❌ window.ethereum.request method NOT available')
    }
  } else {
    console.log('❌ window.ethereum NOT detected')
    console.log('   Please install MetaMask or another wallet extension')
  }
} else {
  console.log('❌ Not running in browser environment')
  console.log('   This test should run in the browser console')
}

console.log('')
console.log('💡 Debugging Tips:')
console.log('1. Make sure you have MetaMask or another wallet installed')
console.log('2. Check browser console for errors (F12 > Console)')
console.log('3. Make sure the wallet extension is unlocked')
console.log('4. Try refreshing the page after installing wallet')
console.log('5. Check if any browser extensions are blocking the connection')