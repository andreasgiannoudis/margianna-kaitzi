import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { getPublishedPosts, type Post } from '@/lib/posts';
import { getSiteProfile } from '@/lib/profile';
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

function getInitials(name: string) {
  const parts = name
    .replace(/^Δρ\.\s*/i, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) return 'ΜΚ';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function PostMedia({
  post,
  variant,
  authorLabel,
}: {
  post: Post;
  variant: 'featured' | 'card';
  authorLabel: string;
}) {
  if (post.cover_image_url) {
    return (
      <div className={`blog-media blog-media--${variant}`}>
        <img
          src={post.cover_image_url}
          alt={post.title}
          loading={variant === 'featured' ? 'eager' : 'lazy'}
        />
      </div>
    );
  }

  return (
    <div
      className={`blog-media blog-media--${variant} blog-media--placeholder`}
      aria-hidden="true"
    >
      <div className="blog-placeholder-pattern">
        <span className="blog-placeholder-category">{post.category}</span>
        <span className="blog-placeholder-mark">{authorLabel}</span>
      </div>
    </div>
  );
}

export default async function BlogPage() {
  const [posts, profile] = await Promise.all([
    getPublishedPosts(),
    getSiteProfile(),
  ]);

  const [featuredPost, ...restPosts] = posts;
  const categories = Array.from(new Set(posts.map((p) => p.category)));
  const authorLabel = profile.full_name || getInitials('Δρ. Μαρία-Ιωάννα Καϊτζή');

  return (
    <section className="blog-page">
      <div className="blog-ambient" aria-hidden="true" />

      <div className="blog-container">
        <header className="blog-header">
          <div className="blog-header__top">
            <span className="blog-eyebrow">
              <Sparkles size={13} strokeWidth={1.75} aria-hidden="true" />
              Ψυχοεκπαίδευση
            </span>
            {posts.length > 0 && (
              <span className="blog-count">
                {posts.length} {posts.length === 1 ? 'άρθρο' : 'άρθρα'}
              </span>
            )}
          </div>

          <h1 className="blog-title">Άρθρα &amp; Σημειώσεις</h1>
          <p className="blog-lead">
            Ήρεμα, τεκμηριωμένα κείμενα για την κατανόηση του εαυτού, τις
            μεταβάσεις ζωής και τη θεραπευτική διαδικασία.
          </p>

          {categories.length > 1 && (
            <div className="blog-topics" aria-label="Θεματικές">
              {categories.map((category) => (
                <span key={category} className="blog-topic-pill">
                  {category}
                </span>
              ))}
            </div>
          )}
        </header>

        {posts.length === 0 ? (
          <div className="blog-empty">
            <p>Δεν υπάρχουν ακόμη δημοσιευμένα άρθρα.</p>
          </div>
        ) : (
          <>
            <article className="blog-featured">
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="blog-featured__media-link"
              >
                <PostMedia
                  post={featuredPost}
                  variant="featured"
                  authorLabel={authorLabel}
                />
              </Link>

              <div className="blog-featured__content">
                <div className="blog-meta">
                  <span className="blog-category-tag">
                    {featuredPost.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={featuredPost.published_at}>
                    {formatGreekDate(featuredPost.published_at)}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>
                    {estimateReadingTimeMinutes(featuredPost.content)} λεπτά
                    ανάγνωσης
                  </span>
                </div>

                <h2 className="blog-featured__title">
                  <Link href={`/blog/${featuredPost.slug}`}>
                    {featuredPost.title}
                  </Link>
                </h2>

                <p className="blog-featured__excerpt">{featuredPost.excerpt}</p>

                <Link href={`/blog/${featuredPost.slug}`} className="blog-cta">
                  <span>Ανάγνωση άρθρου</span>
                  <ArrowUpRight size={16} strokeWidth={1.75} />
                </Link>
              </div>
            </article>

            {restPosts.length > 0 && (
              <div className="blog-grid">
                {restPosts.map((post) => (
                  <article key={post.id} className="blog-card">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="blog-card__media-link"
                    >
                      <PostMedia
                        post={post}
                        variant="card"
                        authorLabel={authorLabel}
                      />
                    </Link>

                    <div className="blog-card__body">
                      <div className="blog-meta">
                        <span className="blog-category-tag">
                          {post.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {estimateReadingTimeMinutes(post.content)} λεπτά
                        </span>
                      </div>

                      <h3 className="blog-card__title">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>

                      <p className="blog-card__excerpt">{post.excerpt}</p>

                      <div className="blog-card__footer">
                        <time
                          dateTime={post.published_at}
                          className="blog-card__date"
                        >
                          {formatGreekDate(post.published_at)}
                        </time>

                        <Link
                          href={`/blog/${post.slug}`}
                          className="blog-card__link"
                        >
                          <span>Ανάγνωση</span>
                          <ArrowUpRight size={15} strokeWidth={1.75} />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}