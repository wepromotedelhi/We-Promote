import React, { useEffect } from 'react';
import { ArrowRight, BookOpen, Calendar, X } from 'lucide-react';
import { AGENCY_ARTICLES } from '../data/agencyData';
import { BRAND_LOGO_URL, SERVICE_PACKAGES } from '../data/packages';
import { AgencyArticle, ServicePackage } from '../types/store';

interface InsightsSectionProps {
  activeArticle: AgencyArticle | null;
  onSelectArticle: (article: AgencyArticle | null) => void;
  onSelectPackage: (pkg: ServicePackage) => void;
}

export const InsightsSection: React.FC<InsightsSectionProps> = ({
  activeArticle,
  onSelectArticle,
  onSelectPackage,
}) => {
  useEffect(() => {
    if (!activeArticle) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectArticle(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeArticle, onSelectArticle]);

  const relatedPkg = activeArticle
    ? SERVICE_PACKAGES.find((p) => p.id === activeArticle.relatedPackageId)
    : undefined;

  return (
    <section id="insights" className="border-b border-zinc-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-zinc-500">
            WePromote Journal · Indexed Agency Insights
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            Growth Articles &amp; Digital Guides
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {AGENCY_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-[#FAFAFA] transition-colors hover:border-zinc-300"
            >
              <div>
                {article.imageSrc && (
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-zinc-200 bg-zinc-100">
                    <img
                      src={article.imageSrc}
                      alt={article.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </div>
                )}
                <div className="p-6 pb-0">
                  <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                    <span className="font-medium text-blue-700">{article.category}</span>
                    <span className="inline-flex items-center gap-1 font-mono">
                      <Calendar className="h-3 w-3" />
                      {article.publishedAt}
                    </span>
                  </div>

                  <h3 className="font-display mt-2.5 text-lg font-bold tracking-tight text-zinc-950">
                    {article.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{article.excerpt}</p>
                </div>
              </div>

              <div className="mx-6 mt-5 flex items-center justify-between border-t border-zinc-200/80 py-4 text-xs">
                <span className="font-mono text-zinc-500">{article.readTime}</span>
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="inline-flex items-center gap-1.5 font-semibold text-zinc-950 transition-colors hover:text-blue-700"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-[2px]"
          onClick={() => onSelectArticle(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-6 py-5">
              <div>
                <img
                  src={BRAND_LOGO_URL}
                  alt="WePromote"
                  referrerPolicy="no-referrer"
                  className="mb-2 h-7 w-auto object-contain"
                />
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                  <span className="font-medium text-blue-700">{activeArticle.category}</span>
                  <span>·</span>
                  <span className="font-mono">{activeArticle.publishedAt}</span>
                  <span>·</span>
                  <span>{activeArticle.readTime}</span>
                </div>
                <h3
                  id="article-modal-title"
                  className="font-display mt-1.5 text-xl font-bold text-zinc-950"
                >
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectArticle(null)}
                aria-label="Close article"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 px-6 py-6">
              {activeArticle.imageSrc && (
                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
                  <img
                    src={activeArticle.imageSrc}
                    alt={activeArticle.title}
                    referrerPolicy="no-referrer"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              )}
              {activeArticle.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="text-sm leading-relaxed text-zinc-700">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 bg-zinc-50 px-6 py-4">
              {relatedPkg ? (
                <button
                  type="button"
                  onClick={() => {
                    onSelectArticle(null);
                    onSelectPackage(relatedPkg);
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-700 px-4 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  <span>Explore {relatedPkg.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={() => onSelectArticle(null)}
                className="h-9 rounded-lg bg-zinc-950 px-5 text-xs font-semibold text-white hover:bg-zinc-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
