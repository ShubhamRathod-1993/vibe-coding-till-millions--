import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './components/ThemeProvider'
import HomePage from './pages/HomePage'
import TokenOverview from './pages/TokenOverview'
import MemeGallery from './pages/MemeGallery'
import ContestHub from './pages/ContestHub'
import NFTRewards from './pages/NFTRewards'
import AnimatedBackground from './components/AnimatedBackground'

function App() {
  console.log('App component rendering')
  
  return (
    <ThemeProvider>
      <Router>
        <div className="relative min-h-screen">
          <AnimatedBackground />
          <div className="relative z-10">
            <Routes>
              <Route path="" element={<HomePage />} />
              <Route path="/token" element={<TokenOverview />} />
              <Route path="/gallery" element={<MemeGallery />} />
              <Route path="/contests" element={<ContestHub />} />
              <Route path="/nfts" element={<NFTRewards />} />
            </Routes>
          </div>
        </div>
      </Router>
    </ThemeProvider>
  )
}

export default App
