import Head from 'next/head'
import HeroSection from '../components/sections/HeroSection'
import TokenomicsSection from '../components/sections/TokenomicsSection'
import RoadmapSection from '../components/sections/RoadmapSection'
import NFTShowcase from '../components/sections/NFTShowcase'
import CommunityHub from '../components/sections/CommunityHub'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-indigo-900">
      <Head>
        <title>DOGGO Coin - The Ultimate Meme Coin</title>
        <meta name="description" content="DOGGO Coin - The ultimate meme coin with real utility and community" />
      </Head>

      <main>
        <HeroSection />
        <TokenomicsSection />
        <RoadmapSection />
        <NFTShowcase />
        <CommunityHub />
      </main>
    </div>
  )
}