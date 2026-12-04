import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  Globe,
  Layers,
  Megaphone,
  MessageSquare,
  PlaySquare,
  Search,
  Share2,
  Star,
  Briefcase,
} from 'lucide-react';
import { ServicePackage } from '../types/store';

interface PackageCardVisualProps {
  pkg: ServicePackage;
}

const SYMBOL_CONFIG: Record<
  ServicePackage['accentSymbol'],
  { label: string; metricHint: string; bgClass: string; icon: React.ComponentType<{ className?: string }> }
> = {
  instagram: {
    label: 'Instagram Reach',
    metricHint: 'Reels · Posts · Profile',
    bgClass: 'bg-zinc-100 text-zinc-900',
    icon: PlaySquare,
  },
  youtube: {
    label: 'YouTube Growth',
    metricHint: 'Retention · Subscribers',
    bgClass: 'bg-zinc-100 text-zinc-900',
    icon: PlaySquare,
  },
  google: {
    label: 'Google Business',
    metricHint: 'Maps · Search · Reviews',
    bgClass: 'bg-slate-100 text-slate-900',
    icon: Globe,
  },
  whatsapp: {
    label: 'WhatsApp Suite',
    metricHint: 'Stories · Broadcast · Video',
    bgClass: 'bg-zinc-100 text-zinc-900',
    icon: MessageSquare,
  },
  web: {
    label: 'Web Architecture',
    metricHint: 'Responsive · Fast · SSL',
    bgClass: 'bg-slate-100 text-slate-900',
    icon: Layers,
  },
  seo: {
    label: 'Search Visibility',
    metricHint: 'Local Pack · Technical SEO',
    bgClass: 'bg-slate-100 text-slate-900',
    icon: Search,
  },
  linkedin: {
    label: 'B2B Authority',
    metricHint: 'Founders · Company Pages',
    bgClass: 'bg-zinc-100 text-zinc-900',
    icon: Briefcase,
  },
  review: {
    label: 'Marketplace Trust',
    metricHint: 'Verified Buyer Feedback',
    bgClass: 'bg-zinc-100 text-zinc-900',
    icon: Star,
  },
  design: {
    label: 'Creative Studio',
    metricHint: 'Catalogs · Festive · Feed',
    bgClass: 'bg-zinc-100 text-zinc-900',
    icon: Share2,
  },
  ads: {
    label: 'Paid Media Credits',
    metricHint: 'Google · Meta Campaigns',
    bgClass: 'bg-slate-100 text-slate-900',
    icon: Megaphone,
  },
};

export const PackageCardVisual: React.FC<PackageCardVisualProps> = ({ pkg }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [pkg.imageSrc]);

  const config = SYMBOL_CONFIG[pkg.accentSymbol];
  const Icon = config.icon;

  if (pkg.visualType === 'photo' && pkg.imageSrc && !imgError) {
    const isContain = pkg.imageFit === 'contain';
    return (
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden ${
          isContain ? 'bg-amber-50 p-3 flex items-center justify-center' : 'bg-zinc-100'
        }`}
      >
        <img
          src={pkg.imageSrc}
          alt={pkg.title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
            isContain ? 'object-contain rounded-lg' : 'object-cover'
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden border-b border-zinc-200/80 p-5 ${config.bgClass}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(24, 24, 27, 0.14) 1px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs font-medium tracking-wide text-zinc-600">{config.label}</span>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-blue-700 shadow-xs">
          <Icon className="h-4 w-4" />
        </div>
      </div>

      <div className="relative z-10 space-y-2">
        <div className="flex items-end gap-2">
          <BarChart3 className="h-4 w-4 shrink-0 text-blue-700" />
          <span className="font-mono text-xs font-medium text-zinc-700 tabular-nums">
            {pkg.turnaround}
          </span>
        </div>
        <p className="text-xs text-zinc-500">{config.metricHint}</p>
      </div>
    </div>
  );
};
