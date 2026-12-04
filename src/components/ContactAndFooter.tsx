import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { UI_COPY } from '../data/agencyData';
import { BRAND_LOGO_URL } from '../data/packages';
import { InfoDocumentKey, LanguageCode } from '../types/store';

interface ContactAndFooterProps {
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  onOpenDocument: (doc: InfoDocumentKey) => void;
  onOpenOrderLookup: () => void;
  onOpenMerchantDesk: () => void;
  onOpenWallet: () => void;
  prefilledTopic: string | null;
}

const SERVICE_OPTIONS = [
  'Social Media Starter Package',
  'Google Listing / Reviews Pack',
  'WhatsApp Marketing & Promo Video',
  'Website Design & SEO',
  'Instagram & YouTube Growth',
  'LinkedIn & Catalog Design',
  'Career Application',
  'Digital Marketing Training Batch',
  'Partnership / Founder Enquiry',
  'General Agency Enquiry',
];

export const ContactAndFooter: React.FC<ContactAndFooterProps> = ({
  language,
  onChangeLanguage,
  onOpenDocument,
  onOpenOrderLookup,
  onOpenMerchantDesk,
  onOpenWallet,
  prefilledTopic,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Social Media Starter Package');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const copy = UI_COPY[language];

  useEffect(() => {
    if (prefilledTopic) {
      setService(prefilledTopic);
      setSubmitted(false);
    }
  }, [prefilledTopic]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[+\d\s-]{8,15}$/.test(phone.trim())) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      <section id="contact" className="border-b border-zinc-200 bg-[#FAFAFA] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wide text-zinc-500">
                Direct Agency Support · Naraina Vihar, New Delhi
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl text-balance">
                Contact Us for Custom Growth Campaigns.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Need a bundled monthly retainer, custom website quote, or help choosing the right package? Speak directly with our New Delhi campaign coordinators.
              </p>

              <div className="mt-7 space-y-4 rounded-xl border border-zinc-200 bg-white p-5 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                  <div className="font-mono text-zinc-900">
                    <a href="tel:+917303066575" className="block hover:text-blue-700">
                      +91 7303066575
                    </a>
                    <a href="tel:+919811959469" className="mt-1 block hover:text-blue-700">
                      +91 9811959469
                    </a>
                    <a href="tel:01141414663" className="mt-1 block hover:text-blue-700">
                      011-41414663
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-zinc-100 pt-4">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                  <div className="text-zinc-900">
                    <a href="mailto:info@wepromote.co.in" className="block hover:text-blue-700">
                      info@wepromote.co.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-zinc-100 pt-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                  <p className="leading-relaxed text-zinc-600">
                    A 17 Basement Naraina Vihar Main Road, New Delhi, 110028
                  </p>
                </div>

                <div className="border-t border-zinc-100 pt-4">
                  <a
                    href="https://wa.me/917303066575?text=Hello%20WePromote%2C%20I%20would%20like%20to%20discuss%20digital%20marketing%20packages."
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat Directly on WhatsApp (+91 7303066575)</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8">
                {submitted ? (
                  <div className="py-8 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                    <h3 className="font-display mt-3 text-xl font-bold text-zinc-950">
                      Enquiry Received
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600">
                      Thank you for reaching out to WePromote. A strategist will call or WhatsApp you within 2 business hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 inline-flex h-10 items-center rounded-lg bg-zinc-950 px-5 text-xs font-semibold text-white hover:bg-zinc-800"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="font-display text-lg font-bold text-zinc-950">
                      Request a Callback or Custom Quote
                    </h3>

                    {error && (
                      <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="c-name" className="block text-xs font-semibold text-zinc-900">
                          Full Name *
                        </label>
                        <input
                          id="c-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm focus:border-blue-700 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="c-phone" className="block text-xs font-semibold text-zinc-900">
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="c-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98119 59469"
                          className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm focus:border-blue-700 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="c-email" className="block text-xs font-semibold text-zinc-900">
                          Email Address *
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.in"
                          className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm focus:border-blue-700 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="c-service" className="block text-xs font-semibold text-zinc-900">
                          Package / Topic Interest
                        </label>
                        <select
                          id="c-service"
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm focus:border-blue-700 focus:outline-none"
                        >
                          {SERVICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="c-msg" className="block text-xs font-semibold text-zinc-900">
                        Project Brief or Goals
                      </label>
                      <textarea
                        id="c-msg"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share your brand link, city, or campaign goals..."
                        className="mt-1.5 w-full rounded-lg border border-zinc-300 p-3 text-sm focus:border-blue-700 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex h-11 items-center gap-2 rounded-lg bg-blue-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Enquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-zinc-950 text-zinc-300">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <a
                href="#top"
                aria-label="WePromote home"
                className="inline-flex rounded-lg bg-white px-3 py-1.5"
              >
                <img
                  src={BRAND_LOGO_URL}
                  alt="WePromote"
                  referrerPolicy="no-referrer"
                  className="h-9 w-auto object-contain"
                />
              </a>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {copy.footerBio}
              </p>

              <div className="mt-5 flex items-center gap-3 text-xs">
                <a
                  href="https://www.instagram.com/wepromote.in"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-zinc-800 px-3 py-1.5 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
                >
                  Instagram
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-zinc-800 px-3 py-1.5 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
                >
                  Facebook
                </a>
              </div>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold tracking-wide text-white">Quick Links</h3>
              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
                <a href="#shop" className="text-zinc-400 hover:text-white">
                  Shop
                </a>
                <button
                  type="button"
                  onClick={() => onOpenDocument('about')}
                  className="text-left text-zinc-400 hover:text-white"
                >
                  About Us
                </button>
                <a href="#contact" className="text-zinc-400 hover:text-white">
                  Contact Us
                </a>
                <button
                  type="button"
                  onClick={() => onOpenDocument('privacy')}
                  className="text-left text-zinc-400 hover:text-white"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDocument('terms')}
                  className="text-left text-zinc-400 hover:text-white"
                >
                  Term &amp; Condition
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDocument('refund')}
                  className="text-left text-zinc-400 hover:text-white"
                >
                  Refund Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDocument('careers')}
                  className="text-left text-zinc-400 hover:text-white"
                >
                  Careers
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDocument('training')}
                  className="text-left text-zinc-400 hover:text-white"
                >
                  Training
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDocument('ceo')}
                  className="text-left text-zinc-400 hover:text-white"
                >
                  CEO &amp; Founder
                </button>
                <button
                  type="button"
                  onClick={onOpenOrderLookup}
                  className="text-left text-zinc-400 hover:text-white"
                >
                  Track Order
                </button>
                <button
                  type="button"
                  onClick={onOpenWallet}
                  className="text-left text-zinc-400 hover:text-white"
                >
                  My Wallet
                </button>
                <button
                  type="button"
                  onClick={onOpenMerchantDesk}
                  className="text-left text-zinc-400 hover:text-white"
                >
                  Merchant Desk
                </button>
              </div>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold tracking-wide text-white">Contact Us</h3>
              <div className="mt-4 space-y-2 text-sm text-zinc-400">
                <p className="font-mono text-zinc-300">+91 7303066575</p>
                <p className="font-mono text-zinc-300">+91 9811959469</p>
                <p>info@wepromote.co.in</p>
                <p className="pt-1 text-xs leading-relaxed text-zinc-500">
                  A 17 Basement Naraina Vihar Main Road, New Delhi, 110028
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-zinc-800 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
            <p>© 2025 Designed &amp; Developed by We Promote</p>
            <div className="flex items-center gap-2">
              <label htmlFor="lang-select" className="sr-only">
                Language
              </label>
              <select
                id="lang-select"
                value={language}
                onChange={(e) => onChangeLanguage(e.target.value as LanguageCode)}
                className="h-8 rounded border border-zinc-800 bg-zinc-900 px-2.5 text-xs text-zinc-300 focus:border-zinc-600 focus:outline-none"
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी (Hindi)</option>
              </select>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
