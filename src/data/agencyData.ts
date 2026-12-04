import {
  AgencyArticle,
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
    title: 'About Us — WePromote (by Chhaya Infosystems)',
    subtitle: 'Trusted IT Service Provider & Digital Marketing Studio — New Delhi',
    actionLabel: 'Contact Our Team',
    actionTopic: 'General Agency Enquiry',
    sections: [
      {
        heading: 'Who We Are',
        body: 'We Promote (wepromote.co.in), operated by Chhaya Infosystems, is a trusted IT service provider and full-stack digital marketing agency that offers end-to-end technology and growth solutions designed to meet the unique needs of startups, small businesses, and large enterprises.',
      },
      {
        heading: '20+ Years Expertise & 500+ Corporate Clients',
        body: 'Backed by over two decades of combined IT and digital marketing expertise, our team has served more than 500 corporate clients across beauty, healthcare, e-commerce, steel, industrial manufacturing, and retail sectors.',
      },
      {
        heading: 'Why Productized Online Packages',
        body: 'Alongside custom retainers, WePromote offers transparent, fixed-scope packages across Instagram, YouTube, Google Business Profile, WhatsApp Marketing, Website Design, SEO, and Marketplace Reviews so brands can launch campaigns cleanly in INR.',
      },
      {
        heading: 'Headquarters & Reach',
        body: 'Office: A 17 Basement Naraina Vihar Main Road, New Delhi, 110028. Direct support on +91 7303066575, +91 9811959469, 011-41414663, and info@wepromote.co.in.',
      },
    ],
  },
  ceo: {
    key: 'ceo',
    title: 'CEO & Founder',
    subtitle: 'Leadership & Vision · WePromote by Chhaya Infosystems',
    actionLabel: 'Message Leadership Desk',
    actionTopic: 'Partnership / Founder Enquiry',
    sections: [
      {
        heading: 'Founder’s Vision',
        body: 'Built under Chhaya Infosystems, WePromote was created with a clear commitment: empower businesses with reliable IT infrastructure and measurable digital growth—from high-converting websites and verified Google listings to AI-assisted Reels and WhatsApp commerce—at honest prices.',
      },
      {
        heading: 'Agency Standards & Accountability',
        body: 'Every package ordered through wepromote.co.in is managed by execution specialists at our Naraina Vihar, New Delhi studio with documented deliverables, clear timelines, and direct phone & WhatsApp escalation.',
      },
      {
        heading: 'Direct Leadership Desk',
        body: 'For enterprise partnerships, agency white-labeling, or corporate digital transformation consultations, connect via info@wepromote.co.in or +91 9811959469.',
      },
    ],
  },
  careers: {
    key: 'careers',
    title: 'Careers at WePromote',
    subtitle: 'Join our New Delhi digital & IT studio',
    actionLabel: 'Apply via Enquiry Form',
    actionTopic: 'Career Application',
    sections: [
      {
        heading: 'Open Roles (New Delhi / Hybrid)',
        body: 'We hire Social Media Strategists, Performance Marketers (Meta & Google Ads), Short-Form Video Creators, WordPress / React Developers, Business Development Executives, and Client Success Coordinators at our Naraina Vihar studio.',
      },
      {
        heading: 'What We Look For',
        body: 'Hands-on execution speed, strong Reels and creative production sense, familiarity with Indian D2C and local business funnels, and clear client communication in English and Hindi.',
      },
      {
        heading: 'How to Apply',
        body: 'Send your portfolio or resume with the subject line matching your preferred role to info@wepromote.co.in.',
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
        body: 'Participants work directly on real campaign briefs, creative testing, and analytics reporting alongside experienced WePromote & Chhaya Infosystems specialists.',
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
    subtitle: 'How WePromote (Chhaya Infosystems) protects client data',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'We collect personal and business information provided directly by clients—such as contact names, phone numbers, email addresses, billing/UPI transaction references, and public brand URLs—strictly to manage, deliver, and customize IT and digital marketing services.',
      },
      {
        heading: 'Confidentiality & Partner Controls',
        body: 'Client campaign data, leads, and billing records remain strictly confidential and are never sold or rented to third parties. Data is shared only where required by law or with trusted execution partners bound by confidentiality obligations.',
      },
      {
        heading: 'Account Safety',
        body: 'We never ask for personal social login passwords for Reels view, like, follower, or YouTube growth packages.',
      },
    ],
  },
  terms: {
    key: 'terms',
    title: 'Terms & Conditions',
    subtitle: 'Service terms for wepromote.co.in & Chhaya Infosystems',
    sections: [
      {
        heading: 'Client Obligations & Access',
        body: 'Clients must provide accurate business details, timely creative approvals, and required platform access so our team can execute campaigns cleanly within committed turnaround windows.',
      },
      {
        heading: 'Payments & Scope Changes',
        body: 'Orders and milestone invoices must be cleared per the agreed schedule; delayed payments may pause active campaign management. Any deliverables requested outside the original package scope must be documented and may carry supplementary charges.',
      },
      {
        heading: 'Promotional Codes',
        body: 'Coupon code FIRST100 applies a 10% discount across online packages at checkout and cannot be stacked with custom enterprise retainer quotes.',
      },
    ],
  },
  refund: {
    key: 'refund',
    title: 'Refund Policy',
    subtitle: 'Clear resolution policy for wepromote.co.in orders',
    sections: [
      {
        heading: 'Refund Eligibility',
        body: 'Refunds apply strictly to services that have not yet been initiated or verified cases where predetermined contractual deliverables could not be fulfilled within the stated maximum delivery window.',
      },
      {
        heading: 'Non-Refundable Items',
        body: 'Completed design/development work, third-party ad budgets already deployed (Meta/Google Ads), delays caused by pending client approvals, and subjective algorithmic reach variations are non-refundable.',
      },
      {
        heading: 'Request Window & Refill Support',
        body: 'Refund requests must be submitted in writing within 7 days of invoice or service start date to info@wepromote.co.in (reviewed within 10 business days). Eligible follower and subscriber tiers include 30-day refill support.',
      },
    ],
  },
};

export const AGENCY_ARTICLES: AgencyArticle[] = [
  {
    id: 'art-unlocking-creativity',
    slug: 'unlocking-creativity-embrace-your-inner-artist',
    title: 'Unlocking Creativity: Embrace Your Inner Artist',
    publishedAt: '11 Nov 2023',
    category: 'Creative Strategy & Branding',
    readTime: '3 min read',
    excerpt:
      'Why authentic visual storytelling and crisp short-form motion consistently outperform generic templates across Indian D2C and local service feeds.',
    imageSrc: '/assets/portfolio/creative-desk-setup.jpg',
    relatedPackageId: 'graphics-design-social',
    paragraphs: [
      'Most small business feeds look identical because brands rely on rigid stock templates that audiences scroll past in half a second. Unlocking real creative performance begins by translating your shop floor, founder voice, and real customer proof into distinct visual hooks.',
      'At WePromote’s Naraina Vihar studio, our designers pair typography hierarchy with rapid Reels pacing—showing the actual product problem in the first three seconds before presenting the price or WhatsApp call-to-action.',
      'Whether launching festive offers or building an annual catalog, consistent visual art direction reduces paid cost-per-click and increases organic saves and forwards on Instagram and WhatsApp.',
    ],
  },
  {
    id: 'art-exploring-new-horizons',
    slug: 'exploring-new-horizons-adventures-await',
    title: 'Exploring New Horizons: Adventures Await',
    publishedAt: '11 Nov 2023',
    category: 'Business Expansion & Performance',
    readTime: '4 min read',
    excerpt:
      'How regional retailers, clinics, and B2B suppliers expand beyond neighborhood word-of-mouth into multi-city online demand.',
    imageSrc: '/assets/portfolio/ecommerce-store.jpg',
    relatedPackageId: 'meta-google-performance-ads',
    paragraphs: [
      'Scaling from one local market in Delhi NCR to pan-India enquiries requires aligning three channels simultaneously: a fast mobile storefront, targeted Meta and Google Ads, and automated WhatsApp follow-up.',
      'Over 500 corporate and SME clients working with Chhaya Infosystems and WePromote started with a single local city campaign before opening wholesale and retail pipelines across North, West, and South India.',
      'Testing new markets works best in tight 30-day sprints with clear INR ad-credit budgets and real-time conversion tracking rather than multi-month blind retainers.',
    ],
  },
  {
    id: 'art-beyond-the-surface',
    slug: 'beyond-the-surface-unveiling-hidden-gems',
    title: 'Beyond the Surface: Unveiling Hidden Gems',
    publishedAt: '16 Nov 2026',
    category: 'Local SEO & Google Maps',
    readTime: '3 min read',
    excerpt:
      'Uncovering high-intent local search opportunities inside Google Business Profile listings, customer reviews, and niche marketplace keywords.',
    imageSrc: '/assets/portfolio/seo-traffic-growth.jpg',
    relatedPackageId: 'google-listing-correction',
    paragraphs: [
      'For service businesses, clinics, and B2B showrooms, your most profitable traffic rarely comes from viral posts—it comes from customers searching high-intent terms like "near me" on Google Search and Maps.',
      'Going beyond basic profile setup means auditing primary and secondary categories, fixing duplicate or suspended pins, publishing weekly photo updates, and maintaining steady verified customer reviews.',
      'Once your Google Business Profile ranks in the top three Map Pack positions, call requests and direction taps compound month over month without paying for every click.',
    ],
  },
  {
    id: 'art-navigating-the-unknown',
    slug: 'navigating-the-unknown-a-journey-discovery',
    title: 'Navigating the Unknown: A Journey Discovery',
    publishedAt: '16 Nov 2026',
    category: 'AI Search & Future Discovery',
    readTime: '4 min read',
    excerpt:
      'Preparing your business website, structured Schema data, and brand mentions so both Google and AI assistants recommend your company.',
    imageSrc: '/assets/portfolio/seo-onpage-citations.jpg',
    relatedPackageId: 'technical-onpage-seo',
    paragraphs: [
      'Buyer discovery is shifting rapidly from ten blue links to conversational recommendations inside ChatGPT, Gemini AI Overviews, and voice search.',
      'To be recommended reliably, a brand needs verified entity consistency—clear service pages, structured Schema markup, authentic marketplace reviews, and authoritative directory citations across the web.',
      'WePromote combines 20+ years of IT architecture heritage with modern AI-search optimization so emerging brands get discovered first wherever buyers search.',
    ],
  },
];

