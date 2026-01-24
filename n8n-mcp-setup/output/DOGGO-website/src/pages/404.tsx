import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background dark:bg-background-dark text-center px-4">
      <div className="mb-8">
        <div className="text-8xl font-black text-gradient mb-4">404</div>
        <h1 className="text-3xl font-bold text-text dark:text-text-dark mb-4">Page Not Found</h1>
        <p className="text-muted-foreground max-w-md">
          The page you're looking for doesn't exist or has been moved.
        </p>
      </div>

      <div className="mb-8">
        <div className="text-6xl mb-4">🐕</div>
        <p className="text-muted-foreground">Even our Doggo can't find this page!</p>
      </div>

      <Link href="/">
        <Button variant="gradient" size="lg" className="px-8 py-4 text-lg font-semibold">
          <Home className="mr-2 h-5 w-5" />
          Return Home
        </Button>
      </Link>
    </div>
  )
}