import { MarketplaceService } from '$lib/services';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url, locals: { supabase } }) => {
  const marketplaceService = (supabase: any) => new MarketplaceService(supabase);

  const searchTerm = url.searchParams.get('search') || undefined;
  const maxPriceParam = url.searchParams.get('maxPrice');
  const maxPrice = maxPriceParam ? Number(maxPriceParam) : undefined;

  try {
    const products = await marketplaceService(supabase).getAvailableProducts(searchTerm, maxPrice);
    return { products };
  } catch (error: any) {
    return { products: [], error: error.message };
  }
};