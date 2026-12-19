interface ProcessImageOptions {
  file: File;
  bucket: 'avatars' | 'blog-covers';
  folder: string;
  slug: string;
}

export async function uploadCompressedWebpViaEdge({
  file,
  bucket,
  folder,
  slug,
}: ProcessImageOptions): Promise<{ publicUrl: string }> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const edgeSecret = process.env.EDGE_IMAGE_SECRET;

  if (!supabaseUrl) {
    throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL');
  }

  const body = new FormData();
  body.set('file', file);
  body.set('bucket', bucket);
  body.set('folder', folder);
  body.set('slug', slug);

  const headers: HeadersInit = {};
  if (edgeSecret) {
    headers['x-edge-secret'] = edgeSecret;
  }

  const res = await fetch(`${supabaseUrl}/functions/v1/process-image`, {
    method: 'POST',
    headers,
    body,
  });

  const payload = (await res.json().catch(() => ({}))) as {
    publicUrl?: string;
    error?: string;
  };

  if (!res.ok || !payload.publicUrl) {
    throw new Error(
      payload.error || 'Αποτυχία μεταφόρτωσης επεξεργασμένης εικόνας.'
    );
  }

  return { publicUrl: payload.publicUrl };
}