'use server';

import { revalidatePath, revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { createSupabaseAdminClient, createSupabaseServerClient } from '@/lib/supabase/server';
import { isAdminEmail, requireAdminUser } from '@/lib/auth/admin';
import { uploadCompressedWebpViaEdge } from '@/lib/media/process-image';

export interface ActionState {
  error?: string;
  success?: string;
}

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export async function loginAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');

  if (!email || !password) {
    return { error: 'Συμπληρώστε email και κωδικό πρόσβασης.' };
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    return { error: 'Μη έγκυρα στοιχεία σύνδεσης.' };
  }

  if (!isAdminEmail(data.user.email)) {
    await supabase.auth.signOut();
    return { error: 'Αυτός ο λογαριασμός δεν έχει δικαίωμα πρόσβασης.' };
  }

  redirect('/dashboard');
}

export async function logoutAction() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect('/dashboard/login');
}

function slugifyGreekOrLatin(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90);
}

export async function upsertPostAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdminUser();

  const id = String(formData.get('id') ?? '').trim() || null;
  const title = String(formData.get('title') ?? '').trim();
  const category = String(formData.get('category') ?? '').trim();
  const excerpt = String(formData.get('excerpt') ?? '').trim();
  const content = String(formData.get('content') ?? '').trim();
  const existingCoverUrl =
    String(formData.get('existing_cover_image_url') ?? '').trim() || null;
  const removeCover = formData.get('remove_cover') === 'on';
  const coverFile = formData.get('cover_image') as File | null;
  const status = String(formData.get('status') ?? 'draft'); // 'draft' | 'published'
  const rawSlug = String(formData.get('slug') ?? '').trim();
  const slug = slugifyGreekOrLatin(rawSlug || title);

  if (!title || !category || !excerpt || !content || !slug) {
    return { error: 'Συμπληρώστε όλα τα υποχρεωτικά πεδία.' };
  }

  let cover_image_url = removeCover ? null : existingCoverUrl;

  if (coverFile && coverFile.size > 0) {
    if (!ALLOWED_IMAGE_TYPES.includes(coverFile.type)) {
      return { error: 'Επιτρέπονται μόνο εικόνες JPG, PNG ή WebP.' };
    }

    if (coverFile.size > 4 * 1024 * 1024) {
      return { error: 'Η εικόνα εξωφύλλου πρέπει να είναι έως 4MB.' };
    }

    try {
      const uploaded = await uploadCompressedWebpViaEdge({
        file: coverFile,
        bucket: 'blog-covers',
        folder: 'covers',
        slug,
      });
      cover_image_url = uploaded.publicUrl;
    } catch (err) {
      return {
        error:
          err instanceof Error
            ? err.message
            : 'Αποτυχία μεταφόρτωσης εικόνας εξωφύλλου.',
      };
    }
  }

  const publishedAt =
    status === 'published' ? new Date().toISOString() : null;

  const payload = {
    title,
    slug,
    category,
    excerpt,
    content,
    cover_image_url,
    published_at: publishedAt,
  };

  const adminDb = createSupabaseAdminClient();
  const { error } = id
    ? await adminDb.from('posts').update(payload).eq('id', id)
    : await adminDb.from('posts').insert(payload);

  if (error) {
    return { error: `Αποτυχία αποθήκευσης: ${error.message}` };
  }

  revalidateTag('blog-posts', 'max');
  revalidateTag(`blog-post-${slug}`, 'max');
  revalidatePath('/blog');
  revalidatePath(`/blog/${slug}`);
  revalidatePath('/dashboard/blog');

  return {
    success:
      status === 'published'
        ? 'Το άρθρο δημοσιεύτηκε.'
        : 'Το πρόχειρο αποθηκεύτηκε.',
  };
}

export async function deletePostAction(formData: FormData) {
  await requireAdminUser();

  const id = String(formData.get('id') ?? '').trim();
  const slug = String(formData.get('slug') ?? '').trim();
  if (!id) return;

  const adminDb = createSupabaseAdminClient();
  await adminDb.from('posts').delete().eq('id', id);

  revalidateTag('blog-posts', 'max');
  if (slug) {
    revalidateTag(`blog-post-${slug}`, 'max');
    revalidatePath(`/blog/${slug}`);
  }
  revalidatePath('/blog');
  revalidatePath('/dashboard/blog');
}

export async function updateProfileAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdminUser();

  const full_name = String(formData.get('full_name') ?? '').trim();
  const title = String(formData.get('title') ?? '').trim();
  const bio = String(formData.get('bio') ?? '').trim();
  const phone = String(formData.get('phone') ?? '').trim() || null;
  const location = String(formData.get('location') ?? '').trim() || null;
  const existingAvatarUrl = String(formData.get('existing_avatar_url') ?? '').trim() || null;
  const removeAvatar = formData.get('remove_avatar') === 'on';
  const avatarFile = formData.get('avatar') as File | null;

  if (!full_name || !title || !bio) {
    return { error: 'Συμπληρώστε όνομα, τίτλο και βιογραφικό.' };
  }

  let avatar_url = removeAvatar ? null : existingAvatarUrl;

  if (avatarFile && avatarFile.size > 0) {
    if (!ALLOWED_IMAGE_TYPES.includes(avatarFile.type)) {
      return { error: 'Επιτρέπονται μόνο εικόνες JPG, PNG ή WebP.' };
    }

    if (avatarFile.size > 2 * 1024 * 1024) {
      return { error: 'Η εικόνα πρέπει να είναι έως 2MB.' };
    }

    try {
      const uploaded = await uploadCompressedWebpViaEdge({
        file: avatarFile,
        bucket: 'avatars',
        folder: 'profile',
        slug: 'avatar',
      });
      avatar_url = uploaded.publicUrl;
    } catch (err) {
      return {
        error:
          err instanceof Error
            ? err.message
            : 'Αποτυχία μεταφόρτωσης εικόνας.',
      };
    }
  }

  const adminDb = createSupabaseAdminClient();
  const { error } = await adminDb
    .from('site_profile')
    .upsert({
      id: 1,
      full_name,
      title,
      bio,
      phone,
      location,
      avatar_url,
      updated_at: new Date().toISOString(),
    });

  if (error) {
    return { error: `Αποτυχία αποθήκευσης προφίλ: ${error.message}` };
  }

  revalidateTag('site-profile', 'max');
  revalidatePath('/dashboard/account');
  revalidatePath('/blog');

  return { success: 'Οι πληροφορίες προφίλ ενημερώθηκαν.' };
}