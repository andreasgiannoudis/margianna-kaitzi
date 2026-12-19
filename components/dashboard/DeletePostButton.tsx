'use client';

import { useTransition } from 'react';
import { Trash2 } from 'lucide-react';
import { deletePostAction } from '@/app/dashboard/actions';

export function DeletePostButton({
  id,
  slug,
  title,
}: {
  id: string;
  slug: string;
  title: string;
}) {
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    const confirmed = window.confirm(
      `Σίγουρα θέλετε να διαγράψετε το άρθρο «${title}»; Αυτή η ενέργεια δεν αναιρείται.`
    );
    if (!confirmed) return;

    startTransition(async () => {
      const formData = new FormData();
      formData.set('id', id);
      formData.set('slug', slug);
      await deletePostAction(formData);
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      className="dash-icon-btn dash-icon-btn--danger"
      title="Διαγραφή"
      aria-label={`Διαγραφή άρθρου ${title}`}
    >
      <Trash2 size={15} />
    </button>
  );
}