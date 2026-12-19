import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PostEditorForm } from '@/app/dashboard/PostEditorForm';

export default function NewBlogPostPage() {
  return (
    <section>
      <header className="dash-header">
        <div>
          <h1 className="dash-title">Νέο Άρθρο</h1>
          <p className="dash-subtitle">
            Συγγραφή και δημοσίευση νέου κειμένου στο blog.
          </p>
        </div>
        <Link href="/dashboard/blog" className="dash-btn">
          <ArrowLeft size={16} />
          <span>Επιστροφή</span>
        </Link>
      </header>

      <div className="dash-panel">
        <PostEditorForm />
      </div>
    </section>
  );
}