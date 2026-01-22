import Link from 'next/link';
import { Button } from '../ui/button';

export function MainNav() {
  return (
    <nav className="flex items-center gap-6">
      <Link href="/dashboard" className="text-xl font-bold">
        GENZRIOT
      </Link>
      <div className="flex gap-4">
        <Button variant="ghost" asChild>
          <Link href="/dashboard">Dashboard</Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link href="/dashboard/posts">Posts</Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link href="/dashboard/users">Users</Link>
        </Button>
      </div>
    </nav>
  );
}
