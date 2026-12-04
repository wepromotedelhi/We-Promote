import React, { useState } from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { UI_COPY } from '../data/agencyData';
import { HERO_STUDIO_IMAGE } from '../data/packages';
import { LanguageCode } from '../types/store';

interface HeroSectionProps {
  language: LanguageCode;
  onBrowsePackages: () => void;
}

const PROOF_METRICS = [
  { value: '20+ Years', label: 'Combined IT & Marketing Expertise' },
  { value: '500+ Clients', label: 'Healthcare, Steel, D2C & Retail' },
  { value: '27+ Packs', label: 'Social, Google, WhatsApp & Web' },
  { value: 'FIRST100', label: '10% Discount on All Packages' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ language, onBrowsePackages }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const copy = UI_COPY[language];

  return (
    <section id="top" className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-3 text-xs font-medium tracking-wide text-zinc-500">
              {copy.heroKicker}
            </p>
            <h1
              className="font-display text-balance font-bold tracking-tight text-zinc-950"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)', lineHeight: 1.08 }}
            >
              {copy.heroHeadline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600">
              {copy.heroBody}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBrowsePackages}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-blue-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 whitespace-nowrap shrink-0"
              >
                <span>{copy.heroPrimaryCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              <a
                href="#sample-video"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0"
              >
                <PlayCircle className="h-4 w-4 text-blue-700 shrink-0" />
                <span>{copy.heroSecondaryCta}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 lg:aspect-auto lg:h-full lg:min-h-[360px]">
              {!heroImgFailed ? (
                <img
                  src={HERO_STUDIO_IMAGE}
                  alt="WePromote digital marketing strategy and creative production studio"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between bg-zinc-900 p-8 text-white">
                  <span className="text-xs font-medium text-zinc-400">WePromote Creative Studio</span>
                  <p className="font-display text-2xl font-semibold">
                    Social Media · Google Listings · WhatsApp Video · Web Design
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-zinc-50 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {PROOF_METRICS.map((item) => (
            <div key={item.label} className="px-5 py-4">
              <div className="font-mono text-lg font-semibold text-zinc-950 tabular-nums sm:text-xl">
                {item.value}
              </div>
              <div className="mt-1 text-xs text-zinc-600">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
