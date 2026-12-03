import React, { useEffect, useState } from 'react';
import { Check, Clock, MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { formatINR } from '../data/packages';
import { PackageVariant, ServicePackage } from '../types/store';
import { PackageCardVisual } from './PackageCardVisual';

interface PackageDetailModalProps {
  pkg: ServicePackage | null;
  onClose: () => void;
  onAddToCart: (
    pkg: ServicePackage,
    variant: PackageVariant,
    quantity: number,
    targetHandle: string
  ) => void;
}

export const PackageDetailModal: React.FC<PackageDetailModalProps> = ({
  pkg,
  onClose,
  onAddToCart,
}) => {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [targetHandle, setTargetHandle] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (pkg) {
      setSelectedVariantId(pkg.variants[0]?.id ?? '');
      setQuantity(1);
      setTargetHandle('');
      setJustAdded(false);
    }
  }, [pkg]);

  useEffect(() => {
    if (!pkg) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [pkg, onClose]);

  if (!pkg) return null;

  const activeVariant =
    pkg.variants.find((v) => v.id === selectedVariantId) ?? pkg.variants[0];

  const whatsappText = encodeURIComponent(
    `Hello WePromote, I want to enquire about "${pkg.title}" (${activeVariant?.label ?? ''} - ${formatINR(activeVariant?.price ?? pkg.minPrice)}).`
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeVariant) return;
    onAddToCart(pkg, activeVariant, quantity, targetHandle.trim());
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      onClose();
    }, 550);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pkg-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close package details"
          className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left preview & deliverables */}
          <div className="border-b border-zinc-200 bg-zinc-50 md:col-span-5 md:border-r md:border-b-0">
            <PackageCardVisual pkg={pkg} />

            <div className="p-5">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Clock className="h-3.5 w-3.5 text-blue-700" />
                <span>Turnaround: {activeVariant?.deliveryTime ?? pkg.turnaround}</span>
              </div>

              <h4 className="mt-4 text-xs font-semibold tracking-wide text-zinc-900">
                Included Deliverables
              </h4>
              <ul className="mt-2.5 space-y-2">
                {pkg.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-600">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/917303066575?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-950 hover:text-zinc-950"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                <span>Ask on WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Right configurator */}
          <form onSubmit={handleSubmit} className="flex flex-col p-6 md:col-span-7">
            <div className="pr-8">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <span className="font-medium text-zinc-800">{pkg.category}</span>
                <span aria-hidden="true">·</span>
                <span>{pkg.boughtPastMonth}</span>
              </div>
              <h3
                id="pkg-modal-title"
                className="font-display mt-1.5 text-xl font-bold tracking-tight text-zinc-950"
              >
                {pkg.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {pkg.shortDescription}
              </p>
            </div>

            <div className="mt-5">
              <span className="block text-xs font-semibold text-zinc-900">
                Select Package Tier
              </span>
              <div className="mt-2.5 space-y-2">
                {pkg.variants.map((variant) => {
                  const selected = variant.id === activeVariant?.id;
                  return (
                    <label
                      key={variant.id}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border p-3 transition-colors ${
                        selected
                          ? 'border-blue-700 bg-blue-50/40'
                          : 'border-zinc-200 bg-white hover:border-zinc-300'
                      }`}
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <input
                          type="radio"
                          name="package-variant"
                          value={variant.id}
                          checked={selected}
                          onChange={() => setSelectedVariantId(variant.id)}
                          className="mt-1 h-4 w-4 accent-blue-700"
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-zinc-950">
                            {variant.label}
                          </div>
                          <div className="text-xs text-zinc-500">
                            {variant.summary} · {variant.deliveryTime}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-sm font-semibold text-zinc-950 tabular-nums shrink-0">
                        {formatINR(variant.price)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="pkg-target-link"
                className="block text-xs font-semibold text-zinc-900"
              >
                Target Profile URL / Business Name (Optional)
              </label>
              <input
                id="pkg-target-link"
                type="text"
                value={targetHandle}
                onChange={(e) => setTargetHandle(e.target.value)}
                placeholder="e.g. https://instagram.com/yourbrand or Business Name"
                className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-700 focus:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-5">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-zinc-500">Qty</span>
                <div className="inline-flex h-10 items-center rounded-lg border border-zinc-300 bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-full w-9 items-center justify-center text-zinc-600 hover:text-zinc-950"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center font-mono text-sm font-semibold text-zinc-950 tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="flex h-full w-9 items-center justify-center text-zinc-600 hover:text-zinc-950"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap sm:flex-initial"
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    <span>
                      Add to Cart ·{' '}
                      <span className="font-mono tabular-nums">
                        {formatINR((activeVariant?.price ?? 0) * quantity)}
                      </span>
                    </span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
