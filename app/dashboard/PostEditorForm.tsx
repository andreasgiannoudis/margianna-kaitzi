'use client';

import { useActionState } from 'react';
import { upsertPostAction, type ActionState } from '@/app/dashboard/actions';
import type { Post } from '@/lib/posts';

const initialState: ActionState = {};

export function PostEditorForm({ post }: { post?: Post | null }) {
  const [state, formAction, pending] = useActionState(upsertPostAction, initialState);

  return (
    <form action={formAction} className="dash-form">
      {post?.id && <input type="hidden" name="id" value={post.id} />}

      <div className="dash-grid-2">
        <label className="dash-field">
          <span>Τίτλος *</span>
          <input name="title" defaultValue={post?.title ?? ''} required />
        </label>

        <label className="dash-field">
          <span>Κατηγορία *</span>
          <input
            name="category"
            defaultValue={post?.category ?? 'Θεραπευτική Διαδικασία'}
            required
          />
        </label>
      </div>

      <div className="dash-grid-2">
        <label className="dash-field">
          <span>Slug (URL)</span>
          <input
            name="slug"
            defaultValue={post?.slug ?? ''}
            placeholder="auto-generated-if-empty"
          />
        </label>

        <label className="dash-field">
          <span>Κατάσταση</span>
          <select
            name="status"
            defaultValue={post?.published_at ? 'published' : 'draft'}
          >
            <option value="draft">Πρόχειρο</option>
            <option value="published">Δημοσιευμένο</option>
          </select>
        </label>
      </div>

      <label className="dash-field">
        <span>Εικόνα εξωφύλλου (URL)</span>
        <input
          name="cover_image_url"
          defaultValue={post?.cover_image_url ?? ''}
          placeholder="https://..."
        />
      </label>

      <label className="dash-field">
        <span>Περίληψη (Excerpt) *</span>
        <textarea name="excerpt" rows={3} defaultValue={post?.excerpt ?? ''} required />
      </label>

      <label className="dash-field">
        <span>Κείμενο άρθρου (κενή γραμμή = νέα παράγραφος) *</span>
        <textarea
          name="content"
          rows={14}
          defaultValue={post?.content ?? ''}
          required
        />
      </label>

      {state.error && <p className="dash-alert dash-alert--error">{state.error}</p>}
      {state.success && (
        <p className="dash-alert dash-alert--success">{state.success}</p>
      )}

      <div className="dash-actions">
        <button type="submit" className="dash-btn dash-btn--primary" disabled={pending}>
          {pending ? 'Αποθήκευση…' : post ? 'Ενημέρωση άρθρου' : 'Αποθήκευση άρθρου'}
        </button>
      </div>
    </form>
  );
}