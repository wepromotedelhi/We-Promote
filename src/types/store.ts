export type PackageCategory =
  | 'All'
  | 'Social Media'
  | 'Google Pack'
  | 'Instagram'
  | 'Website Design'
  | 'SEO'
  | 'Marketplace Review'
  | 'WhatsApp'
  | 'Other';

export type LanguageCode = 'en' | 'hi';

export interface PackageVariant {
  id: string;
  label: string;
  price: number;
  deliveryTime: string;
  summary: string;
}

export interface ServicePackage {
  id: string;
  title: string;
  category: Exclude<PackageCategory, 'All'>;
  secondaryCategories?: Exclude<PackageCategory, 'All'>[];
  minPrice: number;
  maxPrice?: number;
  boughtPastMonth: string;
  boughtCountNumeric: number;
  ctaLabel: 'View Products' | 'Get Started';
  shortDescription: string;
  deliverables: string[];
  turnaround: string;
  visualType: 'photo' | 'editorial';
  imageSrc?: string;
  imageFit?: 'cover' | 'contain';
  accentSymbol:
    | 'instagram'
    | 'youtube'
    | 'google'
    | 'whatsapp'
    | 'web'
    | 'seo'
    | 'linkedin'
    | 'review'
    | 'design'
    | 'ads';
  variants: PackageVariant[];
  isExtendedCatalog?: boolean;
}

export interface CartItem {
  cartItemId: string;
  packageId: string;
  packageTitle: string;
  category: string;
  variantId: string;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
  targetHandle?: string;
}

export interface PlacedOrder {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email: string;
  businessName: string;
  paymentMethod: string;
  upiId?: string;
  utrNumber?: string;
  items: CartItem[];
  subtotal: number;
  discountApplied: number;
  totalPaid: number;
  status: 'Payment Submitted · UTR Recorded' | 'Confirmed · Onboarding Scheduled';
}

export interface ClientReview {
  id: string;
  clientName: string;
  role: string;
  company: string;
  city: string;
  packageUsed: string;
  outcomeMetric: string;
  quote: string;
  rating: number;
}

export type VideoCategory =
  | 'All'
  | 'Social Media & Ads'
  | 'WhatsApp & Small Business'
  | 'AI Search & SEO'
  | 'Hiring & Careers';

export interface SampleVideoItem {
  id: string;
  title: string;
  videoCategory: Exclude<VideoCategory, 'All'>;
  format: string;
  duration: string;
  clientCategory: string;
  description: string;
  scenes: {
    timestamp: string;
    visualCue: string;
    voiceoverLine: string;
  }[];
  relatedPackageId: string;
}

export interface EmbeddedInstagramReel {
  id: string;
  shortcode: string;
  kind: 'reel' | 'p';
  originalUrl: string;
  title: string;
  captionSummary?: string;
  videoCategory: Exclude<VideoCategory, 'All'>;
  isDefault?: boolean;
}

export interface ClientBrand {
  id: string;
  name: string;
  industry: string;
  city: string;
  campaignSummary: string;
}

export type InfoDocumentKey =
  | 'about'
  | 'ceo'
  | 'careers'
  | 'training'
  | 'privacy'
  | 'terms'
  | 'refund';

export interface InfoDocument {
  key: InfoDocumentKey;
  title: string;
  subtitle: string;
  actionLabel?: string;
  actionTopic?: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export interface AgencyArticle {
  id: string;
  slug: string;
  title: string;
  publishedAt: string;
  category: string;
  readTime: string;
  excerpt: string;
  imageSrc?: string;
  paragraphs: string[];
  relatedPackageId: string;
}

export interface WalletTransaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  title: string;
  referenceId: string;
  createdAt: string;
}

export interface WalletTopupSession {
  topupId: string;
  phone: string;
  amount: number;
  status: 'pending' | 'utr_submitted' | 'credited';
  utrNumber?: string;
  createdAt: number;
  creditedAt?: string;
}

export interface WalletAccountSummary {
  phone: string;
  holderName: string;
  balance: number;
  transactions: WalletTransaction[];
  topups: WalletTopupSession[];
}


