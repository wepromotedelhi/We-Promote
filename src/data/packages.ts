import imgFestiveCampaign from '../assets/images/festive_creative_campaign_1796377244343.jpg';
import imgGraphicDesign from '../assets/images/graphic_design_social_1796377245481.jpg';
import imgMarketplaceAplus from '../assets/images/marketplace_ecommerce_aplus_1796377246122.jpg';
import imgPaidAds from '../assets/images/paid_ads_performance_1796377245092.jpg';
import imgGoogleGrowth from '../assets/images/pkg_google_growth_1796299200474.jpg';
import imgSocialMedia from '../assets/images/pkg_social_media_1796299200276.jpg';
import imgWebDesign from '../assets/images/pkg_web_design_1796299200844.jpg';
import imgWhatsappPromo from '../assets/images/pkg_whatsapp_promo_1796299201928.jpg';
import imgSampleVideoStudio from '../assets/images/sample_video_production_1796299201499.jpg';
import imgWhatsappBiz from '../assets/images/whatsapp_business_marketing_1796377244531.jpg';
import imgYoutubeGrowth from '../assets/images/youtube_growth_studio_1796377243453.jpg';
import { PackageCategory, ServicePackage } from '../types/store';
import { MERCHANT_UPI_ID, MERCHANT_UPI_NAME } from './packagePricing';

export { MERCHANT_UPI_ID, MERCHANT_UPI_NAME };

export const PACKAGE_CATEGORIES: PackageCategory[] = [
  'All',
  'Social Media',
  'Google Pack',
  'Instagram',
  'Website Design',
  'SEO',
  'Marketplace Review',
  'WhatsApp',
  'Other',
];

export const BRAND_LOGO_URL = '/assets/aistudio/Untitled_Design_-_2026-12-03T195209.659_9aca141d.png';
export const HERO_STUDIO_IMAGE = '/assets/portfolio/agency-workspace.jpg';
export const SAMPLE_VIDEO_IMAGE = '/assets/portfolio/live-event-studio.jpg';

export function buildUpiDeepLink(params: {
  amount: number;
  orderId: string;
  note?: string;
}): string {
  const query = new URLSearchParams({
    pa: MERCHANT_UPI_ID,
    pn: MERCHANT_UPI_NAME,
    tr: params.orderId,
    tn: params.note ?? `WePromote Order ${params.orderId}`,
    am: params.amount.toFixed(2),
    cu: 'INR',
  });
  return `upi://pay?${query.toString()}`;
}

const IMG_SOCIAL = imgSocialMedia;
const IMG_GOOGLE = 'https://wepromote.co.in/wp-content/uploads/2025/08/google-pack.jpg';
const IMG_WHATSAPP = imgWhatsappPromo;

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'ig-views-reels',
    title: 'Instagram Views Videos | Reels | IGTV',
    category: 'Instagram',
    secondaryCategories: ['Social Media'],
    minPrice: 50,
    maxPrice: 3500,
    boughtPastMonth: '4k+ Bought Past Month',
    boughtCountNumeric: 4200,
    ctaLabel: 'View Products',
    shortDescription:
      'High-retention video and Reels distribution engineered to accelerate organic discovery and algorithmic reach.',
    deliverables: [
      'Real-time campaign kick-off within 2 hours',
      'Non-drop delivery pacing across Reels & IGTV',
      'No account password required — link only',
      'Live order completion summary',
    ],
    turnaround: '2 – 24 Hours',
    visualType: 'photo',
    imageSrc: IMG_SOCIAL,
    accentSymbol: 'instagram',
    variants: [
      { id: 'ig-views-1k', label: '2,500 Reels Views', price: 50, deliveryTime: '2–6 Hours', summary: 'Ideal for testing new Reels hooks' },
      { id: 'ig-views-25k', label: '25,000 Reels Views', price: 429, deliveryTime: '6–12 Hours', summary: 'Balanced velocity for brand campaigns' },
      { id: 'ig-views-100k', label: '100,000 Reels Views', price: 1450, deliveryTime: '12–24 Hours', summary: 'High-impact viral distribution pack' },
      { id: 'ig-views-300k', label: '300,000 Reels Views', price: 3500, deliveryTime: '24–48 Hours', summary: 'Full campaign reach across multiple Reels' },
    ],
  },
  {
    id: 'ig-likes-reels',
    title: 'Instagram Likes Videos | Reels | IGTV',
    category: 'Instagram',
    secondaryCategories: ['Social Media'],
    minPrice: 60,
    maxPrice: 500,
    boughtPastMonth: '4k+ Bought Past Month',
    boughtCountNumeric: 4100,
    ctaLabel: 'View Products',
    shortDescription:
      'Consistent engagement signals on your Instagram posts, Reels, and product launches to reinforce social proof.',
    deliverables: [
      'Gradual natural-looking engagement pacing',
      'Supports single posts, carousels, and Reels',
      'Zero login credentials needed',
    ],
    turnaround: '1 – 12 Hours',
    visualType: 'photo',
    imageSrc: '/assets/portfolio/social-growth-engagement.jpg',
    accentSymbol: 'instagram',
    variants: [
      { id: 'ig-likes-500', label: '500 Post & Reel Likes', price: 60, deliveryTime: '1–4 Hours', summary: 'Quick engagement lift for new posts' },
      { id: 'ig-likes-2k', label: '2,000 Post & Reel Likes', price: 210, deliveryTime: '4–8 Hours', summary: 'Steady proof for product announcements' },
      { id: 'ig-likes-5k', label: '5,000 Post & Reel Likes', price: 500, deliveryTime: '6–12 Hours', summary: 'High-volume campaign engagement' },
    ],
  },
  {
    id: 'ig-followers-pack',
    title: 'Instagram Followers Package',
    category: 'Instagram',
    secondaryCategories: ['Social Media'],
    minPrice: 200,
    maxPrice: 5000,
    boughtPastMonth: '1k+ Bought Past Month',
    boughtCountNumeric: 1300,
    ctaLabel: 'View Products',
    shortDescription:
      'Build instant brand credibility on Instagram before running paid Meta ads or influencer collaborations.',
    deliverables: [
      '30-day refill protection guarantee',
      'Clean profile growth without password access',
      'Smooth daily delivery curve',
    ],
    turnaround: '12 – 72 Hours',
    visualType: 'photo',
    imageSrc: '/assets/portfolio/instagram-followers-banner.jpg',
    imageFit: 'contain',
    accentSymbol: 'instagram',
    variants: [
      { id: 'ig-fol-500', label: '500 Followers Starter', price: 200, deliveryTime: '12–24 Hours', summary: 'Foundation credibility for new pages' },
      { id: 'ig-fol-2500', label: '2,500 Followers Growth', price: 950, deliveryTime: '24–48 Hours', summary: 'Recommended for D2C & local businesses' },
      { id: 'ig-fol-10k', label: '10,000 Followers Authority', price: 3200, deliveryTime: '48–72 Hours', summary: 'Milestone authority tier' },
      { id: 'ig-fol-20k', label: '20,000 Followers Scale', price: 5000, deliveryTime: '3–5 Days', summary: 'Flagship brand presence package' },
    ],
  },
  {
    id: 'yt-views-pack',
    title: 'YouTube Views Package',
    category: 'Social Media',
    minPrice: 350,
    maxPrice: 1260,
    boughtPastMonth: '1.5k Bought Past Month',
    boughtCountNumeric: 1500,
    ctaLabel: 'View Products',
    shortDescription:
      'High-retention YouTube video and Shorts views designed to improve watch velocity and search visibility.',
    deliverables: [
      'Supports full-length videos and YouTube Shorts',
      'Safe retention pacing compliant with studio analytics',
      'Link-only order processing',
    ],
    turnaround: '12 – 48 Hours',
    visualType: 'photo',
    imageSrc: '/assets/portfolio/live-event-studio.jpg',
    accentSymbol: 'youtube',
    variants: [
      { id: 'yt-views-1k', label: '1,000 High-Retention Views', price: 350, deliveryTime: '12–24 Hours', summary: 'Kickstart video ranking' },
      { id: 'yt-views-3k', label: '3,000 High-Retention Views', price: 790, deliveryTime: '24–36 Hours', summary: 'Sustained reach for brand explainers' },
      { id: 'yt-views-5k', label: '5,000 High-Retention Views', price: 1260, deliveryTime: '24–48 Hours', summary: 'Full launch acceleration' },
    ],
  },
  {
    id: 'yt-sub-pack',
    title: 'YouTube Subscriber Package',
    category: 'Social Media',
    minPrice: 495,
    maxPrice: 2950,
    boughtPastMonth: '1.5k Bought Past Month',
    boughtCountNumeric: 1500,
    ctaLabel: 'View Products',
    shortDescription:
      'Grow your channel subscriber base to unlock community trust, stronger conversion, and channel authority.',
    deliverables: [
      'Gradual daily delivery to protect channel health',
      '30-day drop protection included',
      'Works for new and established channels',
    ],
    turnaround: '2 – 5 Days',
    visualType: 'photo',
    imageSrc: imgYoutubeGrowth,
    accentSymbol: 'youtube',
    variants: [
      { id: 'yt-sub-250', label: '250 Channel Subscribers', price: 495, deliveryTime: '2–3 Days', summary: 'Starter milestone for new channels' },
      { id: 'yt-sub-500', label: '500 Channel Subscribers', price: 990, deliveryTime: '3–4 Days', summary: 'Steady authority expansion' },
      { id: 'yt-sub-1k', label: '1,000+ Monetization Tier', price: 2950, deliveryTime: '4–6 Days', summary: 'Full 1K subscriber milestone pack' },
    ],
  },
  {
    id: 'ad-credits-pack',
    title: 'AD Credits Package',
    category: 'Google Pack',
    secondaryCategories: ['Other', 'Social Media'],
    minPrice: 500,
    maxPrice: 5000,
    boughtPastMonth: '3k Bought Past Month',
    boughtCountNumeric: 3000,
    ctaLabel: 'View Products',
    shortDescription:
      'Managed paid ad credit top-ups and campaign deployment support across Google Ads and Meta performance campaigns.',
    deliverables: [
      'Transparent ad spend allocation',
      'Audience targeting & bid review included',
      'Spend & impression summary report',
    ],
    turnaround: 'Same Day Setup',
    visualType: 'photo',
    imageSrc: imgGoogleGrowth,
    accentSymbol: 'ads',
    variants: [
      { id: 'ad-500', label: '₹500 Starter Ad Credit', price: 500, deliveryTime: 'Same Day', summary: 'Quick local awareness boost' },
      { id: 'ad-2000', label: '₹2,000 Growth Ad Credit', price: 2000, deliveryTime: 'Same Day', summary: 'Multi-day lead campaign budget' },
      { id: 'ad-5000', label: '₹5,000 Scale Ad Credit', price: 5000, deliveryTime: 'Same Day', summary: 'Full-funnel performance push' },
    ],
  },
  {
    id: 'whatsapp-story-promo',
    title: 'WhatsApp Story Promotion',
    category: 'WhatsApp',
    secondaryCategories: ['Social Media'],
    minPrice: 750,
    boughtPastMonth: '4.5k+ Bought Past Month',
    boughtCountNumeric: 4550,
    ctaLabel: 'Get Started',
    shortDescription:
      'Targeted WhatsApp Status & Story distribution across high-engagement regional networks to drive direct enquiries.',
    deliverables: [
      'Custom Story creative & clickable CTA link',
      '24-hour active status placement across curated lists',
      'Screenshot proof of live story views',
    ],
    turnaround: '24 Hours',
    visualType: 'photo',
    imageSrc: IMG_WHATSAPP,
    accentSymbol: 'whatsapp',
    variants: [
      {
        id: 'wa-story-std',
        label: 'Standard Story Broadcast (24h)',
        price: 750,
        deliveryTime: '24 Hours',
        summary: 'Full 24-hour WhatsApp Story campaign with direct click-to-chat link',
      },
    ],
  },
  {
    id: 'google-reviews-pack',
    title: 'Google Reviews Package',
    category: 'Google Pack',
    secondaryCategories: ['Marketplace Review'],
    minPrice: 1000,
    maxPrice: 3500,
    boughtPastMonth: '4k Bought Past Month',
    boughtCountNumeric: 4000,
    ctaLabel: 'View Products',
    shortDescription:
      'Strengthen your Google Business Profile rating with structured, region-matched customer feedback and keyword context.',
    deliverables: [
      'Custom industry-relevant review drafts',
      'Scheduled daily posting cadence for natural velocity',
      'Local map trust & rating lift',
    ],
    turnaround: '3 – 7 Days',
    visualType: 'photo',
    imageSrc: IMG_GOOGLE,
    accentSymbol: 'google',
    variants: [
      { id: 'g-rev-5', label: '5 Verified Local Reviews', price: 1000, deliveryTime: '3–4 Days', summary: 'Ideal for newly listed local clinics & stores' },
      { id: 'g-rev-12', label: '12 Verified Local Reviews', price: 2100, deliveryTime: '5–6 Days', summary: 'Strong rating lift for competitive areas' },
      { id: 'g-rev-25', label: '25 Verified Local Reviews', price: 3500, deliveryTime: '7–10 Days', summary: 'Dominate neighborhood map pack trust' },
    ],
  },
  {
    id: 'marketplace-realtime-reviews',
    title: 'Real Time Reviews For Marketplaces',
    category: 'Marketplace Review',
    minPrice: 1000,
    maxPrice: 3500,
    boughtPastMonth: '3.5k Bought Past Month',
    boughtCountNumeric: 3500,
    ctaLabel: 'View Products',
    shortDescription:
      'Real-time verified product and seller feedback for Amazon, Flipkart, IndiaMART, Justdial, and vertical marketplaces.',
    deliverables: [
      'Platform-compliant buyer feedback structuring',
      'Keyword-rich product experience highlights',
      'Tracking sheet for every published review',
    ],
    turnaround: '3 – 7 Days',
    visualType: 'photo',
    imageSrc: '/assets/portfolio/ecommerce-store.jpg',
    accentSymbol: 'review',
    variants: [
      { id: 'mkt-rev-starter', label: 'Starter Marketplace Pack (5 Reviews)', price: 1000, deliveryTime: '3–4 Days', summary: 'Launch traction for new SKUs' },
      { id: 'mkt-rev-pro', label: 'Pro Marketplace Pack (12 Reviews)', price: 2200, deliveryTime: '5–6 Days', summary: 'Boost buy-box conversion rate' },
      { id: 'mkt-rev-scale', label: 'Scale Marketplace Pack (20 Reviews)', price: 3500, deliveryTime: '7–10 Days', summary: 'Category-leader social proof' },
    ],
  },
  {
    id: 'social-festive-pack',
    title: 'Social Media Festive Package',
    category: 'Social Media',
    minPrice: 3000,
    maxPrice: 24000,
    boughtPastMonth: '1.2k Bought Past Month',
    boughtCountNumeric: 1200,
    ctaLabel: 'View Products',
    shortDescription:
      'Season-ready branded creatives, Reels templates, and offer posts tailored for Indian festivals and peak shopping seasons.',
    deliverables: [
      'Custom brand-palette festive graphics & captions',
      'Resized formats for Instagram, Facebook & WhatsApp',
      'Priority 48-hour creative turnaround',
    ],
    turnaround: '48 Hours',
    visualType: 'photo',
    imageSrc: imgFestiveCampaign,
    accentSymbol: 'design',
    variants: [
      { id: 'fest-10', label: '10 Festive Creatives Pack', price: 3000, deliveryTime: '2 Days', summary: 'Essential seasonal campaign visuals' },
      { id: 'fest-30', label: '30 Creatives + 4 Reels', price: 9500, deliveryTime: '4 Days', summary: 'Full-month festive calendar' },
      { id: 'fest-annual', label: 'Annual All-Festival Suite', price: 24000, deliveryTime: 'Ongoing', summary: 'Year-round festival & sale creative coverage' },
    ],
  },
  {
    id: 'linkedin-account-creation',
    title: 'LinkedIn Account Creation',
    category: 'Other',
    secondaryCategories: ['Social Media'],
    minPrice: 5000,
    boughtPastMonth: '4.7k+ Bought Past Month',
    boughtCountNumeric: 4700,
    ctaLabel: 'Get Started',
    shortDescription:
      'Complete executive profile or Company Page architecture on LinkedIn with SEO-tuned headlines, banners, and positioning.',
    deliverables: [
      'Custom LinkedIn cover banner & profile framing',
      'Keyword-optimized About & Experience copywriting',
      'Company page setup + initial 5 brand posts',
    ],
    turnaround: '3 – 4 Business Days',
    visualType: 'photo',
    imageSrc: '/assets/portfolio/linkedin-b2b-networking.jpg',
    accentSymbol: 'linkedin',
    variants: [
      { id: 'li-create-full', label: 'Complete Executive & Company Setup', price: 5000, deliveryTime: '3–4 Days', summary: 'End-to-end profile & brand page creation' },
    ],
  },
  {
    id: 'google-listing-correction',
    title: 'Google Listing / Correction Package',
    category: 'Google Pack',
    secondaryCategories: ['SEO'],
    minPrice: 5000,
    boughtPastMonth: '3.5k Bought Past Month',
    boughtCountNumeric: 3500,
    ctaLabel: 'Get Started',
    shortDescription:
      'Fix suspended, duplicate, or unverified Google Business Profiles and optimize categories, NAP citations, and map pins.',
    deliverables: [
      'Listing verification & reinstatement assistance',
      'Category, service area & attribute optimization',
      'Duplicate pin cleanup & photo geotagging',
    ],
    turnaround: '3 – 7 Business Days',
    visualType: 'photo',
    imageSrc: IMG_GOOGLE,
    accentSymbol: 'google',
    variants: [
      { id: 'g-fix-full', label: 'Full Listing Setup & Correction', price: 5000, deliveryTime: '3–7 Days', summary: 'Verification, map pin fix & local optimization' },
    ],
  },
  {
    id: 'whatsapp-business-creation',
    title: 'WhatsApp Business Account Creation',
    category: 'WhatsApp',
    minPrice: 5000,
    boughtPastMonth: '2k Bought Past Month',
    boughtCountNumeric: 2000,
    ctaLabel: 'Get Started',
    shortDescription:
      'Professional WhatsApp Business setup featuring product catalog configuration, automated greeting flows, and quick replies.',
    deliverables: [
      'Business profile verification setup & brand branding',
      'Up to 25 catalog items uploaded with pricing',
      'Automated greeting, away & FAQ quick-reply templates',
    ],
    turnaround: '2 – 3 Business Days',
    visualType: 'photo',
    imageSrc: imgWhatsappBiz,
    accentSymbol: 'whatsapp',
    variants: [
      { id: 'wa-biz-setup', label: 'Complete Business & Catalog Setup', price: 5000, deliveryTime: '2–3 Days', summary: 'Catalog, auto-replies & broadcast readiness' },
    ],
  },
  {
    id: 'google-account-manage',
    title: 'Google Account Manage Package',
    category: 'Google Pack',
    secondaryCategories: ['SEO'],
    minPrice: 5000,
    boughtPastMonth: '2k Bought Past Month',
    boughtCountNumeric: 2000,
    ctaLabel: 'Get Started',
    shortDescription:
      'Monthly management of your Google Business Profile: weekly updates, review responses, offer posts, and insight reporting.',
    deliverables: [
      '8 Google Business updates & offer posts per month',
      'Professional replies to all customer reviews',
      'Monthly call, direction & search keyword report',
    ],
    turnaround: 'Monthly Retainer',
    visualType: 'photo',
    imageSrc: IMG_GOOGLE,
    accentSymbol: 'google',
    variants: [
      { id: 'g-manage-mo', label: '1-Month Active Management', price: 5000, deliveryTime: '30 Days', summary: 'Weekly updates, Q&A & insight tracking' },
    ],
  },
  {
    id: 'basic-website-design',
    title: 'Basic Website Design Package',
    category: 'Website Design',
    minPrice: 5999,
    boughtPastMonth: '400+ Bought Past Month',
    boughtCountNumeric: 420,
    ctaLabel: 'Get Started',
    shortDescription:
      'Fast, mobile-responsive 5-page business website with WhatsApp chat integration, SSL readiness, and lead capture form.',
    deliverables: [
      'Up to 5 custom-designed responsive pages',
      'Click-to-WhatsApp & validated enquiry form',
      'On-page SEO metadata & Google Analytics hookup',
    ],
    turnaround: '5 – 7 Business Days',
    visualType: 'photo',
    imageSrc: '/assets/portfolio/custom-web-dev.jpg',
    accentSymbol: 'web',
    variants: [
      { id: 'web-basic-5p', label: '5-Page Business Website', price: 5999, deliveryTime: '5–7 Days', summary: 'Responsive business site + enquiry form + SEO basics' },
    ],
  },
  {
    id: 'whatsapp-marketing',
    title: 'WhatsApp Marketing',
    category: 'WhatsApp',
    minPrice: 6000,
    boughtPastMonth: '3k Bought Past Month',
    boughtCountNumeric: 3000,
    ctaLabel: 'Get Started',
    shortDescription:
      'Bulk WhatsApp promotional outreach campaigns designed for high open rates, catalog clicks, and direct inbound leads.',
    deliverables: [
      'Campaign copywriting + rich media flyer attachment',
      'Targeted segmented broadcast execution',
      'Delivery & read analytics summary',
    ],
    turnaround: '24 – 48 Hours',
    visualType: 'photo',
    imageSrc: imgWhatsappBiz,
    accentSymbol: 'whatsapp',
    variants: [
      { id: 'wa-mkt-std', label: 'Full WhatsApp Campaign Blast', price: 6000, deliveryTime: '24–48 Hours', summary: 'Creative + targeted bulk WhatsApp campaign' },
    ],
  },
  {
    id: 'whatsapp-promo-video-ai',
    title: 'WhatsApp Promo Video (AI Voice)',
    category: 'WhatsApp',
    secondaryCategories: ['Social Media'],
    minPrice: 7000,
    boughtPastMonth: '4k+ Bought Past Month',
    boughtCountNumeric: 4300,
    ctaLabel: 'Get Started',
    shortDescription:
      'High-converting 45-second vertical promo video with crisp studio AI voiceover, motion typography, and product highlights.',
    deliverables: [
      'Custom scriptwriting in English or Hindi',
      'Studio-grade AI voiceover + background score',
      'Compressed HD MP4 optimized for WhatsApp & Reels',
    ],
    turnaround: '2 – 3 Business Days',
    visualType: 'photo',
    imageSrc: imgSampleVideoStudio,
    accentSymbol: 'whatsapp',
    variants: [
      { id: 'wa-vid-ai', label: '45s Vertical Promo + AI Voiceover', price: 7000, deliveryTime: '2–3 Days', summary: 'Script, AI voiceover, motion edit & WhatsApp export' },
    ],
  },
  {
    id: 'catalog-design',
    title: 'Catalog Design',
    category: 'Other',
    secondaryCategories: ['Website Design', 'WhatsApp'],
    minPrice: 7000,
    maxPrice: 15000,
    boughtPastMonth: '1.2k Bought Past Month',
    boughtCountNumeric: 1200,
    ctaLabel: 'View Products',
    shortDescription:
      'Interactive PDF and print-ready product catalogs structured for wholesale buyers, WhatsApp sharing, and sales teams.',
    deliverables: [
      'Clean product grid, SKU pricing & spec tables',
      'Clickable WhatsApp order links inside PDF',
      'Print-ready CMYK + lightweight web PDF',
    ],
    turnaround: '4 – 6 Business Days',
    visualType: 'photo',
    imageSrc: '/assets/portfolio/creative-desk-setup.jpg',
    accentSymbol: 'design',
    variants: [
      { id: 'cat-16p', label: 'Up to 16 Pages Digital Catalog', price: 7000, deliveryTime: '4 Days', summary: 'Ideal for 30–50 SKUs' },
      { id: 'cat-40p', label: 'Up to 40 Pages Master Catalog', price: 15000, deliveryTime: '6–7 Days', summary: 'Full wholesale & export product catalog' },
    ],
  },
  {
    id: 'social-media-starter',
    title: 'Social Media Starter Package',
    category: 'Social Media',
    minPrice: 7500,
    maxPrice: 75000,
    boughtPastMonth: '2k Bought Past Month',
    boughtCountNumeric: 2000,
    ctaLabel: 'View Products',
    shortDescription:
      'Full-service monthly social media management: content calendar, graphic design, Reels editing, hashtags, and reporting.',
    deliverables: [
      'Dedicated account strategist & content calendar',
      'Custom static creatives, carousels & Reels',
      'Monthly growth & reach analytics report',
    ],
    turnaround: 'Monthly Retainer',
    visualType: 'photo',
    imageSrc: '/assets/portfolio/social-standard-plan.jpg',
    accentSymbol: 'instagram',
    variants: [
      { id: 'sm-starter', label: 'Starter (12 Posts + 2 Reels/mo)', price: 7500, deliveryTime: 'Monthly', summary: 'Consistent monthly presence on 2 platforms' },
      { id: 'sm-growth', label: 'Growth (20 Posts + 8 Reels/mo)', price: 25000, deliveryTime: 'Monthly', summary: 'Active brand scaling + ad creatives' },
      { id: 'sm-enterprise', label: 'Full Agency Retainer (Daily Content)', price: 75000, deliveryTime: 'Monthly', summary: 'Omnichannel production, paid media & shoot direction' },
    ],
  },
  {
    id: 'graphics-design-social',
    title: 'Graphics Design For Social Media',
    category: 'Social Media',
    secondaryCategories: ['Other'],
    minPrice: 7500,
    boughtPastMonth: '4.5k+ Bought Past Month',
    boughtCountNumeric: 4500,
    ctaLabel: 'Get Started',
    shortDescription:
      'Cohesive set of 15 custom-designed social media graphics, product carousels, and story templates aligned to your brand.',
    deliverables: [
      '15 high-resolution branded creatives (1080×1350 & 1080×1920)',
      '2 rounds of typography & layout revisions',
      'Editable source files included',
    ],
    turnaround: '4 – 5 Business Days',
    visualType: 'photo',
    imageSrc: imgGraphicDesign,
    accentSymbol: 'design',
    variants: [
      { id: 'gfx-15', label: '15 Custom Branded Creatives', price: 7500, deliveryTime: '4–5 Days', summary: 'Feed posts, carousels & matching story assets' },
    ],
  },
  {
    id: 'linkedin-account-management',
    title: 'LinkedIn Account Management',
    category: 'Other',
    secondaryCategories: ['Social Media'],
    minPrice: 7500,
    boughtPastMonth: '4.7k+ Bought Past Month',
    boughtCountNumeric: 4750,
    ctaLabel: 'Get Started',
    shortDescription:
      'B2B thought-leadership ghostwriting, industry post design, and targeted connection outreach for founders and sales leaders.',
    deliverables: [
      '12 tailored B2B posts & carousel documents per month',
      'Targeted ICP connection & engagement strategy',
      'Monthly profile views & inbound lead summary',
    ],
    turnaround: 'Monthly Retainer',
    visualType: 'photo',
    imageSrc: '/assets/portfolio/linkedin-brand-identity.jpg',
    accentSymbol: 'linkedin',
    variants: [
      { id: 'li-manage-mo', label: 'Monthly B2B Founder Management', price: 7500, deliveryTime: '30 Days', summary: 'Content, outreach & monthly B2B reporting' },
    ],
  },
  // Extended catalog loaded via Load More or category/search filtering
  {
    id: 'local-seo-growth',
    title: 'Local SEO & Map Pack Ranking',
    category: 'SEO',
    secondaryCategories: ['Google Pack'],
    minPrice: 4500,
    maxPrice: 14500,
    boughtPastMonth: '1.8k Bought Past Month',
    boughtCountNumeric: 1800,
    ctaLabel: 'View Products',
    shortDescription:
      'Rank your storefront or clinic in the top 3 Google Map Pack results with local citations, schema markup, and city keywords.',
    deliverables: [
      'Local keyword research & competitor gap analysis',
      '35+ high-authority Indian business directory citations',
      'Monthly keyword rank & organic call tracking',
    ],
    turnaround: 'Monthly Campaign',
    visualType: 'photo',
    imageSrc: '/assets/portfolio/seo-traffic-growth.jpg',
    accentSymbol: 'seo',
    isExtendedCatalog: true,
    variants: [
      { id: 'seo-local-city', label: 'Single City Local SEO', price: 4500, deliveryTime: '30 Days', summary: 'Dominate neighborhood searches' },
      { id: 'seo-multi-city', label: 'Multi-Location NCR / Pan-India SEO', price: 14500, deliveryTime: '30 Days', summary: 'Multi-branch ranking & backlink authority' },
    ],
  },
  {
    id: 'technical-onpage-seo',
    title: 'Technical & On-Page SEO Audit',
    category: 'SEO',
    minPrice: 6500,
    boughtPastMonth: '950+ Bought Past Month',
    boughtCountNumeric: 950,
    ctaLabel: 'Get Started',
    shortDescription:
      'Comprehensive Core Web Vitals optimization, meta architecture, XML sitemap cleanup, and schema implementation for WordPress & custom sites.',
    deliverables: [
      'Full 50-point technical crawl & error remediation',
      'Title, H1–H3 & JSON-LD schema implementation',
      'Page speed & mobile usability optimization',
    ],
    turnaround: '4 – 6 Business Days',
    visualType: 'photo',
    imageSrc: '/assets/portfolio/seo-onpage-citations.jpg',
    accentSymbol: 'seo',
    isExtendedCatalog: true,
    variants: [
      { id: 'seo-audit-fix', label: 'Complete Audit + Implementation', price: 6500, deliveryTime: '4–6 Days', summary: 'Technical fixes + on-page metadata rewrite' },
    ],
  },
  {
    id: 'ecommerce-website-design',
    title: 'E-Commerce Website Design Package',
    category: 'Website Design',
    minPrice: 12999,
    maxPrice: 34999,
    boughtPastMonth: '600+ Bought Past Month',
    boughtCountNumeric: 600,
    ctaLabel: 'View Products',
    shortDescription:
      'Conversion-focused online store with Direct UPI checkout, product variations, coupon engine, and shipping integration.',
    deliverables: [
      'Mobile-first product catalog & checkout flow',
      'UPI / Card payment gateway & coupon integration',
      'Order dashboard & team training handover',
    ],
    turnaround: '10 – 14 Business Days',
    visualType: 'photo',
    imageSrc: '/assets/portfolio/ecommerce-checkout.jpg',
    accentSymbol: 'web',
    isExtendedCatalog: true,
    variants: [
      { id: 'ecom-std', label: 'Standard Store (Up to 50 Products)', price: 12999, deliveryTime: '10 Days', summary: 'Complete storefront + payment gateway' },
      { id: 'ecom-pro', label: 'Custom Brand Store (Unlimited SKUs)', price: 34999, deliveryTime: '14–18 Days', summary: 'Custom UI, shipping automation & speed tuning' },
    ],
  },
  {
    id: 'meta-google-performance-ads',
    title: 'Meta & Google Performance Ads Setup',
    category: 'Google Pack',
    secondaryCategories: ['Social Media', 'Other'],
    minPrice: 8500,
    maxPrice: 22000,
    boughtPastMonth: '1.4k Bought Past Month',
    boughtCountNumeric: 1400,
    ctaLabel: 'View Products',
    shortDescription:
      'Full-funnel Meta Lead Forms, WhatsApp Click-to-Chat ads, and Google Search campaigns built for measurable ROAS.',
    deliverables: [
      'Pixel, Conversion API & GA4 event setup',
      'Ad copywriting + 6 high-CTR static & reel variants',
      'Weekly CPA optimization & ROI report',
    ],
    turnaround: '3 – 5 Business Days',
    visualType: 'photo',
    imageSrc: imgPaidAds,
    accentSymbol: 'ads',
    isExtendedCatalog: true,
    variants: [
      { id: 'perf-ads-single', label: 'Single Platform Campaign Setup', price: 8500, deliveryTime: '3 Days', summary: 'Either Meta Ads or Google Search Ads' },
      { id: 'perf-ads-dual', label: 'Meta + Google Dual Funnel Management', price: 22000, deliveryTime: '30 Days', summary: 'Full month active management across both channels' },
    ],
  },
  {
    id: 'wordpress-speed-maintenance',
    title: 'WordPress & Elementor Redesign + Speed',
    category: 'Website Design',
    secondaryCategories: ['SEO'],
    minPrice: 8999,
    boughtPastMonth: '750+ Bought Past Month',
    boughtCountNumeric: 750,
    ctaLabel: 'Get Started',
    shortDescription:
      'Modernize slow WordPress or Elementor sites with clean UI, Core Web Vitals caching, security hardening, and SMTP mail setup.',
    deliverables: [
      'Elementor layout cleanup & mobile responsiveness fix',
      'WP Mail SMTP, SSL & malware protection setup',
      'Image compression & sub-2s load optimization',
    ],
    turnaround: '4 – 6 Business Days',
    visualType: 'photo',
    imageSrc: imgWebDesign,
    accentSymbol: 'web',
    isExtendedCatalog: true,
    variants: [
      { id: 'wp-redesign-fix', label: 'Complete Redesign + Speed + SMTP', price: 8999, deliveryTime: '4–6 Days', summary: 'Full site refresh & technical reliability' },
    ],
  },
  {
    id: 'marketplace-onboarding-aplus',
    title: 'Amazon & Flipkart Listing + A+ Content',
    category: 'Marketplace Review',
    secondaryCategories: ['Other'],
    minPrice: 4500,
    maxPrice: 12000,
    boughtPastMonth: '1.6k Bought Past Month',
    boughtCountNumeric: 1600,
    ctaLabel: 'View Products',
    shortDescription:
      'High-converting marketplace product titles, bullet points, backend search keywords, and A+ infographic banners.',
    deliverables: [
      'Keyword-researched titles & 5 benefit bullets per SKU',
      'Studio lifestyle & feature callout graphics',
      'Category & browse-node optimization',
    ],
    turnaround: '3 – 5 Business Days',
    visualType: 'photo',
    imageSrc: imgMarketplaceAplus,
    accentSymbol: 'review',
    isExtendedCatalog: true,
    variants: [
      { id: 'mkt-aplus-5', label: '5 SKUs Optimization + Graphics', price: 4500, deliveryTime: '3 Days', summary: 'Copy + infographic images for 5 products' },
      { id: 'mkt-aplus-15', label: '15 SKUs Full Storefront + A+ Modules', price: 12000, deliveryTime: '5 Days', summary: 'Complete brand store & A+ layout' },
    ],
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
