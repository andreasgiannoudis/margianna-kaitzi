import { unstable_cache } from 'next/cache';
import { createSupabaseAdminClient } from '@/lib/supabase/server';

export interface SiteProfile {
  id: number;
  full_name: string;
  title: string;
  bio: string;
  avatar_url: string | null;
  phone: string | null;
  location: string | null;
  updated_at: string;
}

const DEFAULT_PROFILE: SiteProfile = {
  id: 1,
  full_name: 'Δρ. Μαρία-Ιωάννα Καϊτζή',
  title: 'Κλινική Ψυχολόγος – Ψυχοθεραπεύτρια',
  bio: 'Διαδικτυακές συνεδρίες ψυχοθεραπείας για ενήλικες με σεβασμό, επιστημονική τεκμηρίωση και εχεμύθεια.',
  avatar_url: null,
  phone: null,
  location: null,
  updated_at: new Date(0).toISOString(),
};

export const getSiteProfile = unstable_cache(
  async (): Promise<SiteProfile> => {
    const adminDb = createSupabaseAdminClient();
    const { data, error } = await adminDb
      .from('site_profile')
      .select('id, full_name, title, bio, avatar_url, phone, location, updated_at')
      .eq('id', 1)
      .maybeSingle();

    if (error || !data) return DEFAULT_PROFILE;
    return data as SiteProfile;
  },
  ['site-profile'],
  { tags: ['site-profile'] }
);