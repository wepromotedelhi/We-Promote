import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  Copy,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  buildUpiDeepLink,
  formatINR,
  MERCHANT_UPI_ID,
  MERCHANT_UPI_NAME,
} from '../data/packages';
import { CartItem, WalletAccountSummary } from '../types/store';

interface UpiPaymentGatewayProps {
  mode?: 'order' | 'wallet-topup';
  orderId: string;
  amount: number;
  items?: CartItem[];
  couponCode?: string | null;
  customerName: string;
  customerPhone?: string;
  customerEmail?: string;
  businessName?: string;
  walletToken?: string | null;
  onWalletSynced?: (account: WalletAccountSummary) => void;
  onConfirmUtr: (utrNumber: string, autoDetected: boolean, verifiedAmount?: number) => void;
  onBack: () => void;
}

export const UpiPaymentGateway: React.FC<UpiPaymentGatewayProps> = ({
  mode = 'order',
  orderId,
  amount,
  items = [],
  couponCode = null,
  customerName,
  customerPhone = '',
  customerEmail = '',
  businessName = '',
  walletToken = null,
  onWalletSynced,
  onConfirmUtr,
  onBack,
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [authoritativeAmount, setAuthoritativeAmount] = useState<number>(amount);
  const [sessionError, setSessionError] = useState<string>('');
  const [webhookReady, setWebhookReady] = useState<boolean>(false);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [utrInput, setUtrInput] = useState('');
  const [utrError, setUtrError] = useState('');
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [lastCheckNote, setLastCheckNote] = useState<string>(
    'Checking automatically for UPI confirmation...'
  );
  const [submittingUtr, setSubmittingUtr] = useState(false);
  const confirmedRef = useRef(false);

  useEffect(() => {
    setAuthoritativeAmount(amount);
  }, [amount]);

  const upiUri = useMemo(
    () =>
      buildUpiDeepLink({
        amount: authoritativeAmount,
        orderId,
        note:
          mode === 'wallet-topup'
            ? `WePromote Wallet ${orderId} - ${customerName}`
            : `WePromote ${orderId} - ${customerName}`,
      }),
    [authoritativeAmount, orderId, customerName, mode]
  );

  // Generate scannable UPI QR directly for chhayainfo@ptaxis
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

  // Register server-authoritative payment session for package orders
  useEffect(() => {
    if (mode !== 'order') return;
    let active = true;
    setSessionError('');

    fetch('/api/payments/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId,
        items: items.map((it) => ({
          packageId: it.packageId,
          variantId: it.variantId,
          quantity: it.quantity,
        })),
        couponCode,
        customerName,
        customerPhone,
        customerEmail,
        businessName,
      }),
    })
      .then(async (res) => {
        const data = (await res.json()) as {
          ok?: boolean;
          amount?: number;
          error?: string;
        };
        if (!active) return;
        if (!res.ok) {
          setSessionError(data.error || 'Could not initialize secure UPI session.');
          return;
        }
        if (typeof data.amount === 'number' && data.amount > 0) {
          setAuthoritativeAmount(data.amount);
        }
      })
      .catch(() => {
        if (active) {
          setSessionError('Unable to reach payment verification server.');
        }
      });

    return () => {
      active = false;
    };
  }, [mode, orderId, items, couponCode, customerName, customerPhone, customerEmail, businessName]);

  const checkPaymentStatus = useCallback(
    async (triggeredByUserReturn = false) => {
      if (confirmedRef.current) return;
      setCheckingStatus(true);
      try {
        if (mode === 'wallet-topup') {
          if (!walletToken) return;
          const [meRes, healthRes] = await Promise.all([
            fetch('/api/wallet/me', {
              headers: { Authorization: `Bearer ${walletToken}` },
            }),
            fetch('/api/health').catch(() => null),
          ]);
          if (healthRes && healthRes.ok) {
            const hData = (await healthRes.json()) as { webhookConfigured?: boolean };
            if (typeof hData.webhookConfigured === 'boolean') {
              setWebhookReady(hData.webhookConfigured);
            }
          }
          if (!meRes.ok) return;
          const meData = (await meRes.json()) as { wallet?: WalletAccountSummary };
          if (meData.wallet) {
            onWalletSynced?.(meData.wallet);
            const matched = meData.wallet.topups.find((t) => t.topupId === orderId);
            if (matched && matched.status === 'credited' && !confirmedRef.current) {
              confirmedRef.current = true;
              onConfirmUtr(
                matched.utrNumber || `VERIFIED-${orderId.slice(4)}`,
                true,
                matched.amount
              );
              return;
            }
          }
        } else {
          const res = await fetch(`/api/payments/status/${encodeURIComponent(orderId)}`);
          if (!res.ok) return;
          const data = (await res.json()) as {
            status?: string;
            amount?: number;
            utrNumber?: string;
            webhookConfigured?: boolean;
          };

          if (typeof data.webhookConfigured === 'boolean') {
            setWebhookReady(data.webhookConfigured);
          }

          if (data.status === 'paid' && !confirmedRef.current) {
            confirmedRef.current = true;
            onConfirmUtr(
              data.utrNumber || `VERIFIED-${orderId.slice(3)}`,
              true,
              data.amount
            );
            return;
          }
        }

        const timeLabel = new Date().toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
        setLastCheckNote(
          triggeredByUserReturn
            ? `Returned from UPI app (${timeLabel}) — awaiting verification`
            : `Last check ${timeLabel} · Listening for UPI confirmation`
        );
      } catch {
        // Ignore transient poll hiccups
      } finally {
        setCheckingStatus(false);
      }
    },
    [mode, orderId, walletToken, onWalletSynced, onConfirmUtr]
  );

  // Automatic polling + instant check when returning from mobile UPI app
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void checkPaymentStatus(false);
      }
    }, 3500);

    const handleReturn = () => {
      if (document.visibilityState === 'visible') {
        void checkPaymentStatus(true);
      }
    };

    const handleFocus = () => {
      void checkPaymentStatus(true);
    };

    document.addEventListener('visibilitychange', handleReturn);
    window.addEventListener('focus', handleFocus);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleReturn);
      window.removeEventListener('focus', handleFocus);
    };
  }, [checkPaymentStatus]);

  const handleCopyUpi = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(MERCHANT_UPI_ID).catch(() => {});
    }
    setCopiedUpi(true);
    window.setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUtrError('');
    const cleaned = utrInput.trim().toUpperCase();

    if (!/^[A-Z0-9]{10,24}$/.test(cleaned) || /^(.)\1+$/.test(cleaned)) {
      setUtrError(
        'Enter a genuine 12-digit UPI UTR / Reference ID from GPay, PhonePe, Paytm, or BHIM.'
      );
      return;
    }

    setSubmittingUtr(true);
    try {
      if (mode === 'wallet-topup') {
        if (!walletToken) {
          setUtrError('Wallet session expired. Please unlock your wallet again.');
          return;
        }
        const res = await fetch('/api/wallet/topup/submit-utr', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${walletToken}`,
          },
          body: JSON.stringify({ topupId: orderId, utrNumber: cleaned }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          wallet?: WalletAccountSummary;
          topup?: { utrNumber?: string; amount?: number };
        };
        if (!res.ok) {
          setUtrError(data.error || 'Could not verify UTR. Please check and retry.');
          return;
        }
        if (data.wallet) {
          onWalletSynced?.(data.wallet);
        }
        confirmedRef.current = true;
        onConfirmUtr(
          data.topup?.utrNumber || cleaned,
          false,
          data.topup?.amount ?? authoritativeAmount
        );
        return;
      }

      const res = await fetch('/api/payments/confirm-utr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, utrNumber: cleaned }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        utrNumber?: string;
        amount?: number;
      };

      if (!res.ok) {
        setUtrError(data.error || 'Could not verify UTR. Please check and retry.');
        return;
      }

      confirmedRef.current = true;
      onConfirmUtr(data.utrNumber || cleaned, false, data.amount ?? authoritativeAmount);
    } catch {
      setUtrError('Network error verifying UTR with server. Please retry.');
    } finally {
      setSubmittingUtr(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
          <span>{mode === 'wallet-topup' ? 'Wallet Top-Up Reference' : 'Order Reference'}</span>
          <span className="font-mono font-semibold text-zinc-900">#{orderId}</span>
        </div>
        <div className="mt-2 flex items-baseline justify-between gap-2 border-t border-zinc-200 pt-2">
          <span className="text-xs font-medium text-zinc-600">Verified Payable Amount</span>
          <span className="font-mono text-xl font-bold text-zinc-950 tabular-nums">
            {formatINR(authoritativeAmount)}
          </span>
        </div>
      </div>

      {sessionError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
          {sessionError}
        </div>
      )}

      {/* Live Scannable Direct UPI QR Code */}
      <div className="flex flex-col items-center rounded-xl border border-zinc-200 bg-white p-5 text-center">
        <span className="text-xs font-semibold text-zinc-900">
          Scan Direct UPI QR Code
        </span>
        <span className="mt-0.5 text-[11px] text-zinc-500">
          Google Pay · PhonePe · Paytm · BHIM · Axis Pay
        </span>

        <div className="mt-4 flex h-48 w-48 items-center justify-center rounded-xl border border-zinc-200 bg-white p-2 shadow-xs">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt={`UPI QR code to pay ${formatINR(authoritativeAmount)} to ${MERCHANT_UPI_ID}`}
              className="h-full w-full object-contain"
            />
          ) : (
            <span className="text-xs text-zinc-400">Generating UPI QR...</span>
          )}
        </div>

        <div className="mt-4 flex w-full items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2">
          <div className="min-w-0 text-left">
            <span className="block text-[10px] font-medium text-zinc-500">
              Official UPI ID ({MERCHANT_UPI_NAME})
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
          onClick={() => {
            setLastCheckNote('Waiting for you to return from your UPI app...');
          }}
          className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-zinc-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
        >
          <Smartphone className="h-4 w-4" />
          <span>Open UPI App on Mobile</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>

        {/* Auto-check status bar */}
        <div className="mt-3 flex w-full items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-left">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-zinc-800">
              {webhookReady
                ? 'Live UPI Auto-Detection Active'
                : 'Auto-Check on App Return & Merchant Approval'}
            </p>
            <p className="truncate text-[11px] text-zinc-500">{lastCheckNote}</p>
          </div>
          <button
            type="button"
            onClick={() => void checkPaymentStatus(true)}
            disabled={checkingStatus}
            aria-label="Check payment status now"
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-zinc-300 bg-white px-2.5 text-[11px] font-semibold text-zinc-800 hover:bg-zinc-100 disabled:opacity-50"
          >
            <RefreshCw className={`h-3 w-3 ${checkingStatus ? 'animate-spin' : ''}`} />
            <span>Check</span>
          </button>
        </div>
      </div>

      {/* Protected UTR Confirmation Form */}
      <form
        id="upi-utr-form"
        onSubmit={handleVerifySubmit}
        className="rounded-xl border border-zinc-200 bg-white p-4"
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900">
          <ShieldCheck className="h-4 w-4 text-blue-700" />
          <span>Confirm with 12-Digit UPI UTR Number</span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-zinc-500">
          After paying to <span className="font-mono text-zinc-800">{MERCHANT_UPI_ID}</span>,{' '}
          {mode === 'wallet-topup'
            ? 'your wallet balance updates automatically once approved—or enter your 12-digit UTR below.'
            : 'your order confirms automatically once approved—or enter your 12-digit UTR below.'}{' '}
          Duplicate UTRs are automatically blocked.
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
            disabled={submittingUtr}
            className="h-10 flex-1 rounded-lg bg-blue-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-60"
          >
            {submittingUtr
              ? 'Verifying...'
              : mode === 'wallet-topup'
                ? 'Submit UTR & Credit Wallet'
                : 'Submit UTR & Confirm Order'}
          </button>
        </div>
      </form>
    </div>
  );
};
