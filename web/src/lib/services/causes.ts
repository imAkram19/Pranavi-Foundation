import { createClient } from '@/lib/supabase/server';

export type Cause = {
    id: string;
    title: string;
    slug: string;
    description: string;
    short_description: string | null;
    image_url: string | null;
    category: { name: string; slug: string } | null;
    target_amount: number | null;
    raised_amount: number;
    min_donation_amount: number;
    is_featured: boolean;
};

export async function getCauses() {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('causes')
        .select(`
      *,
      category:categories(name, slug)
    `)
        .eq('is_active', true)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching causes:', error);
        return [];
    }

    return data as Cause[];
}

export async function getFeaturedCauses() {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('causes')
        .select(`
      *,
      category:categories(name, slug)
    `)
        .eq('is_active', true)
        .eq('is_featured', true)
        .limit(4);

    if (error) return [];
    return data as Cause[];
}

export async function getCauseBySlug(slug: string) {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('causes')
        .select(`
      *,
      category:categories(name, slug)
    `)
        .eq('slug', slug)
        .single();

    if (error) return null;
    return data as Cause;
}
