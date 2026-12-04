import React, { useState } from 'react';
import { Check, Copy, Menu, ShoppingBag, Wallet, X } from 'lucide-react';
import { UI_COPY } from '../data/agencyData';
import { BRAND_LOGO_URL, formatINR } from '../data/packages';
import { LanguageCode } from '../types/store';

interface NavbarProps {
  language: LanguageCode;
  cartCount: number;
  cartTotal: number;
  walletBalance: number | null;
  onOpenCart: () => void;
  onOpenWallet: () => void;
  promoBannerVisible: boolean;
  onDismissPromo: () => void;
  onApplyFirst100: () => void;
  couponApplied: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  cartCount,
  cartTotal,
  walletBalance,
  onOpenCart,
  onOpenWallet,
  promoBannerVisible,
  onDismissPromo,
  onApplyFirst100,
  couponApplied,
}) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const copy = UI_COPY[language];
  const navLinks = [
    { label: copy.navShop, href: '#shop' },
    { label: copy.navReview, href: '#client-review' },
    { label: copy.navVideo, href: '#sample-video' },
    { label: copy.navClients, href: '#our-clients' },
    { label: copy.navContact, href: '#contact' },
  ];

  const handleCopyAndApply = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('FIRST100').catch(() => {});
    }
    onApplyFirst100();
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm">
      {promoBannerVisible && (
        <div className="flex h-9 items-center justify-between border-b border-zinc-800 bg-zinc-950 px-4 text-xs text-zinc-100 sm:px-6">
          <div className="mx-auto flex items-center gap-3 overflow-hidden">
            <p className="truncate font-medium">
              {copy.promoPrefix}{' '}
              <span className="font-mono font-semibold text-white">FIRST100</span>{' '}
              {copy.promoSuffix}
            </p>
            <button
              type="button"
              onClick={handleCopyAndApply}
              className="inline-flex shrink-0 items-center gap-1.5 rounded bg-blue-700 px-2.5 py-0.5 text-[11px] font-medium text-white transition-colors hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
            >
              {copiedCode || couponApplied ? (
                <>
                  <Check className="h-3 w-3" />
                  <span>{couponApplied ? 'Applied' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Apply Code</span>
                </>
              )}
            </button>
          </div>
          <button
            type="button"
            onClick={onDismissPromo}
            aria-label="Dismiss promotional banner"
            className="ml-2 shrink-0 rounded p-1 text-zinc-400 transition-colors hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <header className="border-b border-zinc-200">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          <a
            href="#top"
            aria-label="WePromote home"
            className="inline-flex items-center whitespace-nowrap shrink-0"
          >
            <img
              src={BRAND_LOGO_URL}
              alt="WePromote"
              referrerPolicy="no-referrer"
              className="h-10 w-auto object-contain"
            />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-zinc-600 md:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 transition-colors hover:text-zinc-950 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-zinc-950 after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenWallet}
              aria-label="Open WePromote Wallet"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3.5 text-xs font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0"
            >
              <Wallet className="h-4 w-4 text-blue-700 shrink-0" />
              <span className="font-mono tabular-nums">
                {walletBalance !== null ? formatINR(walletBalance) : 'Wallet'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart with ${cartCount} items`}
              className="inline-flex h-10 items-center gap-2.5 rounded-lg bg-blue-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" />
              <span className="font-mono tabular-nums">{formatINR(cartTotal)}</span>
              <span className="text-blue-200" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums">{cartCount}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition-colors hover:bg-zinc-100 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-zinc-200 bg-white px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>
    </div>
  );
};
