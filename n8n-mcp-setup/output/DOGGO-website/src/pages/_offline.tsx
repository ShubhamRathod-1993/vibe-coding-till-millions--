import { Button } from '@/components/ui/button'
import { WifiOff } from 'lucide-react'

export default function Offline() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background dark:bg-background-dark text-center px-4">
      <div className="mb-8">
        <div className="text-6xl mb-4">
          <WifiOff className="h-16 w-16 mx-auto text-muted-foreground" />
        </div>
        <h1 className="text-3xl font-bold text-text dark:text-text-dark mb-4">You're Offline</h1>
        <p className="text-muted-foreground max-w-md">
          It seems you've lost your internet connection. Please check your network settings.
        </p>
      </div>

      <div className="mb-8">
        <div className="text-6xl mb-4">🐕</div>
        <p className="text-muted-foreground">Our Doggo is waiting for you to come back online!</p>
      </div>

      <Button
        variant="gradient"
        size="lg"
        className="px-8 py-4 text-lg font-semibold"
        onClick={() => window.location.reload()}
      >
        <WifiOff className="mr-2 h-5 w-5" />
        Try Again
      </Button>
    </div>
  )
}