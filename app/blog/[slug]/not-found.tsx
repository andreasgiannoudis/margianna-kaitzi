import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function BlogPostNotFound() {
  return (
    <section className="article-page">
      <div className="article-container">
        <div className="article-topbar">
          <Link href="/blog" className="article-back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Επιστροφή στα άρθρα</span>
          </Link>
        </div>

        <header className="article-header">
          <span className="blog-eyebrow">404</span>
          <h1 className="article-title">Το άρθρο δεν βρέθηκε</h1>
          <p className="article-lead">
            Ο σύνδεσμος ενδέχεται να έχει αλλάξει ή το άρθρο να μην είναι πλέον
            διαθέσιμο.
          </p>
        </header>
      </div>
    </section>
  );
}