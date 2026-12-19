import { Suspense } from 'react';
import { connection } from 'next/server';
import { requireAdminUser } from '@/lib/auth/admin';
import { getSiteProfile } from '@/lib/profile';
import { AccountProfileForm } from '@/app/dashboard/AccountProfileForm';

async function AccountDetails() {
  await connection();
  const [user, profile] = await Promise.all([
    requireAdminUser(),
    getSiteProfile(),
  ]);

  return <AccountProfileForm profile={profile} email={user.email ?? ''} />;
}

export default function DashboardAccountPage() {
  return (
    <section>
      <header className="dash-header">
        <div>
          <h1 className="dash-title">Λογαριασμός &amp; Προφίλ</h1>
          <p className="dash-subtitle">
            Επεξεργασία στοιχείων και φωτογραφίας προφίλ.
          </p>
        </div>
      </header>

      <Suspense fallback={<div className="dash-loading">Φόρτωση…</div>}>
        <AccountDetails />
      </Suspense>
    </section>
  );
}