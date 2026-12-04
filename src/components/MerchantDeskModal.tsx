import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Lock,
  MessageCircle,
  PlusCircle,
  RefreshCw,
  ShieldCheck,
  Wallet,
  X,
} from 'lucide-react';
import { BRAND_LOGO_URL, formatINR, MERCHANT_UPI_ID } from '../data/packages';

interface MerchantOrderRecord {
  orderId: string;
  subtotal: number;
  discountApplied: number;
  amount: number;
  items: Array<{
    packageTitle: string;
    variantLabel: string;
    quantity: number;
    unitPrice: number;
  }>;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  businessName: string;
  status: 'pending' | 'utr_submitted' | 'paid';
  utrNumber?: string;
  createdAt: number;
  paidAt?: string;
  source?: string;
}

interface MerchantTopupRecord {
  topupId: string;
  phone: string;
  holderName: string;
  amount: number;
  status: 'pending' | 'utr_submitted' | 'credited';
  utrNumber?: string;
  createdAt: number;
  creditedAt?: string;
}

interface MerchantWalletSummary {
  phone: string;
  holderName: string;
  balance: number;
  transactionCount: number;
}

interface OwnerWhatsAppAlertRecord {
  alertId: string;
  orderId: string;
  customerName: string;
  customerPhone: string;
  amount: number;
  paymentMethod: string;
  utrNumber?: string;
  messageText: string;
  waMeUrl: string;
  deliveryStatus: string;
  createdAt: string;
}

interface MerchantDeskModalProps {
  open: boolean;
  onClose: () => void;
}

export const MerchantDeskModal: React.FC<MerchantDeskModalProps> = ({ open, onClose }) => {
  // Keep auth Bearer token strictly in React memory (never localStorage/sessionStorage)
  const [bearerToken, setBearerToken] = useState<string | null>(null);
  const [needsFirstRunSetup, setNeedsFirstRunSetup] = useState<boolean>(false);
  const [authLoading, setAuthLoading] = useState<boolean>(false);
  const [passcodeInput, setPasscodeInput] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');

  const [activeTab, setActiveTab] = useState<'orders' | 'topups' | 'wallets' | 'alerts'>('orders');
  const [orders, setOrders] = useState<MerchantOrderRecord[]>([]);
  const [topups, setTopups] = useState<MerchantTopupRecord[]>([]);
  const [wallets, setWallets] = useState<MerchantWalletSummary[]>([]);
  const [ownerAlerts, setOwnerAlerts] = useState<OwnerWhatsAppAlertRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState<boolean>(false);
  const [actionError, setActionError] = useState<string>('');
  const [approvingId, setApprovingId] = useState<string | null>(null);

  const [adjustPhone, setAdjustPhone] = useState<string>('');
  const [adjustAmount, setAdjustAmount] = useState<string>('');
  const [adjustNote, setAdjustNote] = useState<string>('');
  const [adjustSuccess, setAdjustSuccess] = useState<string>('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || bearerToken) return;
    fetch('/api/admin/auth-state')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { needsFirstRunSetup?: boolean } | null) => {
        if (data && typeof data.needsFirstRunSetup === 'boolean') {
          setNeedsFirstRunSetup(data.needsFirstRunSetup);
        }
      })
      .catch(() => {});
  }, [open, bearerToken]);

  const fetchDeskData = useCallback(async (token: string) => {
    setLoadingOrders(true);
    setActionError('');
    try {
      const res = await fetch('/api/admin/orders', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        setBearerToken(null);
        return;
      }
      const data = (await res.json()) as {
        orders?: MerchantOrderRecord[];
        topups?: MerchantTopupRecord[];
        wallets?: MerchantWalletSummary[];
        ownerAlerts?: OwnerWhatsAppAlertRecord[];
        error?: string;
      };
      if (!res.ok) {
        setActionError(data.error || 'Could not load merchant desk data.');
        return;
      }
      setOrders(data.orders || []);
      setTopups(data.topups || []);
      setWallets(data.wallets || []);
      setOwnerAlerts(data.ownerAlerts || []);
    } catch {
      setActionError('Network error loading merchant desk.');
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  useEffect(() => {
    if (open && bearerToken) {
      void fetchDeskData(bearerToken);
      const poll = window.setInterval(() => {
        void fetchDeskData(bearerToken);
      }, 6000);
      return () => window.clearInterval(poll);
    }
  }, [open, bearerToken, fetchDeskData]);

  if (!open) return null;

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const endpoint = needsFirstRunSetup ? '/api/admin/setup' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setBearerToken(data.token);
      setNeedsFirstRunSetup(false);
      setPasscodeInput('');
    } catch {
      setAuthError('Unable to reach server.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleApproveOrder = async (orderId: string, utrNumber?: string) => {
    if (!bearerToken) return;
    setApprovingId(orderId);
    setActionError('');
    try {
      const res = await fetch('/api/admin/verify-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${bearerToken}`,
        },
        body: JSON.stringify({ orderId, utrNumber }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setActionError(data.error || 'Could not approve payment.');
        return;
      }
      await fetchDeskData(bearerToken);
    } catch {
      setActionError('Network error approving payment.');
    } finally {
      setApprovingId(null);
    }
  };

  const handleApproveTopup = async (topupId: string, utrNumber?: string) => {
    if (!bearerToken) return;
    setApprovingId(topupId);
    setActionError('');
    try {
      const res = await fetch('/api/admin/verify-topup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${bearerToken}`,
        },
        body: JSON.stringify({ topupId, utrNumber }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setActionError(data.error || 'Could not credit wallet top-up.');
        return;
      }
      await fetchDeskData(bearerToken);
    } catch {
      setActionError('Network error approving wallet top-up.');
    } finally {
      setApprovingId(null);
    }
  };

  const handleWalletAdjust = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bearerToken) return;
    setActionError('');
    setAdjustSuccess('');
    try {
      const res = await fetch('/api/admin/wallet-adjust', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${bearerToken}`,
        },
        body: JSON.stringify({
          phone: adjustPhone.trim(),
          amount: Number(adjustAmount),
          note: adjustNote.trim() || 'Merchant Wallet Credit',
        }),
      });
      const data = (await res.json()) as { ok?: boolean; balance?: number; error?: string };
      if (!res.ok) {
        setActionError(data.error || 'Could not credit wallet.');
        return;
      }
      setAdjustSuccess(`Credited wallet. New balance: ${formatINR(data.balance || 0)}`);
      setAdjustAmount('');
      setAdjustNote('');
      await fetchDeskData(bearerToken);
    } catch {
      setActionError('Network error adjusting wallet balance.');
    }
  };

  const pendingTopupCount = topups.filter((t) => t.status !== 'credited').length;
  const pendingOrderCount = orders.filter((o) => o.status !== 'paid').length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="merchant-desk-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-6 py-5">
          <div>
            <img
              src={BRAND_LOGO_URL}
              alt="WePromote"
              referrerPolicy="no-referrer"
              className="mb-2 h-7 w-auto object-contain"
            />
            <h3 id="merchant-desk-title" className="font-display text-xl font-bold text-zinc-950">
              Merchant UPI &amp; Wallet Verification Desk
            </h3>
            <p className="mt-0.5 text-xs text-zinc-500">
              Approve incoming payments &amp; wallet top-ups for{' '}
              <span className="font-mono text-zinc-800">{MERCHANT_UPI_ID}</span>.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close merchant desk"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {!bearerToken ? (
            <form onSubmit={handleAuthSubmit} className="mx-auto max-w-sm space-y-4 py-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-950">
                <Lock className="h-4 w-4 text-blue-700" />
                <span>
                  {needsFirstRunSetup
                    ? 'Set Merchant Desk Passcode (One-Time Setup)'
                    : 'Sign In to Merchant Desk'}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-zinc-600">
                {needsFirstRunSetup
                  ? 'Create a passcode (min 6 characters) to protect UPI order and wallet approvals. You can also set MERCHANT_ADMIN_PASSCODE in Secrets.'
                  : 'Enter your merchant passcode to manage incoming UPI orders and customer wallets.'}
              </p>

              {authError && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                  {authError}
                </p>
              )}

              <div>
                <label htmlFor="merchant-passcode" className="block text-xs font-semibold text-zinc-900">
                  Passcode
                </label>
                <input
                  id="merchant-passcode"
                  type="password"
                  required
                  minLength={6}
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Enter passcode"
                  className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm focus:border-blue-700 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="h-10 w-full rounded-lg bg-zinc-950 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60"
              >
                {authLoading
                  ? 'Verifying...'
                  : needsFirstRunSetup
                    ? 'Save Passcode & Open Desk'
                    : 'Unlock Merchant Desk'}
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab('orders')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      activeTab === 'orders'
                        ? 'bg-zinc-950 text-white'
                        : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    Orders ({orders.length})
                    {pendingOrderCount > 0 ? ` · ${pendingOrderCount} Pending` : ''}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('topups')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      activeTab === 'topups'
                        ? 'bg-zinc-950 text-white'
                        : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    Wallet Top-Ups ({topups.length})
                    {pendingTopupCount > 0 ? ` · ${pendingTopupCount} Pending` : ''}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('wallets')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      activeTab === 'wallets'
                        ? 'bg-zinc-950 text-white'
                        : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    Wallets ({wallets.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('alerts')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      activeTab === 'alerts'
                        ? 'bg-emerald-700 text-white'
                        : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Owner WhatsApp ({ownerAlerts.length})</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void fetchDeskData(bearerToken)}
                    disabled={loadingOrders}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 text-xs font-semibold text-zinc-800 hover:bg-zinc-50"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${loadingOrders ? 'animate-spin' : ''}`} />
                    <span>Refresh</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setBearerToken(null)}
                    className="inline-flex h-8 items-center rounded-lg border border-zinc-200 px-3 text-xs font-medium text-zinc-600 hover:bg-zinc-100"
                  >
                    Lock
                  </button>
                </div>
              </div>

              {actionError && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                  {actionError}
                </p>
              )}

              {activeTab === 'orders' ? (
                orders.length === 0 ? (
                  <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-10 text-center text-xs text-zinc-500">
                    No active checkout sessions yet. When a customer initiates UPI or Wallet checkout, their order appears here.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {orders.map((ord) => (
                      <div
                        key={ord.orderId}
                        className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="font-mono font-bold text-zinc-950">#{ord.orderId}</span>
                            <span className="ml-2 font-mono text-sm font-bold text-blue-700 tabular-nums">
                              {formatINR(ord.amount)}
                            </span>
                          </div>
                          <span
                            className={`text-xs font-semibold ${
                              ord.status === 'paid'
                                ? 'text-emerald-700'
                                : ord.status === 'utr_submitted'
                                  ? 'text-amber-700'
                                  : 'text-zinc-600'
                            }`}
                          >
                            {ord.status === 'paid'
                              ? 'Paid & Confirmed'
                              : ord.status === 'utr_submitted'
                                ? 'UTR Submitted — Review'
                                : 'Awaiting Payment'}
                          </span>
                        </div>

                        <p className="mt-1 text-xs text-zinc-600">
                          {ord.customerName} · {ord.customerPhone} · {ord.customerEmail}
                        </p>
                        {ord.utrNumber && (
                          <p className="mt-1 font-mono text-xs font-medium text-zinc-800">
                            Ref / UTR: {ord.utrNumber}
                          </p>
                        )}

                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-2.5">
                          <span className="text-xs text-zinc-500">
                            {ord.items.map((i) => `${i.packageTitle} ×${i.quantity}`).join(', ')}
                          </span>

                          {ord.status === 'paid' ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span>Confirmed</span>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => void handleApproveOrder(ord.orderId, ord.utrNumber)}
                              disabled={approvingId === ord.orderId}
                              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
                            >
                              <ShieldCheck className="h-3.5 w-3.5" />
                              <span>
                                {approvingId === ord.orderId
                                  ? 'Approving...'
                                  : 'Mark Paid & Confirm'}
                              </span>
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )
              ) : activeTab === 'topups' ? (
                topups.length === 0 ? (
                  <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-10 text-center text-xs text-zinc-500">
                    No wallet UPI top-up requests yet.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {topups.map((tu) => (
                      <div
                        key={tu.topupId}
                        className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="font-mono font-bold text-zinc-950">#{tu.topupId}</span>
                            <span className="ml-2 font-mono text-sm font-bold text-blue-700 tabular-nums">
                              {formatINR(tu.amount)}
                            </span>
                          </div>
                          <span
                            className={`text-xs font-semibold ${
                              tu.status === 'credited'
                                ? 'text-emerald-700'
                                : tu.status === 'utr_submitted'
                                  ? 'text-amber-700'
                                  : 'text-zinc-600'
                            }`}
                          >
                            {tu.status === 'credited'
                              ? 'Credited to Wallet'
                              : tu.status === 'utr_submitted'
                                ? 'UTR Submitted — Review'
                                : 'Awaiting UPI Payment'}
                          </span>
                        </div>

                        <p className="mt-1 text-xs text-zinc-600">
                          {tu.holderName} · +91 {tu.phone}
                        </p>
                        {tu.utrNumber && (
                          <p className="mt-1 font-mono text-xs font-medium text-zinc-800">
                            UTR: {tu.utrNumber}
                          </p>
                        )}

                        <div className="mt-2.5 flex justify-end border-t border-zinc-200 pt-2.5">
                          {tu.status === 'credited' ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span>Wallet Credited</span>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => void handleApproveTopup(tu.topupId, tu.utrNumber)}
                              disabled={approvingId === tu.topupId}
                              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
                            >
                              <ShieldCheck className="h-3.5 w-3.5" />
                              <span>
                                {approvingId === tu.topupId
                                  ? 'Crediting...'
                                  : 'Approve & Credit Wallet'}
                              </span>
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )
              ) : activeTab === 'wallets' ? (
                <div className="space-y-4">
                  <form
                    onSubmit={handleWalletAdjust}
                    className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 space-y-3"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-zinc-950">
                      <PlusCircle className="h-4 w-4 text-blue-700" />
                      <span>Direct Credit Customer Wallet (Offline Deposit / Promo Credit)</span>
                    </div>

                    {adjustSuccess && (
                      <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
                        {adjustSuccess}
                      </p>
                    )}

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      <input
                        type="tel"
                        required
                        value={adjustPhone}
                        onChange={(e) => setAdjustPhone(e.target.value)}
                        placeholder="10-digit Mobile"
                        aria-label="Customer mobile number"
                        className="h-9 rounded-lg border border-zinc-300 bg-white px-3 text-xs focus:border-blue-700 focus:outline-none"
                      />
                      <input
                        type="number"
                        required
                        min={0.01}
                        max={100000}
                        step="any"
                        value={adjustAmount}
                        onChange={(e) => setAdjustAmount(e.target.value)}
                        placeholder="Amount (₹)"
                        aria-label="Credit amount in INR"
                        className="h-9 rounded-lg border border-zinc-300 bg-white px-3 font-mono text-xs focus:border-blue-700 focus:outline-none"
                      />
                      <input
                        type="text"
                        value={adjustNote}
                        onChange={(e) => setAdjustNote(e.target.value)}
                        placeholder="Note (e.g. NEFT / Ad Bonus)"
                        aria-label="Credit note"
                        className="h-9 rounded-lg border border-zinc-300 bg-white px-3 text-xs focus:border-blue-700 focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex h-9 items-center rounded-lg bg-zinc-950 px-4 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      Credit Wallet Now
                    </button>
                  </form>

                  {wallets.length === 0 ? (
                    <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-8 text-center text-xs text-zinc-500">
                      No customer wallets created yet.
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {wallets.map((w) => (
                        <div
                          key={w.phone}
                          className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 text-xs"
                        >
                          <div className="flex items-center gap-2.5">
                            <Wallet className="h-4 w-4 text-blue-700" />
                            <div>
                              <p className="font-semibold text-zinc-950">{w.holderName}</p>
                              <p className="font-mono text-zinc-500">
                                +91 {w.phone} · {w.transactionCount} txns
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-sm font-bold text-zinc-950 tabular-nums">
                              {formatINR(w.balance)}
                            </span>
                            <button
                              type="button"
                              onClick={() => setAdjustPhone(w.phone)}
                              className="rounded border border-zinc-300 px-2.5 py-1 font-semibold text-zinc-700 hover:bg-zinc-50"
                            >
                              Select
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-emerald-950">
                    <p className="font-semibold">
                      Live Owner WhatsApp &amp; Order Feed · +91 7303066575
                    </p>
                    <p className="mt-1 leading-relaxed text-emerald-900/80">
                      Every order, UPI UTR submission, and wallet checkout is logged here automatically in real time (refreshes every 6s) and prepared for instant WhatsApp follow-up on +91 7303066575.
                    </p>
                  </div>

                  {ownerAlerts.length === 0 ? (
                    <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-10 text-center text-xs text-zinc-500">
                      No order alerts triggered yet. When a customer places an order, it automatically appears here.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {ownerAlerts.map((alert) => (
                        <div
                          key={alert.alertId}
                          className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="font-mono font-bold text-zinc-950">
                                #{alert.orderId}
                              </span>
                              <span className="ml-2 font-mono font-bold text-blue-700 tabular-nums">
                                {formatINR(alert.amount)}
                              </span>
                            </div>
                            <span className="font-semibold text-emerald-700">
                              Auto-Logged
                            </span>
                          </div>

                          <p className="mt-1 text-zinc-600">
                            {alert.customerName} ({alert.customerPhone}) · {alert.paymentMethod} ·{' '}
                            {alert.createdAt}
                          </p>

                          <pre className="mt-2.5 max-h-36 overflow-y-auto whitespace-pre-wrap rounded-lg border border-zinc-200 bg-white p-3 font-mono text-[11px] leading-relaxed text-zinc-800">
                            {alert.messageText}
                          </pre>

                          <div className="mt-2.5 flex justify-end">
                            <a
                              href={alert.waMeUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-700"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              <span>Open on WhatsApp (+91 7303066575)</span>
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
