import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getPostBySlug } from '@/lib/posts';
import { estimateReadingTimeMinutes } from '@/lib/reading-time';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: 'Άρθρο δεν βρέθηκε | Δρ. Μαρία-Ιωάννα Καϊτζή' };
  }

  return {
    title: `${post.title} | Δρ. Μαρία-Ιωάννα Καϊτζή`,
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
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const paragraphs = post.content
    .replace(/\r\n/g, '\n')
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <article className="article-page">
      <div className="article-container">
        <div className="article-topbar">
          <Link href="/blog" className="article-back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Όλα τα άρθρα</span>
          </Link>
        </div>

        <header className="article-header">
          <div className="article-meta">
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

          <h1 className="article-title">{post.title}</h1>
          <p className="article-lead">{post.excerpt}</p>
        </header>

        {post.cover_image_url && (
          <figure className="article-cover">
            <img src={post.cover_image_url} alt={post.title} />
          </figure>
        )}

        <div className="article-body">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <footer className="article-disclaimer">
          Το άρθρο έχει ενημερωτικό/ψυχοεκπαιδευτικό χαρακτήρα και δεν
          αντικαθιστά την εξατομικευμένη κλινική αξιολόγηση ή ψυχοθεραπεία.
        </footer>
      </div>
    </article>
  );
}

function BlogPostFallback() {
  return (
    <section className="article-page" aria-busy="true">
      <div className="article-container">
        <div className="article-topbar">
          <Link href="/blog" className="article-back-link">
            <ArrowLeft size={16} aria-hidden="true" />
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