import { Suspense } from 'react';
import Link from 'next/link';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { createSupabaseAdminClient } from '@/lib/supabase/server';
import { deletePostAction } from '@/app/dashboard/actions';
import { estimateReadingTimeMinutes } from '@/lib/reading-time';
import type { Post } from '@/lib/posts';

async function PostsTable() {
  const adminDb = createSupabaseAdminClient();
  const { data } = await adminDb
    .from('posts')
    .select(
      'id, slug, title, excerpt, content, category, cover_image_url, published_at'
    )
    .order('published_at', { ascending: false, nullsFirst: true });

  const posts = (data ?? []) as Post[];

  return (
    <div className="dash-table-wrap">
      <table className="dash-table">
        <thead>
          <tr>
            <th>Τίτλος</th>
            <th>Κατηγορία</th>
            <th>Διάρκεια</th>
            <th>Κατάσταση</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id}>
              <td>
                <strong>{post.title}</strong>
                <div className="dash-muted">/blog/{post.slug}</div>
              </td>
              <td>{post.category}</td>
              <td>{estimateReadingTimeMinutes(post.content)}′</td>
              <td>
                <span
                  className={`dash-badge ${post.published_at ? 'is-pub' : 'is-draft'}`}
                >
                  {post.published_at ? 'Δημοσιευμένο' : 'Πρόχειρο'}
                </span>
              </td>
              <td className="dash-row-actions">
                <Link
                  href={`/dashboard/blog/${post.id}`}
                  className="dash-icon-btn"
                  title="Επεξεργασία"
                >
                  <Pencil size={15} />
                </Link>
                <form action={deletePostAction}>
                  <input type="hidden" name="id" value={post.id} />
                  <input type="hidden" name="slug" value={post.slug} />
                  <button
                    type="submit"
                    className="dash-icon-btn dash-icon-btn--danger"
                    title="Διαγραφή"
                  >
                    <Trash2 size={15} />
                  </button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function DashboardBlogPage() {
  return (
    <section>
      <header className="dash-header">
        <div>
          <h1 className="dash-title">Διαχείριση Άρθρων</h1>
          <p className="dash-subtitle">
            Δημιουργία, επεξεργασία και δημοσίευση κειμένων.
          </p>
        </div>
        <Link href="/dashboard/blog/new" className="dash-btn dash-btn--primary">
          <Plus size={16} />
          <span>Νέο άρθρο</span>
        </Link>
      </header>

      <Suspense fallback={<div className="dash-loading">Φόρτωση άρθρων…</div>}>
        <PostsTable />
      </Suspense>
    </section>
  );
}