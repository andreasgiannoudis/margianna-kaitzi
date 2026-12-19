'use client';

import { useActionState, useState, type ChangeEvent } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { upsertPostAction, type ActionState } from '@/app/dashboard/actions';
import type { Post } from '@/lib/posts';

const initialState: ActionState = {};

export function PostEditorForm({ post }: { post?: Post | null }) {
  const [state, formAction, pending] = useActionState(
    upsertPostAction,
    initialState
  );
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    post?.cover_image_url ?? null
  );
  const [removeCover, setRemoveCover] = useState(false);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setRemoveCover(false);
    setPreviewUrl(URL.createObjectURL(file));
  }

  function handleRemoveCover() {
    setPreviewUrl(null);
    setRemoveCover(true);
  }

  return (
    <form action={formAction} className="dash-form">
      {post?.id && <input type="hidden" name="id" value={post.id} />}
      <input
        type="hidden"
        name="existing_cover_image_url"
        value={post?.cover_image_url ?? ''}
      />
      {removeCover && <input type="hidden" name="remove_cover" value="on" />}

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

      <div className="dash-field">
        <span>Εικόνα εξωφύλλου</span>

        <div className="dash-cover-upload">
          {previewUrl && (
            <div className="dash-cover-preview">
              <img src={previewUrl} alt={post?.title ?? 'Προεπισκόπηση εξωφύλλου'} />
            </div>
          )}

          <div className="dash-avatar-actions">
            <label className="dash-btn">
              <ImagePlus size={15} />
              <span>{previewUrl ? 'Αλλαγή εικόνας' : 'Μεταφόρτωση εικόνας'}</span>
              <input
                type="file"
                name="cover_image"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                hidden
              />
            </label>

            {previewUrl && (
              <button
                type="button"
                className="dash-btn dash-btn--ghost-inline"
                onClick={handleRemoveCover}
              >
                <X size={15} />
                <span>Αφαίρεση</span>
              </button>
            )}

            <span className="dash-muted">JPG, PNG ή WebP έως 5MB.</span>
          </div>
        </div>
      </div>

      <label className="dash-field">
        <span>Περίληψη (Excerpt) *</span>
        <textarea
          name="excerpt"
          rows={3}
          defaultValue={post?.excerpt ?? ''}
          required
        />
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

      {state.error && (
        <p className="dash-alert dash-alert--error">{state.error}</p>
      )}
      {state.success && (
        <p className="dash-alert dash-alert--success">{state.success}</p>
      )}

      <div className="dash-actions">
        <button
          type="submit"
          className="dash-btn dash-btn--primary"
          disabled={pending}
        >
          {pending
            ? 'Αποθήκευση…'
            : post
              ? 'Ενημέρωση άρθρου'
              : 'Αποθήκευση άρθρου'}
        </button>
      </div>
    </form>
  );
}