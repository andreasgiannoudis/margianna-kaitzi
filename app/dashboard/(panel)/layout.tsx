import { Suspense } from 'react';
import type { ReactNode } from 'react';
import { connection } from 'next/server';
import { requireAdminUser } from '@/lib/auth/admin';
import { DashboardSidebar } from '@/app/dashboard/DashboardSidebar';

async function ProtectedShell({ children }: { children: ReactNode }) {
  await connection();
  const user = await requireAdminUser();

  return (
    <div className="dash-shell">
      <DashboardSidebar email={user.email ?? ''} />
      <div className="dash-main">{children}</div>
    </div>
  );
}

export default function DashboardPanelLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense fallback={<div className="dash-loading">Φόρτωση…</div>}>
      <ProtectedShell>{children}</ProtectedShell>
    </Suspense>
  );
}