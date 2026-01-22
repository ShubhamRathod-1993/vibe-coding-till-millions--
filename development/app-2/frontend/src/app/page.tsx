import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-24">
      <div className="text-center space-y-8">
        <h1 className="text-6xl font-bold">Welcome to GENZRIOT</h1>
        <p className="text-xl text-muted-foreground">
          The social platform for Gen Z creators and communities
        </p>
        <div className="flex gap-4">
          <Button asChild size="lg">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="/register">Register</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
