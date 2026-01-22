import { MainNav } from './main-nav';
import { UserNav } from './user-nav';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between">
          <MainNav />
          <UserNav />
        </div>
      </header>
      <main className="container flex-1 py-8">{children}</main>
    </div>
  );
}
