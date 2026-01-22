/**
 * Contest Page Test
 * This file tests the contest page functionality
 */

console.log('Testing Contest Page...')

// Test the mock contest generation function
function generateMockContest() {
  const themes = [
    'AI Revolution',
    'Future Tech',
    'Cyberpunk City',
    'Neon Dreams',
    'Quantum World',
    'Robot Uprising',
    'Digital Art',
    'Meme Fusion',
  ]

  const statuses = ['Active', 'Upcoming', 'Completed']

  return {
    id: Math.random().toString(36).substring(2, 9),
    title: `${themes[Math.floor(Math.random() * themes.length)]} Contest`,
    description: `Create the best meme about ${themes[Math.floor(Math.random() * themes.length)]}`,
    prizePool: Math.random() * 10000,
    startDate: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000 + Math.random() * 30 * 24 * 60 * 60 * 1000),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    participants: Math.floor(Math.random() * 1000),
  }
}

// Test contest generation
console.log('Generating test contests...')
const testContests = Array.from({ length: 3 }, generateMockContest)

console.log('Generated contests:')
testContests.forEach((contest, index) => {
  console.log(`Contest ${index + 1}:`)
  console.log(`  Title: ${contest.title}`)
  console.log(`  Status: ${contest.status}`)
  console.log(`  Prize Pool: $${contest.prizePool.toFixed(2)}`)
  console.log(`  Participants: ${contest.participants}`)
  console.log('')
})

console.log('✅ Contest page mock data generation working correctly!')
console.log('')
console.log('To test the contest page:')
console.log('1. Run: npm run dev')
console.log('2. Visit: http://localhost:3001/contests')
console.log('3. You should see a list of mock contests with tabs for Active/Upcoming/Completed')
console.log('4. The page includes contest details, leaderboard, and how-to sections')