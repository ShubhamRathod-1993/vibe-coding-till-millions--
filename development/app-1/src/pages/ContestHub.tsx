import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card'
import { useEffect, useState } from 'react'
import { generateMockContest } from '@/lib/utils'
import { usePageConfig, useImageConfig } from '@/hooks/useImageConfig'
import { useConfig } from '@/hooks/useConfig'
import { Trophy, Calendar, Users, DollarSign, Clock, Award, Image } from 'lucide-react'

export default function ContestHub() {
  console.log('ContestHub page rendering')
  const [contests, setContests] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'active' | 'upcoming' | 'completed'>('active')
  const { contests: contestsContent } = usePageConfig()
  const { heroImages } = useImageConfig()
  const config = useConfig()

  useEffect(() => {
    // Generate mock contests
    const generatedContests = Array.from({ length: 9 }, generateMockContest)
    setContests(generatedContests)
    setLoading(false)
  }, [])

  const filteredContests = contests.filter(contest => {
    if (activeTab === 'active') return contest.status === 'Active'
    if (activeTab === 'upcoming') return contest.status === 'Upcoming'
    if (activeTab === 'completed') return contest.status === 'Completed'
    return true
  })

  return (
    <div className="min-h-screen container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <header className="mb-12 text-center">
        <div className="mb-8">
          <img
            src={heroImages.contests}
            alt={contestsContent.title}
            className="w-full max-w-4xl mx-auto rounded-2xl shadow-xl border-4 border-border"
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
          {contestsContent.title}
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          {contestsContent.subtitle}
        </p>
      </header>

      {/* Navigation */}
      <nav className="mb-8">
        <div className="flex space-x-4">
          <Button asChild variant="secondary">
            <Link to="/">Home</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link to="/token">Token</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link to="/gallery">Gallery</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link to="/nfts">NFT Rewards</Link>
          </Button>
        </div>
      </nav>

      {/* Tabs */}
      <div className="flex space-x-2 mb-8">
        <Button
          variant={activeTab === 'active' ? 'secondary' : 'ghost'}
          onClick={() => setActiveTab('active')}
        >
          <Trophy className="h-4 w-4 mr-2" />
          Active Contests
        </Button>
        <Button
          variant={activeTab === 'upcoming' ? 'secondary' : 'ghost'}
          onClick={() => setActiveTab('upcoming')}
        >
          <Calendar className="h-4 w-4 mr-2" />
          Upcoming Contests
        </Button>
        <Button
          variant={activeTab === 'completed' ? 'secondary' : 'ghost'}
          onClick={() => setActiveTab('completed')}
        >
          <Award className="h-4 w-4 mr-2" />
          Completed Contests
        </Button>
      </div>

      {/* Contest List */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, index) => (
            <Card key={index} className="border-gradient animate-pulse">
              <CardHeader>
                <div className="h-6 bg-gradient-primary rounded w-3/4" />
                <div className="h-4 bg-gradient-secondary rounded w-1/2 mt-2" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-4 bg-gradient-accent rounded w-full" />
                  <div className="h-4 bg-gradient-accent rounded w-2/3" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredContests.length === 0 ? (
        <div className="text-center py-12">
          <Trophy className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-xl font-semibold mb-2">No contests found</h3>
          <p className="text-muted-foreground">Check back later for new contests</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContests.map((contest) => (
            <Card key={contest.id} className="border-gradient hover:shadow-glow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle>{contest.title}</CardTitle>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(contest.status)}`}>
                    {contest.status}
                  </span>
                </div>
                <CardDescription>{contest.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4 text-gradient" />
                    <div>
                      <div className="text-muted-foreground text-xs">Prize Pool</div>
                      <div className="font-bold text-gradient">${contest.prizePool.toFixed(0)}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-gradient" />
                    <div>
                      <div className="text-muted-foreground text-xs">Participants</div>
                      <div className="font-bold text-gradient">{contest.participants}</div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-gradient" />
                    <div>
                      <div className="text-muted-foreground text-xs">Start Date</div>
                      <div className="font-medium">{contest.startDate.toLocaleDateString()}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gradient" />
                    <div>
                      <div className="text-muted-foreground text-xs">End Date</div>
                      <div className="font-medium">{contest.endDate.toLocaleDateString()}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-gradient-rainbow">
                  {contest.status === 'Active' ? 'Join Contest' : contest.status === 'Upcoming' ? 'Notify Me' : 'View Results'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Contest Details Section */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold text-gradient mb-8">How Contests Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-6 w-6 text-gradient" />
                Step 1: Join Contest
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Select an active contest and register your participation. Each contest has unique themes and requirements.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Image className="h-6 w-6 text-gradient" />
                Step 2: Create Meme
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Use our AI meme generator or create your own meme based on the contest theme and guidelines.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-6 w-6 text-gradient" />
                Step 3: Win Rewards
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Top submissions win {config.coinName} tokens and exclusive NFT rewards. Winners are selected by community voting and AI analysis.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Leaderboard */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold text-gradient mb-8">Top Contest Winners</h2>
        <Card className="border-gradient">
          <CardHeader>
            <CardTitle>All-Time Leaderboard</CardTitle>
            <CardDescription>Top meme creators and contest winners</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <div className="font-medium">User #{1000 + index}</div>
                      <div className="text-sm text-muted-foreground">
                        {Math.floor(Math.random() * 100)} wins • {Math.floor(Math.random() * 1000)} AIROFL
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Trophy className="h-4 w-4 text-yellow-500" />
                    <span className="font-bold text-gradient">#{index + 1}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border pt-8 mt-16">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Trophy className="h-6 w-6 text-gradient" />
            <span className="font-semibold text-gradient">{config.appName} Contests</span>
          </div>
          <div className="flex space-x-6">
            <Link to="/" className="text-sm hover:text-gradient transition-colors">
              Home
            </Link>
            <Link to="/token" className="text-sm hover:text-gradient transition-colors">
              Token
            </Link>
            <Link to="/gallery" className="text-sm hover:text-gradient transition-colors">
              Gallery
            </Link>
            <Link to="/nfts" className="text-sm hover:text-gradient transition-colors">
              NFTs
            </Link>
          </div>
        </div>
        <div className="text-center text-sm text-muted-foreground mt-8">
          © {new Date().getFullYear()} AIROFL. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

function getStatusColor(status: string) {
  switch (status) {
    case 'Active':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
    case 'Upcoming':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
    case 'Completed':
      return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200'
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200'
  }
}
