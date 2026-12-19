'use client';

import { useActionState, useState, type ChangeEvent } from 'react';
import { Upload, User } from 'lucide-react';
import { updateProfileAction, type ActionState } from '@/app/dashboard/actions';
import type { SiteProfile } from '@/lib/profile';

const initialState: ActionState = {};

export function AccountProfileForm({
  profile,
  email,
}: {
  profile: SiteProfile;
  email: string;
}) {
  const [state, formAction, pending] = useActionState(
    updateProfileAction,
    initialState
  );
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    profile.avatar_url
  );
  const [removeAvatar, setRemoveAvatar] = useState(false);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setRemoveAvatar(false);
    setPreviewUrl(URL.createObjectURL(file));
  }

  function handleRemoveAvatar() {
    setPreviewUrl(null);
    setRemoveAvatar(true);
  }

  return (
    <form action={formAction} className="dash-form dash-panel">
      <input
        type="hidden"
        name="existing_avatar_url"
        value={profile.avatar_url ?? ''}
      />
      {removeAvatar && <input type="hidden" name="remove_avatar" value="on" />}

      <div className="dash-avatar-row">
        <div className="dash-avatar-preview">
          {previewUrl ? (
            <img src={previewUrl} alt={profile.full_name} />
          ) : (
            <User size={28} strokeWidth={1.5} aria-hidden="true" />
          )}
        </div>

        <div className="dash-avatar-actions">
          <label className="dash-btn">
            <Upload size={15} />
            <span>Αλλαγή φωτογραφίας</span>
            <input
              type="file"
              name="avatar"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              hidden
            />
          </label>
          {previewUrl && (
            <button
              type="button"
              className="dash-btn dash-btn--ghost-inline"
              onClick={handleRemoveAvatar}
            >
              Αφαίρεση
            </button>
          )}
          <span className="dash-muted">JPG, PNG ή WebP έως 3MB.</span>
        </div>
      </div>

      <div className="dash-grid-2">
        <label className="dash-field">
          <span>Ονοματεπώνυμο *</span>
          <input
            name="full_name"
            defaultValue={profile.full_name}
            required
          />
        </label>

        <label className="dash-field">
          <span>Email (μόνο ανάγνωση)</span>
          <input value={email} disabled readOnly />
        </label>
      </div>

      <div className="dash-grid-2">
        <label className="dash-field">
          <span>Τίτλος / Ιδιότητα *</span>
          <input name="title" defaultValue={profile.title} required />
        </label>

        <label className="dash-field">
          <span>Τηλέφωνο (προαιρετικό)</span>
          <input name="phone" defaultValue={profile.phone ?? ''} />
        </label>
      </div>

      <label className="dash-field">
        <span>Πόλη / Τοποθεσία (προαιρετικό)</span>
        <input name="location" defaultValue={profile.location ?? ''} />
      </label>

      <label className="dash-field">
        <span>Σύντομο βιογραφικό (εμφανίζεται στα άρθρα) *</span>
        <textarea
          name="bio"
          rows={4}
          defaultValue={profile.bio}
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
          {pending ? 'Αποθήκευση…' : 'Αποθήκευση αλλαγών'}
        </button>
      </div>
    </form>
  );
}