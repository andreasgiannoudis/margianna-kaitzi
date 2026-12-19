import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { ArrowLeft } from 'lucide-react';
import { createSupabaseAdminClient } from '@/lib/supabase/server';
import { PostEditorForm } from '@/app/dashboard/PostEditorForm';
import type { Post } from '@/lib/posts';

async function EditPostLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;

  const adminDb = createSupabaseAdminClient();
  const { data } = await adminDb
    .from('posts')
    .select(
      'id, slug, title, excerpt, content, category, cover_image_url, published_at'
    )
    .eq('id', id)
    .maybeSingle();

  if (!data) {
    notFound();
  }

  return <PostEditorForm post={data as Post} />;
}

export default function EditBlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <section>
      <header className="dash-header">
        <div>
          <h1 className="dash-title">Επεξεργασία Άρθρου</h1>
          <p className="dash-subtitle">
            Ενημέρωση περιεχομένου, κατηγορίας ή κατάστασης δημοσίευσης.
          </p>
        </div>
        <Link href="/dashboard/blog" className="dash-btn">
          <ArrowLeft size={16} />
          <span>Επιστροφή</span>
        </Link>
      </header>

      <div className="dash-panel">
        <Suspense fallback={<div className="dash-loading">Φόρτωση άρθρου…</div>}>
          <EditPostLoader params={params} />
        </Suspense>
      </div>
    </section>
  );
}