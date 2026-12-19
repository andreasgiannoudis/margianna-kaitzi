import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getPublishedPosts } from '@/lib/posts';
import { estimateReadingTimeMinutes } from '@/lib/reading-time';

export const metadata: Metadata = {
  title: 'Άρθρα & Σκέψεις | Δρ. Μαρία-Ιωάννα Καϊτζή',
  description:
    'Κείμενα ψυχοεκπαίδευσης για το άγχος, τις σχέσεις, τα όρια και τη συναισθηματική φροντίδα.',
};

function formatGreekDate(isoDate: string) {
  return new Intl.DateTimeFormat('el-GR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(isoDate));
}

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <section className="blog-page">
      <div className="blog-container">
        <header className="blog-header">
          <span className="blog-eyebrow">Ψυχοεκπαίδευση</span>
          <h1 className="blog-title">Άρθρα &amp; Σημειώσεις</h1>
          <p className="blog-lead">
            Ήρεμα, τεκμηριωμένα κείμενα για την κατανόηση του εαυτού, τις
            μεταβάσεις ζωής και τη θεραπευτική διαδικασία.
          </p>
        </header>

        {posts.length === 0 ? (
          <div className="blog-empty">
            <p>Δεν υπάρχουν ακόμη δημοσιευμένα άρθρα.</p>
          </div>
        ) : (
          <div className="blog-list">
            {posts.map((post) => (
              <article key={post.id} className="blog-card">
                <div className="blog-card__meta">
                  <span>{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.published_at}>
                    {formatGreekDate(post.published_at)}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>
                    {estimateReadingTimeMinutes(post.content)} λεπτά ανάγνωσης
                  </span>
                </div>

                <h2 className="blog-card__title">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="blog-card__excerpt">{post.excerpt}</p>

                <Link href={`/blog/${post.slug}`} className="blog-card__link">
                  <span>Ανάγνωση άρθρου</span>
                  <ArrowUpRight size={15} strokeWidth={1.75} />
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}