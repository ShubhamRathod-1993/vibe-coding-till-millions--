'use client';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export default function Header() {
  const { data: session } = useSession();
  
  return (
    <header>
      <nav>
        <Link href="/">RecipeVault</Link>
        <div>
          {session ? (
            <>
              <Link href="/dashboard">Dashboard</Link>
              <button onClick={() => signOut()}>Logout</button>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}