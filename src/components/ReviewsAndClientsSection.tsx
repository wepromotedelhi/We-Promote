import React from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { CLIENT_BRANDS, CLIENT_REVIEWS } from '../data/agencyData';
import { InfoDocumentKey } from '../types/store';

interface ReviewsAndClientsSectionProps {
  onOpenDocument?: (doc: InfoDocumentKey) => void;
}

const CLIENT_SECTORS = [
  'Beauty & Personal Care',
  'Healthcare & Clinics',
  'E-Commerce & D2C',
  'Steel & Industrial',
  'Manufacturing & B2B',
  'Retail & Hospitality',
];

const PORTFOLIO_SHOWCASE = [
  {
    src: '/assets/portfolio/wepromote-showcase.jpg',
    title: 'WePromote.in Client & Partner Showcase',
    caption: 'Agency Leadership & Partner Recognition',
    fit: 'object-cover object-top',
  },
  {
    src: '/assets/portfolio/client-jindal.jpg',
    title: 'Jindal Steel & Power',
    caption: 'Industrial & Enterprise Partner',
    fit: 'object-contain bg-white p-4',
  },
  {
    src: '/assets/portfolio/client-affle.jpg',
    title: 'Affle',
    caption: 'AdTech & Enterprise Growth Partner',
    fit: 'object-contain bg-white p-4',
  },
  {
    src: '/assets/portfolio/client-ardhan-range.jpg',
    title: 'Ardhan Basmati Rice',
    caption: 'FMCG Product Range Campaign',
    fit: 'object-contain bg-zinc-50 p-2',
  },
  {
    src: '/assets/portfolio/client-ardhan-grain.jpg',
    title: 'Ardhan Basmati Creatives',
    caption: 'Brand Storytelling & Festive Print',
    fit: 'object-cover',
  },
  {
    src: '/assets/portfolio/client-jewelry-campaign.jpg',
    title: 'Luxury Gold Bridal Jewelry',
    caption: 'High-Fashion Social Creative',
    fit: 'object-cover object-top',
  },
];

export const ReviewsAndClientsSection: React.FC<ReviewsAndClientsSectionProps> = ({
  onOpenDocument,
}) => {
  return (
    <>
      <section id="client-review" className="border-b border-zinc-200 bg-[#FAFAFA] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-500">
                Verified Campaign Results · India &amp; D2C Brands
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                Client Reviews
              </h2>
            </div>
            <p className="font-mono text-xs font-medium text-zinc-600 tabular-nums">
              4.9 / 5.0 Average Rating across 500+ Corporate &amp; SME Clients
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CLIENT_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="flex items-center gap-1 text-amber-500"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                      {review.outcomeMetric}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-700">“{review.quote}”</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-4 text-xs">
                  <div>
                    <span className="font-semibold text-zinc-950">{review.clientName}</span>
                    <span className="text-zinc-500">
                      {' '}
                      · {review.role}, {review.company} ({review.city})
                    </span>
                  </div>
                  <span className="text-zinc-500">{review.packageUsed}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="our-clients" className="border-b border-zinc-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-zinc-500">
                WePromote by Chhaya Infosystems · 20+ Years Combined Expertise
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                Our Clients
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                We Promote is a trusted IT service provider and digital growth agency offering end-to-end technology solutions for startups, small businesses, and over 500 corporate clients across India.
              </p>
            </div>

            {onOpenDocument && (
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenDocument('about')}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 text-xs font-semibold text-zinc-900 transition-colors hover:bg-zinc-50"
                >
                  <span>About Us</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-blue-700" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDocument('ceo')}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-zinc-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  <span>CEO &amp; Founder</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2.5 border-y border-zinc-200 py-4 text-xs font-medium text-zinc-700 sm:grid-cols-3 lg:grid-cols-6">
            {CLIENT_SECTORS.map((sector) => (
              <div key={sector} className="truncate">
                · {sector}
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CLIENT_BRANDS.map((brand) => (
              <div
                key={brand.id}
                className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-[#FAFAFA] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                    <span>{brand.industry}</span>
                    <span>{brand.city}</span>
                  </div>
                  <h3 className="font-display mt-2 text-lg font-bold text-zinc-950">
                    {brand.name}
                  </h3>
                </div>
                <p className="mt-3 border-t border-zinc-200/70 pt-3 text-xs font-medium text-zinc-600">
                  {brand.campaignSummary}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-zinc-200 pt-8">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-xs font-medium tracking-wide text-zinc-500">
                  Portfolio Highlights · Real Brand Campaigns &amp; Partners
                </p>
                <h3 className="font-display mt-1 text-lg font-bold text-zinc-950">
                  Selected Creative &amp; Enterprise Work
                </h3>
              </div>
              <span className="text-xs text-zinc-500">FMCG · Jewelry · Steel · AdTech</span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {PORTFOLIO_SHOWCASE.map((item) => (
                <figure
                  key={item.title}
                  className="overflow-hidden rounded-xl border border-zinc-200 bg-[#FAFAFA]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-zinc-200 bg-white">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className={`h-full w-full ${item.fit}`}
                    />
                  </div>
                  <figcaption className="p-3">
                    <p className="truncate text-xs font-semibold text-zinc-950">{item.title}</p>
                    <p className="mt-0.5 truncate text-[11px] text-zinc-500">{item.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
