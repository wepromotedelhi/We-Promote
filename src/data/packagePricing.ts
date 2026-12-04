export interface VariantPriceEntry {
  packageId: string;
  packageTitle: string;
  variantId: string;
  variantLabel: string;
  price: number;
}

export const MERCHANT_UPI_ID = 'chhayainfo@ptaxis';
export const MERCHANT_UPI_NAME = 'WePromote';

export const AUTHORITATIVE_VARIANT_PRICES: Record<string, VariantPriceEntry> = {
  'ig-views-1k': {
    packageId: 'ig-views-reels',
    packageTitle: 'Instagram Views Videos | Reels | IGTV',
    variantId: 'ig-views-1k',
    variantLabel: '2,500 Reels Views',
    price: 50,
  },
  'ig-views-25k': {
    packageId: 'ig-views-reels',
    packageTitle: 'Instagram Views Videos | Reels | IGTV',
    variantId: 'ig-views-25k',
    variantLabel: '25,000 Reels Views',
    price: 429,
  },
  'ig-views-100k': {
    packageId: 'ig-views-reels',
    packageTitle: 'Instagram Views Videos | Reels | IGTV',
    variantId: 'ig-views-100k',
    variantLabel: '100,000 Reels Views',
    price: 1450,
  },
  'ig-views-300k': {
    packageId: 'ig-views-reels',
    packageTitle: 'Instagram Views Videos | Reels | IGTV',
    variantId: 'ig-views-300k',
    variantLabel: '300,000 Reels Views',
    price: 3500,
  },
  'ig-likes-500': {
    packageId: 'ig-likes-reels',
    packageTitle: 'Instagram Likes Videos | Reels | IGTV',
    variantId: 'ig-likes-500',
    variantLabel: '500 Post & Reel Likes',
    price: 60,
  },
  'ig-likes-2k': {
    packageId: 'ig-likes-reels',
    packageTitle: 'Instagram Likes Videos | Reels | IGTV',
    variantId: 'ig-likes-2k',
    variantLabel: '2,000 Post & Reel Likes',
    price: 210,
  },
  'ig-likes-5k': {
    packageId: 'ig-likes-reels',
    packageTitle: 'Instagram Likes Videos | Reels | IGTV',
    variantId: 'ig-likes-5k',
    variantLabel: '5,000 Post & Reel Likes',
    price: 500,
  },
  'ig-fol-500': {
    packageId: 'ig-followers-pack',
    packageTitle: 'Instagram Followers Package',
    variantId: 'ig-fol-500',
    variantLabel: '500 Followers Starter',
    price: 200,
  },
  'ig-fol-2500': {
    packageId: 'ig-followers-pack',
    packageTitle: 'Instagram Followers Package',
    variantId: 'ig-fol-2500',
    variantLabel: '2,500 Followers Growth',
    price: 950,
  },
  'ig-fol-10k': {
    packageId: 'ig-followers-pack',
    packageTitle: 'Instagram Followers Package',
    variantId: 'ig-fol-10k',
    variantLabel: '10,000 Followers Authority',
    price: 3200,
  },
  'ig-fol-20k': {
    packageId: 'ig-followers-pack',
    packageTitle: 'Instagram Followers Package',
    variantId: 'ig-fol-20k',
    variantLabel: '20,000 Followers Scale',
    price: 5000,
  },
  'yt-views-1k': {
    packageId: 'yt-views-pack',
    packageTitle: 'YouTube Views Package',
    variantId: 'yt-views-1k',
    variantLabel: '1,000 High-Retention Views',
    price: 350,
  },
  'yt-views-3k': {
    packageId: 'yt-views-pack',
    packageTitle: 'YouTube Views Package',
    variantId: 'yt-views-3k',
    variantLabel: '3,000 High-Retention Views',
    price: 790,
  },
  'yt-views-5k': {
    packageId: 'yt-views-pack',
    packageTitle: 'YouTube Views Package',
    variantId: 'yt-views-5k',
    variantLabel: '5,000 High-Retention Views',
    price: 1260,
  },
  'yt-sub-250': {
    packageId: 'yt-sub-pack',
    packageTitle: 'YouTube Subscriber Package',
    variantId: 'yt-sub-250',
    variantLabel: '250 Channel Subscribers',
    price: 495,
  },
  'yt-sub-500': {
    packageId: 'yt-sub-pack',
    packageTitle: 'YouTube Subscriber Package',
    variantId: 'yt-sub-500',
    variantLabel: '500 Channel Subscribers',
    price: 990,
  },
  'yt-sub-1k': {
    packageId: 'yt-sub-pack',
    packageTitle: 'YouTube Subscriber Package',
    variantId: 'yt-sub-1k',
    variantLabel: '1,000+ Monetization Tier',
    price: 2950,
  },
  'ad-500': {
    packageId: 'ad-credits-pack',
    packageTitle: 'AD Credits Package',
    variantId: 'ad-500',
    variantLabel: '₹500 Starter Ad Credit',
    price: 500,
  },
  'ad-2000': {
    packageId: 'ad-credits-pack',
    packageTitle: 'AD Credits Package',
    variantId: 'ad-2000',
    variantLabel: '₹2,000 Growth Ad Credit',
    price: 2000,
  },
  'ad-5000': {
    packageId: 'ad-credits-pack',
    packageTitle: 'AD Credits Package',
    variantId: 'ad-5000',
    variantLabel: '₹5,000 Scale Ad Credit',
    price: 5000,
  },
  'wa-story-std': {
    packageId: 'whatsapp-story-promo',
    packageTitle: 'WhatsApp Story Promotion',
    variantId: 'wa-story-std',
    variantLabel: 'Standard Story Broadcast (24h)',
    price: 750,
  },
  'g-rev-5': {
    packageId: 'google-reviews-pack',
    packageTitle: 'Google Reviews Package',
    variantId: 'g-rev-5',
    variantLabel: '5 Verified Local Reviews',
    price: 1000,
  },
  'g-rev-12': {
    packageId: 'google-reviews-pack',
    packageTitle: 'Google Reviews Package',
    variantId: 'g-rev-12',
    variantLabel: '12 Verified Local Reviews',
    price: 2100,
  },
  'g-rev-25': {
    packageId: 'google-reviews-pack',
    packageTitle: 'Google Reviews Package',
    variantId: 'g-rev-25',
    variantLabel: '25 Verified Local Reviews',
    price: 3500,
  },
  'mkt-rev-starter': {
    packageId: 'marketplace-realtime-reviews',
    packageTitle: 'Real Time Reviews For Marketplaces',
    variantId: 'mkt-rev-starter',
    variantLabel: 'Starter Marketplace Pack (5 Reviews)',
    price: 1000,
  },
  'mkt-rev-pro': {
    packageId: 'marketplace-realtime-reviews',
    packageTitle: 'Real Time Reviews For Marketplaces',
    variantId: 'mkt-rev-pro',
    variantLabel: 'Pro Marketplace Pack (12 Reviews)',
    price: 2200,
  },
  'mkt-rev-scale': {
    packageId: 'marketplace-realtime-reviews',
    packageTitle: 'Real Time Reviews For Marketplaces',
    variantId: 'mkt-rev-scale',
    variantLabel: 'Scale Marketplace Pack (20 Reviews)',
    price: 3500,
  },
  'fest-10': {
    packageId: 'social-festive-pack',
    packageTitle: 'Social Media Festive Package',
    variantId: 'fest-10',
    variantLabel: '10 Festive Creatives Pack',
    price: 3000,
  },
  'fest-30': {
    packageId: 'social-festive-pack',
    packageTitle: 'Social Media Festive Package',
    variantId: 'fest-30',
    variantLabel: '30 Creatives + 4 Reels',
    price: 9500,
  },
  'fest-annual': {
    packageId: 'social-festive-pack',
    packageTitle: 'Social Media Festive Package',
    variantId: 'fest-annual',
    variantLabel: 'Annual All-Festival Suite',
    price: 24000,
  },
  'li-create-full': {
    packageId: 'linkedin-account-creation',
    packageTitle: 'LinkedIn Account Creation',
    variantId: 'li-create-full',
    variantLabel: 'Complete Executive & Company Setup',
    price: 5000,
  },
  'g-fix-full': {
    packageId: 'google-listing-correction',
    packageTitle: 'Google Listing / Correction Package',
    variantId: 'g-fix-full',
    variantLabel: 'Full Listing Setup & Correction',
    price: 5000,
  },
  'wa-biz-setup': {
    packageId: 'whatsapp-business-creation',
    packageTitle: 'WhatsApp Business Account Creation',
    variantId: 'wa-biz-setup',
    variantLabel: 'Complete Business & Catalog Setup',
    price: 5000,
  },
  'g-manage-mo': {
    packageId: 'google-account-manage',
    packageTitle: 'Google Account Manage Package',
    variantId: 'g-manage-mo',
    variantLabel: '1-Month Active Management',
    price: 5000,
  },
  'web-basic-5p': {
    packageId: 'basic-website-design',
    packageTitle: 'Basic Website Design Package',
    variantId: 'web-basic-5p',
    variantLabel: '5-Page Business Website',
    price: 5999,
  },
  'wa-mkt-std': {
    packageId: 'whatsapp-marketing',
    packageTitle: 'WhatsApp Marketing',
    variantId: 'wa-mkt-std',
    variantLabel: 'Full WhatsApp Campaign Blast',
    price: 6000,
  },
  'wa-vid-ai': {
    packageId: 'whatsapp-promo-video-ai',
    packageTitle: 'WhatsApp Promo Video (AI Voice)',
    variantId: 'wa-vid-ai',
    variantLabel: '45s Vertical Promo + AI Voiceover',
    price: 7000,
  },
  'cat-16p': {
    packageId: 'catalog-design',
    packageTitle: 'Catalog Design',
    variantId: 'cat-16p',
    variantLabel: 'Up to 16 Pages Digital Catalog',
    price: 7000,
  },
  'cat-40p': {
    packageId: 'catalog-design',
    packageTitle: 'Catalog Design',
    variantId: 'cat-40p',
    variantLabel: 'Up to 40 Pages Master Catalog',
    price: 15000,
  },
  'sm-starter': {
    packageId: 'social-media-starter',
    packageTitle: 'Social Media Starter Package',
    variantId: 'sm-starter',
    variantLabel: 'Starter (12 Posts + 2 Reels/mo)',
    price: 7500,
  },
  'sm-growth': {
    packageId: 'social-media-starter',
    packageTitle: 'Social Media Starter Package',
    variantId: 'sm-growth',
    variantLabel: 'Growth (20 Posts + 8 Reels/mo)',
    price: 25000,
  },
  'sm-enterprise': {
    packageId: 'social-media-starter',
    packageTitle: 'Social Media Starter Package',
    variantId: 'sm-enterprise',
    variantLabel: 'Full Agency Retainer (Daily Content)',
    price: 75000,
  },
  'gfx-15': {
    packageId: 'graphics-design-social',
    packageTitle: 'Graphics Design For Social Media',
    variantId: 'gfx-15',
    variantLabel: '15 Custom Branded Creatives',
    price: 7500,
  },
  'li-manage-mo': {
    packageId: 'linkedin-account-management',
    packageTitle: 'LinkedIn Account Management',
    variantId: 'li-manage-mo',
    variantLabel: 'Monthly B2B Founder Management',
    price: 7500,
  },
  'seo-local-city': {
    packageId: 'local-seo-growth',
    packageTitle: 'Local SEO & Map Pack Ranking',
    variantId: 'seo-local-city',
    variantLabel: 'Single City Local SEO',
    price: 4500,
  },
  'seo-multi-city': {
    packageId: 'local-seo-growth',
    packageTitle: 'Local SEO & Map Pack Ranking',
    variantId: 'seo-multi-city',
    variantLabel: 'Multi-Location NCR / Pan-India SEO',
    price: 14500,
  },
  'seo-audit-fix': {
    packageId: 'technical-onpage-seo',
    packageTitle: 'Technical & On-Page SEO Audit',
    variantId: 'seo-audit-fix',
    variantLabel: 'Complete Audit + Implementation',
    price: 6500,
  },
  'ecom-std': {
    packageId: 'ecommerce-website-design',
    packageTitle: 'E-Commerce Website Design Package',
    variantId: 'ecom-std',
    variantLabel: 'Standard Store (Up to 50 Products)',
    price: 12999,
  },
  'ecom-pro': {
    packageId: 'ecommerce-website-design',
    packageTitle: 'E-Commerce Website Design Package',
    variantId: 'ecom-pro',
    variantLabel: 'Custom Brand Store (Unlimited SKUs)',
    price: 34999,
  },
  'perf-ads-single': {
    packageId: 'meta-google-performance-ads',
    packageTitle: 'Meta & Google Performance Ads Setup',
    variantId: 'perf-ads-single',
    variantLabel: 'Single Platform Campaign Setup',
    price: 8500,
  },
  'perf-ads-dual': {
    packageId: 'meta-google-performance-ads',
    packageTitle: 'Meta & Google Performance Ads Setup',
    variantId: 'perf-ads-dual',
    variantLabel: 'Meta + Google Dual Funnel Management',
    price: 22000,
  },
  'wp-redesign-fix': {
    packageId: 'wordpress-speed-maintenance',
    packageTitle: 'WordPress & Elementor Redesign + Speed',
    variantId: 'wp-redesign-fix',
    variantLabel: 'Complete Redesign + Speed + SMTP',
    price: 8999,
  },
  'mkt-aplus-5': {
    packageId: 'marketplace-onboarding-aplus',
    packageTitle: 'Amazon & Flipkart Listing + A+ Content',
    variantId: 'mkt-aplus-5',
    variantLabel: '5 SKUs Optimization + Graphics',
    price: 4500,
  },
  'mkt-aplus-15': {
    packageId: 'marketplace-onboarding-aplus',
    packageTitle: 'Amazon & Flipkart Listing + A+ Content',
    variantId: 'mkt-aplus-15',
    variantLabel: '15 SKUs Full Storefront + A+ Modules',
    price: 12000,
  },
};

export function computeServerOrderTotals(
  items: Array<{ packageId: string; variantId: string; quantity: number }>,
  couponCode?: string | null
): {
  ok: true;
  subtotal: number;
  discountApplied: number;
  payableAmount: number;
  normalizedItems: Array<{
    packageId: string;
    packageTitle: string;
    variantId: string;
    variantLabel: string;
    unitPrice: number;
    quantity: number;
  }>;
} | { ok: false; error: string } {
  if (!Array.isArray(items) || items.length === 0 || items.length > 30) {
    return { ok: false, error: 'Cart must contain between 1 and 30 line items.' };
  }

  let subtotal = 0;
  const normalizedItems: Array<{
    packageId: string;
    packageTitle: string;
    variantId: string;
    variantLabel: string;
    unitPrice: number;
    quantity: number;
  }> = [];

  for (const item of items) {
    const qty = Number(item.quantity);
    if (!Number.isInteger(qty) || qty < 1 || qty > 50) {
      return { ok: false, error: 'Invalid item quantity.' };
    }
    const catalogEntry = AUTHORITATIVE_VARIANT_PRICES[String(item.variantId || '')];
    if (!catalogEntry || catalogEntry.packageId !== item.packageId) {
      return { ok: false, error: 'Unknown package tier in order.' };
    }
    subtotal += catalogEntry.price * qty;
    normalizedItems.push({
      packageId: catalogEntry.packageId,
      packageTitle: catalogEntry.packageTitle,
      variantId: catalogEntry.variantId,
      variantLabel: catalogEntry.variantLabel,
      unitPrice: catalogEntry.price,
      quantity: qty,
    });
  }

  const normalizedCoupon = typeof couponCode === 'string' ? couponCode.trim().toUpperCase() : '';
  const discountRate = normalizedCoupon === 'FIRST100' ? 0.1 : 0;
  const discountApplied = Number((subtotal * discountRate).toFixed(2));
  const payableAmount = Number(Math.max(0, subtotal - discountApplied).toFixed(2));

  return {
    ok: true,
    subtotal: Number(subtotal.toFixed(2)),
    discountApplied,
    payableAmount,
    normalizedItems,
  };
}
