import React from 'react';
import { Star } from 'lucide-react';
import { CLIENT_BRANDS, CLIENT_REVIEWS } from '../data/agencyData';

export const ReviewsAndClientsSection: React.FC = () => {
  return (
    <>
      <section id="client-review" className="border-b border-zinc-200 bg-[#FAFAFA] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-500">
                Verified Campaign Results · India & D2C Brands
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                Client Reviews
              </h2>
            </div>
            <p className="font-mono text-xs font-medium text-zinc-600 tabular-nums">
              4.9 / 5.0 Average Rating across 1,400+ Business Accounts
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
                    <div className="flex items-center gap-1 text-amber-500" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                      {review.outcomeMetric}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-700">
                    “{review.quote}”
                  </p>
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
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-zinc-500">
              Trusted Across Retail, Healthcare, B2B & Hospitality
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              Our Clients
            </h2>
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
        </div>
      </section>
    </>
  );
};
