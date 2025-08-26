import { MarketplaceService } from '$lib/services';
import type { PageServerLoad } from './$types';
import { getSellerNotifications, type SellerNotification } from '$lib/repositories/seller-notification.repository';

export const load: PageServerLoad = async ({ parent, locals: { supabase } }) => {
  const { data: { user: sessionUser } } = await supabase.auth.getUser();
  if (!sessionUser) {
    return { purchases: [], applications: [], error: 'You must be logged in to view notifications.' };
  }

  const marketplaceService = (supabase: any) => new MarketplaceService(supabase);

  try {
    	const allNotifications = await getSellerNotifications(supabase, sessionUser.id);

	// Filter notifications by type and extract the data payload
	const purchases = allNotifications
		.filter((notification: SellerNotification) => notification.type === 'product_purchase');

	const applications = allNotifications
		.filter((notification: SellerNotification) => notification.type === 'job_application');

	return { notifications: allNotifications, purchases, applications };
    return { purchases, applications };
  } catch (error: any) {
    return { purchases: [], applications: [], error: error.message };
  }
};
