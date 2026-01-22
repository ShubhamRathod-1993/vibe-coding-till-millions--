import { DashboardShell } from '@/components/dashboard/shell';

export default function DashboardPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p>Welcome to your GENZRIOT dashboard!</p>
      </div>
    </DashboardShell>
  );
}
