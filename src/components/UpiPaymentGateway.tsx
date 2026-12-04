import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, ExternalLink, ShieldCheck, Smartphone } from 'lucide-react';
import {
  buildUpiDeepLink,
  formatINR,
  MERCHANT_UPI_ID,
  MERCHANT_UPI_NAME,
} from '../data/packages';

interface UpiPaymentGatewayProps {
  orderId: string;
  amount: number;
  customerName: string;
  onConfirmUtr: (utrNumber: string) => void;
  onBack: () => void;
}

export const UpiPaymentGateway: React.FC<UpiPaymentGatewayProps> = ({
  orderId,
  amount,
  customerName,
  onConfirmUtr,
  onBack,
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [utrInput, setUtrInput] = useState('');
  const [utrError, setUtrError] = useState('');

  const upiUri = useMemo(
    () =>
      buildUpiDeepLink({
        amount,
        orderId,
        note: `WePromote ${orderId} - ${customerName}`,
      }),
    [amount, orderId, customerName]
  );

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(upiUri, {
      width: 240,
      margin: 2,
      color: {
        dark: '#09090B',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [upiUri]);

  const handleCopyUpi = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(MERCHANT_UPI_ID).catch(() => {});
    }
    setCopiedUpi(true);
    window.setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUtrError('');
    const cleaned = utrInput.trim().toUpperCase();

    if (!/^[A-Z0-9]{10,24}$/.test(cleaned)) {
      setUtrError(
        'Enter your valid 12-digit UPI UTR / Transaction Reference ID from GPay, PhonePe, Paytm, or BHIM.'
      );
      return;
    }

    onConfirmUtr(cleaned);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
          <span>Order Reference</span>
          <span className="font-mono font-semibold text-zinc-900">#{orderId}</span>
        </div>
        <div className="mt-2 flex items-baseline justify-between gap-2 border-t border-zinc-200 pt-2">
          <span className="text-xs font-medium text-zinc-600">Amount Payable</span>
          <span className="font-mono text-xl font-bold text-zinc-950 tabular-nums">
            {formatINR(amount)}
          </span>
        </div>
      </div>

      {/* Live Scannable UPI QR Code */}
      <div className="flex flex-col items-center rounded-xl border border-zinc-200 bg-white p-5 text-center">
        <span className="text-xs font-semibold text-zinc-900">
          Scan QR with Any UPI App
        </span>
        <span className="mt-0.5 text-[11px] text-zinc-500">
          Google Pay · PhonePe · Paytm · BHIM · Axis Pay
        </span>

        <div className="mt-4 flex h-48 w-48 items-center justify-center rounded-xl border border-zinc-200 bg-white p-2 shadow-xs">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt={`UPI QR code to pay ${formatINR(amount)} to ${MERCHANT_UPI_ID}`}
              className="h-full w-full object-contain"
            />
          ) : (
            <span className="text-xs text-zinc-400">Generating UPI QR...</span>
          )}
        </div>

        <div className="mt-4 flex w-full items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2">
          <div className="min-w-0 text-left">
            <span className="block text-[10px] font-medium text-zinc-500">
              Merchant UPI ID ({MERCHANT_UPI_NAME})
            </span>
            <span className="block truncate font-mono text-xs font-semibold text-zinc-950">
              {MERCHANT_UPI_ID}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopyUpi}
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-zinc-300 bg-white px-2.5 text-[11px] font-semibold text-zinc-800 hover:bg-zinc-100"
          >
            {copiedUpi ? (
              <>
                <Check className="h-3 w-3 text-emerald-600" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <a
          href={upiUri}
          className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-zinc-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
        >
          <Smartphone className="h-4 w-4" />
          <span>Open UPI App on Mobile</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* UTR Confirmation Form */}
      <form
        id="upi-utr-form"
        onSubmit={handleVerifySubmit}
        className="rounded-xl border border-zinc-200 bg-white p-4"
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900">
          <ShieldCheck className="h-4 w-4 text-blue-700" />
          <span>Step 2: Enter UPI UTR / Reference Number</span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-zinc-500">
          After completing payment to <span className="font-mono text-zinc-800">{MERCHANT_UPI_ID}</span>, enter the 12-digit UTR / Ref ID shown in your UPI app receipt to confirm your order.
        </p>

        {utrError && (
          <p className="mt-2.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
            {utrError}
          </p>
        )}

        <div className="mt-3">
          <label htmlFor="upi-utr-input" className="sr-only">
            12-digit UPI UTR or Transaction Reference Number
          </label>
          <input
            id="upi-utr-input"
            type="text"
            required
            value={utrInput}
            onChange={(e) => setUtrInput(e.target.value)}
            placeholder="e.g. 433819204512"
            className="h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 font-mono text-sm uppercase tracking-wider text-zinc-950 placeholder:normal-case placeholder:tracking-normal placeholder:text-zinc-400 focus:border-blue-700 focus:outline-none"
          />
        </div>

        <div className="mt-3 flex gap-2.5">
          <button
            type="button"
            onClick={onBack}
            className="h-10 rounded-lg border border-zinc-300 bg-white px-4 text-xs font-semibold text-zinc-700 hover:bg-zinc-100"
          >
            Back
          </button>
          <button
            type="submit"
            className="h-10 flex-1 rounded-lg bg-blue-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-800"
          >
            Verify UTR &amp; Confirm Order
          </button>
        </div>
      </form>
    </div>
  );
};
