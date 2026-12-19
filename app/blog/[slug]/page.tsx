import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { getPostBySlug } from '@/lib/posts';
import { getSiteProfile } from '@/lib/profile';
import { estimateReadingTimeMinutes } from '@/lib/reading-time';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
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

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const [post, profile] = await Promise.all([
    getPostBySlug(slug),
    getSiteProfile(),
  ]);

  if (!post) {
    return { title: `Άρθρο δεν βρέθηκε | ${profile.full_name}` };
  }

  return {
    title: `${post.title} | ${profile.full_name}`,
    description: post.excerpt,
  };
}

function formatGreekDate(isoDate: string) {
  return new Intl.DateTimeFormat('el-GR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(isoDate));
}

async function BlogPostContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, profile] = await Promise.all([
    getPostBySlug(slug),
    getSiteProfile(),
  ]);

  if (!post) {
    notFound();
  }

  const readingMinutes = estimateReadingTimeMinutes(post.content);
  const paragraphs = post.content
    .replace(/\r\n/g, '\n')
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  const initials = getInitials(profile.full_name);

  return (
    <article className="article-page">
      <div className="blog-ambient" aria-hidden="true" />

      <div className="article-container">
        <div className="article-topbar">
          <Link href="/blog" className="article-back-link">
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Όλα τα άρθρα</span>
          </Link>
        </div>

        <header className="article-header">
          <div className="article-meta">
            <span className="blog-category-tag article-category-pill">
              {post.category}
            </span>

            <span className="article-meta__item">
              <Calendar size={14} strokeWidth={1.6} aria-hidden="true" />
              <time dateTime={post.published_at}>
                {formatGreekDate(post.published_at)}
              </time>
            </span>

            <span className="article-meta__item">
              <Clock size={14} strokeWidth={1.6} aria-hidden="true" />
              <span>{readingMinutes} λεπτά ανάγνωσης</span>
            </span>
          </div>

          <h1 className="article-title">{post.title}</h1>
          <p className="article-lead">{post.excerpt}</p>
        </header>

        {post.cover_image_url ? (
          <figure className="article-cover">
            <img src={post.cover_image_url} alt={post.title} />
          </figure>
        ) : (
          <div
            className="article-cover article-cover--placeholder"
            aria-hidden="true"
          >
            <div className="blog-placeholder-pattern">
              <span className="blog-placeholder-category">{post.category}</span>
              <span className="blog-placeholder-mark">{profile.full_name}</span>
            </div>
          </div>
        )}

        <div className="article-body">
          {paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className={
                index === 0 ? 'article-body__lead-paragraph' : undefined
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        <section className="article-author" aria-label="Σχετικά με τη συγγραφέα">
          {profile.avatar_url ? (
            <img
              src={profile.avatar_url}
              alt={profile.full_name}
              className="article-author__avatar"
            />
          ) : (
            <div className="article-author__monogram" aria-hidden="true">
              {initials}
            </div>
          )}

          <div className="article-author__info">
            <span className="article-author__eyebrow">Συγγραφέας</span>
            <h2 className="article-author__name">{profile.full_name}</h2>
            <p className="article-author__role">{profile.title}</p>
            <p className="article-author__bio">{profile.bio}</p>
          </div>
        </section>

        <footer className="article-disclaimer">
          Το άρθρο έχει ενημερωτικό και ψυχοεκπαιδευτικό χαρακτήρα και δεν
          αντικαθιστά την εξατομικευμένη κλινική αξιολόγηση ή ψυχοθεραπεία.
        </footer>

        <div className="article-bottom-nav">
          <Link href="/blog" className="blog-cta">
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Επιστροφή στα άρθρα</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

function BlogPostFallback() {
  return (
    <section className="article-page" aria-busy="true">
      <div className="blog-ambient" aria-hidden="true" />

      <div className="article-container">
        <div className="article-topbar">
          <Link href="/blog" className="article-back-link">
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Όλα τα άρθρα</span>
          </Link>
        </div>

        <header className="article-header">
          <span className="blog-eyebrow">Φόρτωση άρθρου</span>
          <h1 className="article-title">Ανάγνωση σημειώσεων…</h1>
        </header>
      </div>
    </section>
  );
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return (
    <Suspense fallback={<BlogPostFallback />}>
      <BlogPostContent params={params} />
    </Suspense>
  );
}