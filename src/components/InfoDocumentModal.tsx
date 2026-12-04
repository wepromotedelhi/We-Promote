import React, { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { INFO_DOCUMENTS } from '../data/agencyData';
import { BRAND_LOGO_URL } from '../data/packages';
import { InfoDocumentKey } from '../types/store';

interface InfoDocumentModalProps {
  docKey: InfoDocumentKey | null;
  onClose: () => void;
  onJumpToEnquiry: (topic: string) => void;
}

export const InfoDocumentModal: React.FC<InfoDocumentModalProps> = ({
  docKey,
  onClose,
  onJumpToEnquiry,
}) => {
  useEffect(() => {
    if (!docKey) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [docKey, onClose]);

  if (!docKey) return null;

  const doc = INFO_DOCUMENTS[docKey];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-doc-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-6 py-5">
          <div>
            <img
              src={BRAND_LOGO_URL}
              alt="WePromote"
              referrerPolicy="no-referrer"
              className="mb-2 h-7 w-auto object-contain"
            />
            <h3 id="info-doc-title" className="font-display text-xl font-bold text-zinc-950">
              {doc.title}
            </h3>
            <p className="mt-0.5 text-xs text-zinc-500">{doc.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 px-6 py-6">
          {(docKey === 'about' || docKey === 'ceo') && (
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
              <img
                src={
                  docKey === 'ceo'
                    ? '/assets/portfolio/wepromote-showcase.jpg'
                    : '/assets/portfolio/agency-workspace.jpg'
                }
                alt={doc.title}
                className={
                  docKey === 'ceo'
                    ? 'mx-auto max-h-64 w-full bg-zinc-900 object-contain'
                    : 'aspect-[16/9] w-full object-cover'
                }
              />
            </div>
          )}
          {doc.sections.map((section) => (
            <div key={section.heading}>
              <h4 className="font-display text-sm font-semibold text-zinc-950">
                {section.heading}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{section.body}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-zinc-200 bg-zinc-50 px-6 py-4">
          {doc.actionLabel && doc.actionTopic ? (
            <button
              type="button"
              onClick={() => onJumpToEnquiry(doc.actionTopic!)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-700 px-4 text-xs font-semibold text-white hover:bg-blue-800"
            >
              <span>{doc.actionLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={onClose}
            className="h-9 rounded-lg bg-zinc-950 px-5 text-xs font-semibold text-white hover:bg-zinc-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
