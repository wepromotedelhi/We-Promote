import {
  ClientBrand,
  ClientReview,
  EmbeddedInstagramReel,
  InfoDocument,
  InfoDocumentKey,
  LanguageCode,
  SampleVideoItem,
} from '../types/store';

export const DEFAULT_INSTAGRAM_EMBEDS: EmbeddedInstagramReel[] = [
  {
    id: 'ig-reel-DgX1ZINSNvA',
    shortcode: 'DgX1ZINSNvA',
    kind: 'reel',
    originalUrl: 'https://www.instagram.com/reel/DgX1ZINSNvA/',
    title: 'Creative Ads That Convert. Marketing That Sells.',
    captionSummary: 'Turn brand visibility into measurable business growth.',
    videoCategory: 'Social Media & Ads',
    isDefault: true,
  },
  {
    id: 'ig-reel-DgG0PuByyiB',
    shortcode: 'DgG0PuByyiB',
    kind: 'reel',
    originalUrl: 'https://www.instagram.com/reel/DgG0PuByyiB/',
    title: 'One Partner. Every Social Media Solution.',
    captionSummary: 'Less stress, more reach, more business with @wepromote.in.',
    videoCategory: 'Social Media & Ads',
    isDefault: true,
  },
  {
    id: 'ig-reel-C4U8sWYPzJV',
    shortcode: 'C4U8sWYPzJV',
    kind: 'reel',
    originalUrl: 'https://www.instagram.com/reel/C4U8sWYPzJV/',
    title: 'Go Digital — Customised Social Media & SEO Packages',
    captionSummary: 'SEO, PPC, Google, Website Building, WhatsApp, LinkedIn & YouTube.',
    videoCategory: 'Social Media & Ads',
    isDefault: true,
  },
  {
    id: 'ig-reel-DFowI25vlUy',
    shortcode: 'DFowI25vlUy',
    kind: 'reel',
    originalUrl: 'https://www.instagram.com/reel/DFowI25vlUy/',
    title: 'Boost Online Presence & Business Growth (New Delhi)',
    captionSummary: 'Connect with our Naraina Vihar technical team on +91 73030 66575.',
    videoCategory: 'Social Media & Ads',
    isDefault: true,
  },
  {
    id: 'ig-post-DgWXxczo8aj',
    shortcode: 'DgWXxczo8aj',
    kind: 'p',
    originalUrl: 'https://www.instagram.com/p/DgWXxczo8aj/',
    title: 'छोटे व्यवसायों के लिए डिजिटल मार्केटिंग पैकेज',
    captionSummary: 'WhatsApp Marketing, Facebook Marketing, Google Ads & AI Listings.',
    videoCategory: 'WhatsApp & Small Business',
    isDefault: true,
  },
  {
    id: 'ig-post-DgY4mRloyxu',
    shortcode: 'DgY4mRloyxu',
    kind: 'p',
    originalUrl: 'https://www.instagram.com/p/DgY4mRloyxu/',
    title: 'Does ChatGPT Recommend Your Business?',
    captionSummary: 'Get listed and improve AI search visibility in 4 weeks.',
    videoCategory: 'AI Search & SEO',
    isDefault: true,
  },
  {
    id: 'ig-post-DgUIQ-3SxKv',
    shortcode: 'DgUIQ-3SxKv',
    kind: 'p',
    originalUrl: 'https://www.instagram.com/p/DgUIQ-3SxKv/',
    title: 'We’re Hiring — Content Creators (Delhi Studio)',
    captionSummary: 'Looking for creators skilled in Reels, video & social media.',
    videoCategory: 'Hiring & Careers',
    isDefault: true,
  },
  {
    id: 'ig-post-DgCnhSgI0Dy',
    shortcode: 'DgCnhSgI0Dy',
    kind: 'p',
    originalUrl: 'https://www.instagram.com/p/DgCnhSgI0Dy/',
    title: 'Hiring Update — Creators & Social Media Managers',
    captionSummary: 'Openings for Video Creators, Business Dev & SIIT Accounting Faculty.',
    videoCategory: 'Hiring & Careers',
    isDefault: true,
  },
];

export const UI_COPY: Record<
  LanguageCode,
  {
    promoPrefix: string;
    promoSuffix: string;
    navShop: string;
    navReview: string;
    navVideo: string;
    navClients: string;
    navContact: string;
    heroKicker: string;
    heroHeadline: string;
    heroBody: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    catalogKicker: string;
    catalogTitle: string;
    footerBio: string;
  }
> = {
  en: {
    promoPrefix: 'Use Coupon Code',
    promoSuffix: 'for 10% Discount on All Packages',
    navShop: 'Shop',
    navReview: 'Client Review',
    navVideo: 'Sample Video',
    navClients: 'Our Clients',
    navContact: 'Contact Us',
    heroKicker: 'New Delhi Digital Marketing Agency · wepromote.co.in',
    heroHeadline: 'End-to-End Digital Growth Packages Built for Real Brands.',
    heroBody:
      'WePromote combines technology, creative production, and performance channels so your business can establish authority, convert enquiries, and scale faster—with transparent pricing in INR.',
    heroPrimaryCta: 'Browse Online Packages',
    heroSecondaryCta: 'View Sample Videos',
    catalogKicker: 'Transparent INR Pricing · Instant Online Ordering',
    catalogTitle: 'Our Online Packages',
    footerBio:
      'At WePromote, we believe in empowering businesses with technology and innovation. We provide end-to-end services that help brands establish, grow, and succeed in today’s competitive digital world.',
  },
  hi: {
    promoPrefix: 'कूपन कोड उपयोग करें',
    promoSuffix: 'सभी पैकेज पर 10% छूट के लिए',
    navShop: 'शॉप',
    navReview: 'क्लाइंट रिव्यू',
    navVideo: 'सैंपल वीडियो',
    navClients: 'हमारे क्लाइंट्स',
    navContact: 'संपर्क करें',
    heroKicker: 'नई दिल्ली डिजिटल मार्केटिंग एजेंसी · wepromote.co.in',
    heroHeadline: 'आपके ब्रांड की ग्रोथ के लिए संपूर्ण डिजिटल मार्केटिंग पैकेज।',
    heroBody:
      'WePromote तकनीक, क्रिएटिव प्रोडक्शन और परफॉर्मेंस मार्केटिंग को जोड़कर आपके व्यवसाय को ऑनलाइन पहचान, अधिक ग्राहक और तेज़ ग्रोथ दिलाता है—पारदर्शी ₹ कीमतों के साथ।',
    heroPrimaryCta: 'ऑनलाइन पैकेज देखें',
    heroSecondaryCta: 'सैंपल वीडियो देखें',
    catalogKicker: 'पारदर्शी ₹ कीमतें · तुरंत ऑनलाइन ऑर्डर',
    catalogTitle: 'हमारे ऑनलाइन पैकेज',
    footerBio:
      'WePromote में हम तकनीक और नवाचार के साथ व्यवसायों को सशक्त बनाने में विश्वास रखते हैं—ऐसे एंड-टू-एंड डिजिटल सेवाएँ जो ब्रांड को आज के प्रतिस्पर्धी बाज़ार में सफल बनाती हैं।',
  },
};

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    clientName: 'Rohit Malhotra',
    role: 'Founder',
    company: 'Malhotra Dental & Implant Studio',
    city: 'West Delhi',
    packageUsed: 'Google Listing / Correction + Reviews Pack',
    outcomeMetric: '+140% Map Direction Requests in 60 Days',
    quote:
      'Our Naraina clinic listing was stuck in verification for four months. WePromote resolved the suspension within five days and structured our local review workflow, doubling our weekly walk-in calls.',
    rating: 5,
  },
  {
    id: 'rev-2',
    clientName: 'Ananya Verma',
    role: 'Co-Founder',
    company: 'Veda Botanicals D2C',
    city: 'Gurugram',
    packageUsed: 'Social Media Starter + WhatsApp Promo Video',
    outcomeMetric: '3.2x Direct WhatsApp Catalog Enquiries',
    quote:
      'Their WhatsApp AI Voice promo video outperformed our static carousel ads immediately. We used the FIRST100 launch code on our festive bundle and scaled from 18 to 58 weekly wholesale orders.',
    rating: 5,
  },
  {
    id: 'rev-3',
    clientName: 'Vikramjeet Singh',
    role: 'Director',
    company: 'Apex Auto Spares India',
    city: 'New Delhi',
    packageUsed: 'Catalog Design + LinkedIn Management',
    outcomeMetric: '42 New B2B Distributor Leads in Q3',
    quote:
      'Having a clickable 40-page digital product catalog paired with consistent LinkedIn outreach transformed how our sales team pitches regional dealers across North India.',
    rating: 5,
  },
  {
    id: 'rev-4',
    clientName: 'Meera Nair',
    role: 'Brand Manager',
    company: 'Kaveri Craft Kitchen',
    city: 'Bengaluru',
    packageUsed: 'Real Time Reviews For Marketplaces',
    outcomeMetric: '4.1 to 4.7 Star Avg Rating Across 6 SKUs',
    quote:
      'Consistent, authentic-sounding marketplace feedback helped stabilize our conversion rate during the festive sale window without inflating ad spend.',
    rating: 5,
  },
];

export const SAMPLE_VIDEOS: SampleVideoItem[] = [
  {
    id: 'vid-wa-ai',
    title: 'Festive Retail Offer — WhatsApp AI Voice Promo',
    videoCategory: 'WhatsApp & Small Business',
    format: '9:16 Vertical · 45 Seconds',
    duration: '0:45',
    clientCategory: 'Retail & D2C Brands',
    description:
      'Built for instant forwarding on WhatsApp Broadcasts and Instagram Reels with bilingual Hindi-English voiceover.',
    relatedPackageId: 'whatsapp-promo-video-ai',
    scenes: [
      {
        timestamp: '0:00 – 0:10',
        visualCue: 'Bold kinetic offer typography over product hero reveal',
        voiceoverLine: '"Looking to upgrade your festive collection without waiting in store queues?"',
      },
      {
        timestamp: '0:11 – 0:28',
        visualCue: '3-frame rapid SKU showcase with price callouts in ₹',
        voiceoverLine: '"Explore 40+ curated arrivals with same-day dispatch across Delhi NCR and pan-India."',
      },
      {
        timestamp: '0:29 – 0:45',
        visualCue: 'WhatsApp tap-to-order end card + brand phone number',
        voiceoverLine: '"Tap the WhatsApp link below and use code FIRST100 for 10% off your first order."',
      },
    ],
  },
  {
    id: 'vid-local-clinic',
    title: 'Local Service Trust Builder — Reels & Google Video',
    videoCategory: 'Social Media & Ads',
    format: '9:16 Vertical · 30 Seconds',
    duration: '0:30',
    clientCategory: 'Clinics, Salons & Local Services',
    description:
      'Designed to pair with Google Business Profile updates and geo-targeted Meta ads within a 5 km radius.',
    relatedPackageId: 'social-media-starter',
    scenes: [
      {
        timestamp: '0:00 – 0:08',
        visualCue: 'Clean facility walkthrough + 4.9-star Google rating overlay',
        voiceoverLine: '"Trusted by over 1,200 local families in West Delhi for transparent care."',
      },
      {
        timestamp: '0:09 – 0:22',
        visualCue: 'Split-screen team introduction & booking step animation',
        voiceoverLine: '"Book your slot in under 30 seconds with instant WhatsApp confirmation."',
      },
      {
        timestamp: '0:23 – 0:30',
        visualCue: 'Naraina Vihar map pin + direct call CTA',
        voiceoverLine: '"Visit us today or call directly to reserve your consultation."',
      },
    ],
  },
  {
    id: 'vid-b2b-catalog',
    title: 'B2B Product Line Launch — LinkedIn & YouTube Shorts',
    videoCategory: 'AI Search & SEO',
    format: '16:9 & 9:16 Dual Cut · 60 Seconds',
    duration: '1:00',
    clientCategory: 'Manufacturers & Wholesalers',
    description:
      'Turns static catalog sheets into a narrated product walkthrough ready for distributor outreach.',
    relatedPackageId: 'catalog-design',
    scenes: [
      {
        timestamp: '0:00 – 0:18',
        visualCue: 'Specification table zoom + factory quality close-ups',
        voiceoverLine: '"Engineered for high-volume retail partners seeking reliable margins and fast restocks."',
      },
      {
        timestamp: '0:19 – 0:42',
        visualCue: 'Packaging & wholesale MOQ tier breakdown',
        voiceoverLine: '"Flexible carton quantities with pan-India GST billing and dispatch in 48 hours."',
      },
      {
        timestamp: '0:43 – 1:00',
        visualCue: 'Interactive PDF catalog QR + sales desk contact',
        voiceoverLine: '"Message our trade desk on WhatsApp to receive the complete rate card."',
      },
    ],
  },
  {
    id: 'vid-ecom-reel',
    title: 'E-Commerce Storefront & Festive Reels Ad',
    videoCategory: 'Social Media & Ads',
    format: '9:16 Vertical · 35 Seconds',
    duration: '0:35',
    clientCategory: 'Apparel, Jewellery & Home Decor',
    description:
      'High-CTR paid Reels creative paired with Website Design & Instagram Views distribution.',
    relatedPackageId: 'ig-views-reels',
    scenes: [
      {
        timestamp: '0:00 – 0:09',
        visualCue: 'Fast-cut unboxing + customer five-star review quote',
        voiceoverLine: '"Why 4,000+ shoppers switched to our handcrafted festive line this month."',
      },
      {
        timestamp: '0:10 – 0:24',
        visualCue: 'Mobile storefront checkout demo + UPI instant pay badge',
        voiceoverLine: '"Browse sizes, pay smoothly via UPI, and track dispatch straight on WhatsApp."',
      },
      {
        timestamp: '0:25 – 0:35',
        visualCue: 'Limited-batch offer frame + Shop Now CTA',
        voiceoverLine: '"Tap Shop Now and apply FIRST100 at checkout."',
      },
    ],
  },
];

export const CLIENT_BRANDS: ClientBrand[] = [
  {
    id: 'cb-1',
    name: 'Malhotra Dental Studio',
    industry: 'Healthcare & Clinics',
    city: 'New Delhi',
    campaignSummary: 'Google Map Pack & Local Reviews',
  },
  {
    id: 'cb-2',
    name: 'Veda Botanicals',
    industry: 'Ayurvedic D2C Skincare',
    city: 'Gurugram',
    campaignSummary: 'Reels Production & WhatsApp Promos',
  },
  {
    id: 'cb-3',
    name: 'Apex Auto Spares',
    industry: 'B2B Automotive Supply',
    city: 'Delhi NCR',
    campaignSummary: 'Digital Catalog & LinkedIn Growth',
  },
  {
    id: 'cb-4',
    name: 'Kaveri Craft Kitchen',
    industry: 'Home & Kitchenware',
    city: 'Bengaluru',
    campaignSummary: 'Marketplace Reviews & Ad Credits',
  },
  {
    id: 'cb-5',
    name: 'UrbanThread Apparel',
    industry: 'Fashion E-Commerce',
    city: 'Jaipur',
    campaignSummary: 'Website Design & Instagram Reels',
  },
  {
    id: 'cb-6',
    name: 'Raghav Jewellers',
    industry: 'Fine Retail',
    city: 'Ludhiana',
    campaignSummary: 'Festive Creative Suite & Local SEO',
  },
];

export const INFO_DOCUMENTS: Record<InfoDocumentKey, InfoDocument> = {
  about: {
    key: 'about',
    title: 'About WePromote',
    subtitle: 'Full-Stack Digital Marketing & Brand Growth Studio — New Delhi',
    actionLabel: 'Contact Our Team',
    actionTopic: 'General Agency Enquiry',
    sections: [
      {
        heading: 'Who We Are',
        body: 'At WePromote (wepromote.co.in), we believe in empowering businesses with technology and innovation. Based in Naraina Vihar, New Delhi, we provide end-to-end digital marketing packages that help brands establish, grow, and succeed in today’s competitive digital landscape.',
      },
      {
        heading: 'Why Productized Marketing Packages',
        body: 'Instead of opaque agency retainers, WePromote offers transparent, fixed-scope packages across Instagram, YouTube, Google Business Profile, WhatsApp Marketing, Website Design, and Marketplace Reputation—so businesses of every size can launch campaigns within hours.',
      },
      {
        heading: 'Headquarters & Reach',
        body: 'Office: A 17 Basement Naraina Vihar Main Road, New Delhi, 110028. Serving over 40,000+ monthly package orders across Delhi NCR, Mumbai, Bengaluru, and pan-India D2C brands.',
      },
    ],
  },
  ceo: {
    key: 'ceo',
    title: 'CEO & Founder',
    subtitle: 'Leadership & Vision at WePromote',
    actionLabel: 'Message Leadership Desk',
    actionTopic: 'Partnership / Founder Enquiry',
    sections: [
      {
        heading: 'Founder’s Vision',
        body: 'WePromote was established with a straightforward commitment: make reliable digital growth infrastructure—clean websites, verified Google listings, high-retention social campaigns, and WhatsApp commerce—accessible to Indian entrepreneurs at transparent prices.',
      },
      {
        heading: 'Agency Standards & Accountability',
        body: 'Every package ordered through wepromote.co.in is backed by dedicated execution specialists in New Delhi, transparent delivery windows, and direct telephone & WhatsApp support.',
      },
      {
        heading: 'Direct Leadership Desk',
        body: 'For enterprise partnerships, agency white-labeling, or strategic consultations, reach our leadership desk at info@wepromote.co.in or +91 9811959469.',
      },
    ],
  },
  careers: {
    key: 'careers',
    title: 'Careers at WePromote',
    subtitle: 'Join our New Delhi digital studio',
    actionLabel: 'Apply via Enquiry Form',
    actionTopic: 'Career Application',
    sections: [
      {
        heading: 'Open Roles (New Delhi / Hybrid)',
        body: 'We hire Social Media Strategists, Performance Marketers (Meta & Google Ads), Short-Form Video Editors, WordPress / React Developers, and Client Success Coordinators at our Naraina Vihar studio.',
      },
      {
        heading: 'What We Look For',
        body: 'Hands-on execution speed, clean visual taste, comfort with Indian D2C & local business funnels, and clear client communication in English and Hindi.',
      },
      {
        heading: 'How to Apply',
        body: 'Send your portfolio or resume with the subject line matching your preferred role to info@wepromote.co.in or wepromote.co.in@gmail.com.',
      },
    ],
  },
  training: {
    key: 'training',
    title: 'Digital Marketing Training',
    subtitle: 'Practical, agency-floor workshops in New Delhi & Online',
    actionLabel: 'Request Training Batch Schedule',
    actionTopic: 'Digital Marketing Training Batch',
    sections: [
      {
        heading: 'Curriculum Focus',
        body: 'Hands-on agency training covering Meta Ads Manager, Google Business Profile optimization, Local SEO, WhatsApp Business automation, AI-assisted promo video production, and WordPress/Elementor storefront architecture.',
      },
      {
        heading: 'Live Campaign Practicum',
        body: 'Participants work directly on real campaign briefs, creative testing, and analytics reporting rather than outdated theory slides.',
      },
      {
        heading: 'Batch Enquiries',
        body: 'Call +91 7303066575 during business hours (Mon–Sat, 10:00 AM – 7:00 PM IST) for upcoming weekday and weekend cohort schedules.',
      },
    ],
  },
  privacy: {
    key: 'privacy',
    title: 'Privacy Policy',
    subtitle: 'How WePromote handles client campaign data',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'We collect only the contact details (name, phone number, email address) and public profile URLs required to fulfill your selected marketing package or design brief. We never request personal social account passwords for view, like, or subscriber packages.',
      },
      {
        heading: 'Data Confidentiality',
        body: 'Client campaign lists, ad account details, and WhatsApp broadcast creatives remain strictly confidential and are never resold or shared with third-party brokers.',
      },
    ],
  },
  terms: {
    key: 'terms',
    title: 'Terms & Conditions',
    subtitle: 'Service terms for wepromote.co.in packages',
    sections: [
      {
        heading: 'Order Fulfillment',
        body: 'Orders begin processing once accurate public URLs or business briefs are provided. Delivery timelines vary by package tier (2 hours for Reels views up to 14 days for custom website builds).',
      },
      {
        heading: 'Promotional Codes',
        body: 'Coupon code FIRST100 provides a 10% discount across eligible online packages at checkout and cannot be combined with custom enterprise quotes.',
      },
    ],
  },
  refund: {
    key: 'refund',
    title: 'Refund Policy',
    subtitle: 'Transparent resolution & replacement commitment',
    sections: [
      {
        heading: 'Eligibility',
        body: 'If a scheduled package cannot be initiated due to technical constraints or non-delivery within the stated maximum turnaround window, clients are eligible for a full credit or refund to their original payment method within 5–7 business days.',
      },
      {
        heading: 'Refill & Support',
        body: 'Eligible follower and subscriber tiers include 30-day refill protection. Contact support at info@wepromote.co.in or +91 7303066575 with your Order ID for immediate assistance.',
      },
    ],
  },
};
