import { Suspense } from 'react';
import Link from 'next/link';
import { connection } from 'next/server';
import { ArrowUpRight, FileText, Plus, UserCog } from 'lucide-react';
import { requireAdminUser } from '@/lib/auth/admin';
import { getSiteProfile } from '@/lib/profile';
import { createSupabaseAdminClient } from '@/lib/supabase/server';

async function DashboardOverview() {
  await connection();
  const [user, profile, adminDb] = await Promise.all([
    requireAdminUser(),
    getSiteProfile(),
    Promise.resolve(createSupabaseAdminClient()),
  ]);

  const [{ count: totalPosts }, { count: publishedPosts }] = await Promise.all([
    adminDb.from('posts').select('*', { count: 'exact', head: true }),
    adminDb
      .from('posts')
      .select('*', { count: 'exact', head: true })
      .not('published_at', 'is', null),
  ]);

  const total = totalPosts ?? 0;
  const published = publishedPosts ?? 0;
  const drafts = Math.max(0, total - published);

  return (
    <>
      <header className="dash-header">
        <div>
          <h1 className="dash-title">Καλώς ήρθατε, {profile.full_name}</h1>
          <p className="dash-subtitle">
            {profile.title} · Συνδεδεμένος λογαριασμός: {user.email}
          </p>
        </div>

        <Link href="/dashboard/blog/new" className="dash-btn dash-btn--primary">
          <Plus size={16} />
          <span>Νέο άρθρο</span>
        </Link>
      </header>

      <div className="dash-grid-3 dash-stats">
        <div className="dash-panel">
          <span className="dash-muted">Σύνολο άρθρων</span>
          <strong className="dash-stat-value">{total}</strong>
        </div>
        <div className="dash-panel">
          <span className="dash-muted">Δημοσιευμένα</span>
          <strong className="dash-stat-value">{published}</strong>
        </div>
        <div className="dash-panel">
          <span className="dash-muted">Πρόχειρα</span>
          <strong className="dash-stat-value">{drafts}</strong>
        </div>
      </div>

      <div className="dash-grid-2">
        <Link href="/dashboard/blog" className="dash-panel dash-card-link">
          <div className="dash-card-link__top">
            <FileText size={20} strokeWidth={1.6} aria-hidden="true" />
            <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden="true" />
          </div>
          <h2 className="dash-card-title">Διαχείριση Άρθρων</h2>
          <p className="dash-muted">
            Δημιουργία, επεξεργασία, δημοσίευση και διαγραφή κειμένων του blog.
          </p>
        </Link>

        <Link href="/dashboard/account" className="dash-panel dash-card-link">
          <div className="dash-card-link__top">
            <UserCog size={20} strokeWidth={1.6} aria-hidden="true" />
            <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden="true" />
          </div>
          <h2 className="dash-card-title">Λογαριασμός &amp; Προφίλ</h2>
          <p className="dash-muted">
            Ενημέρωση ονόματος, τίτλου, βιογραφικού και φωτογραφίας προφίλ.
          </p>
        </Link>
      </div>
    </>
  );
}

export default function DashboardHomePage() {
  return (
    <section>
      <Suspense fallback={<div className="dash-loading">Φόρτωση πίνακα…</div>}>
        <DashboardOverview />
      </Suspense>
    </section>
  );
}