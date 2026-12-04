import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Lock,
  Plus,
  RefreshCw,
  Wallet,
  X,
} from 'lucide-react';
import {
  BRAND_LOGO_URL,
  formatINR,
  MERCHANT_UPI_ID,
} from '../data/packages';
import { WalletAccountSummary, WalletTopupSession } from '../types/store';
import { UpiPaymentGateway } from './UpiPaymentGateway';

interface WalletModalProps {
  open: boolean;
  onClose: () => void;
  walletToken: string | null;
  walletAccount: WalletAccountSummary | null;
  suggestedAmount?: number | null;
  onWalletAuthenticated: (token: string, account: WalletAccountSummary) => void;
  onWalletUpdated: (account: WalletAccountSummary) => void;
  onWalletLocked: () => void;
}

const TOPUP_PRESETS = [50, 100, 500, 1000, 2500];

export const WalletModal: React.FC<WalletModalProps> = ({
  open,
  onClose,
  walletToken,
  walletAccount,
  suggestedAmount,
  onWalletAuthenticated,
  onWalletUpdated,
  onWalletLocked,
}) => {
  const [authMode, setAuthMode] = useState<'register' | 'login'>('register');
  const [phoneInput, setPhoneInput] = useState('');
  const [holderInput, setHolderInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [topupAmount, setTopupAmount] = useState<string>('500');
  const [activeTopup, setActiveTopup] = useState<WalletTopupSession | null>(null);
  const [topupError, setTopupError] = useState('');
  const [topupSuccess, setTopupSuccess] = useState('');
  const [creatingTopup, setCreatingTopup] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (open && suggestedAmount && suggestedAmount > 0) {
      setTopupAmount(String(Number(suggestedAmount.toFixed(2))));
    }
  }, [open, suggestedAmount]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const refreshWallet = useCallback(async () => {
    if (!walletToken) return;
    setRefreshing(true);
    try {
      const res = await fetch('/api/wallet/me', {
        headers: { Authorization: `Bearer ${walletToken}` },
      });
      if (res.status === 401) {
        onWalletLocked();
        return;
      }
      if (!res.ok) return;
      const data = (await res.json()) as { wallet?: WalletAccountSummary };
      if (data.wallet) {
        onWalletUpdated(data.wallet);
      }
    } catch {
      // Ignore transient poll errors
    } finally {
      setRefreshing(false);
    }
  }, [walletToken, onWalletUpdated, onWalletLocked]);

  useEffect(() => {
    if (open && walletToken) {
      void refreshWallet();
    }
  }, [open, walletToken, refreshWallet]);

  if (!open) return null;

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const endpoint = authMode === 'register' ? '/api/wallet/register' : '/api/wallet/login';
      const payload =
        authMode === 'register'
          ? { phone: phoneInput.trim(), holderName: holderInput.trim(), pin: pinInput.trim() }
          : { phone: phoneInput.trim(), pin: pinInput.trim() };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        token?: string;
        wallet?: WalletAccountSummary;
        error?: string;
      };
      if (!res.ok || !data.token || !data.wallet) {
        setAuthError(data.error || 'Could not access wallet.');
        return;
      }
      onWalletAuthenticated(data.token, data.wallet);
      setPinInput('');
    } catch {
      setAuthError('Network error connecting to WePromote Wallet.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleCreateTopupSession = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!walletToken) return;
    setTopupError('');
    setTopupSuccess('');
    const amt = Number(topupAmount);
    if (!Number.isFinite(amt) || Number(amt.toFixed(2)) <= 0 || amt > 100000) {
      setTopupError('Enter a valid amount greater than ₹0 (up to ₹1,00,000).');
      return;
    }
    setCreatingTopup(true);
    try {
      const res = await fetch('/api/wallet/topup/session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${walletToken}`,
        },
        body: JSON.stringify({ amount: Number(amt.toFixed(2)) }),
      });
      const data = (await res.json()) as { topup?: WalletTopupSession; error?: string };
      if (!res.ok || !data.topup) {
        setTopupError(data.error || 'Could not initiate wallet top-up.');
        return;
      }
      setActiveTopup(data.topup);
    } catch {
      setTopupError('Network error starting top-up.');
    } finally {
      setCreatingTopup(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wallet-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-6 py-5">
          <div>
            <img
              src={BRAND_LOGO_URL}
              alt="WePromote"
              referrerPolicy="no-referrer"
              className="mb-2 h-7 w-auto object-contain"
            />
            <h3 id="wallet-modal-title" className="font-display text-xl font-bold text-zinc-950">
              WePromote Prepaid &amp; Ad-Credits Wallet
            </h3>
            <p className="mt-0.5 text-xs text-zinc-500">
              Add any amount via UPI ({MERCHANT_UPI_ID}) with no minimum limit and pay 1-click at checkout.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wallet modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {!walletToken || !walletAccount ? (
            <div className="mx-auto max-w-sm space-y-4 py-2">
              <div className="grid grid-cols-2 rounded-lg border border-zinc-200 bg-zinc-100 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('register');
                    setAuthError('');
                  }}
                  className={`rounded-md py-2 transition-colors ${
                    authMode === 'register' ? 'bg-white text-zinc-950 shadow-xs' : 'text-zinc-600'
                  }`}
                >
                  Create Wallet
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setAuthError('');
                  }}
                  className={`rounded-md py-2 transition-colors ${
                    authMode === 'login' ? 'bg-white text-zinc-950 shadow-xs' : 'text-zinc-600'
                  }`}
                >
                  Unlock Wallet
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-3.5">
                {authError && (
                  <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                    {authError}
                  </p>
                )}

                {authMode === 'register' && (
                  <div>
                    <label htmlFor="w-holder" className="block text-xs font-semibold text-zinc-900">
                      Full Name / Brand Name *
                    </label>
                    <input
                      id="w-holder"
                      type="text"
                      required
                      value={holderInput}
                      onChange={(e) => setHolderInput(e.target.value)}
                      placeholder="Rohan Sharma / Veda Botanicals"
                      className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm focus:border-blue-700 focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="w-phone" className="block text-xs font-semibold text-zinc-900">
                    10-Digit Mobile Number *
                  </label>
                  <input
                    id="w-phone"
                    type="tel"
                    required
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="9811959469"
                    className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 px-3 font-mono text-sm focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="w-pin" className="block text-xs font-semibold text-zinc-900">
                    Wallet PIN (4–12 characters) *
                  </label>
                  <input
                    id="w-pin"
                    type="password"
                    required
                    minLength={4}
                    maxLength={12}
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="Choose or enter your PIN"
                    className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={authLoading}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-zinc-950 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60"
                >
                  <Wallet className="h-4 w-4" />
                  <span>
                    {authLoading
                      ? 'Connecting...'
                      : authMode === 'register'
                        ? 'Create My Wallet'
                        : 'Unlock Wallet'}
                  </span>
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Balance Summary Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-zinc-950 p-5 text-white">
                <div>
                  <span className="text-xs text-zinc-400">
                    {walletAccount.holderName} · +91 {walletAccount.phone}
                  </span>
                  <div className="mt-1 font-mono text-3xl font-bold tabular-nums">
                    {formatINR(walletAccount.balance)}
                  </div>
                  <p className="mt-0.5 text-[11px] text-zinc-400">
                    Available Balance · Instant Checkout Ready
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void refreshWallet()}
                    disabled={refreshing}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-xs font-semibold text-zinc-100 hover:bg-zinc-800"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                    <span>Sync</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTopup(null);
                      onWalletLocked();
                    }}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>Lock</span>
                  </button>
                </div>
              </div>

              {/* Unified Direct UPI Gateway for Wallet Top-Up */}
              {activeTopup ? (
                <UpiPaymentGateway
                  mode="wallet-topup"
                  orderId={activeTopup.topupId}
                  amount={activeTopup.amount}
                  customerName={walletAccount.holderName}
                  walletToken={walletToken}
                  onWalletSynced={onWalletUpdated}
                  onConfirmUtr={(utr, autoDetected, verifiedAmt) => {
                    setActiveTopup(null);
                    setTopupSuccess(
                      autoDetected
                        ? `${formatINR(verifiedAmt ?? activeTopup.amount)} credited automatically to your Wallet (Ref: ${utr}).`
                        : `UTR ${utr} submitted for #${activeTopup.topupId}. Balance updates automatically once approved.`
                    );
                  }}
                  onBack={() => setActiveTopup(null)}
                />
              ) : (
                <div className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-zinc-950">
                      <Plus className="h-4 w-4 text-blue-700" />
                      <span>Add Money to Wallet via UPI</span>
                    </div>
                    <span className="font-mono text-xs text-zinc-500">{MERCHANT_UPI_ID}</span>
                  </div>

                  {topupError && (
                    <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                      {topupError}
                    </p>
                  )}
                  {topupSuccess && (
                    <p className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
                      {topupSuccess}
                    </p>
                  )}

                  <form onSubmit={handleCreateTopupSession} className="mt-4 space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {TOPUP_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setTopupAmount(String(preset))}
                          className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                            Number(topupAmount) === preset
                              ? 'border-blue-700 bg-blue-50 text-blue-800'
                              : 'border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50'
                          }`}
                        >
                          +{formatINR(preset)}
                        </button>
                      ))}
                    </div>

                    <div className="flex gap-2.5">
                      <input
                        type="number"
                        required
                        min={0.01}
                        max={100000}
                        step="any"
                        value={topupAmount}
                        onChange={(e) => setTopupAmount(e.target.value)}
                        aria-label="Top-up amount in INR"
                        placeholder="Any amount in ₹"
                        className="h-10 flex-1 rounded-lg border border-zinc-300 bg-white px-3 font-mono text-sm font-semibold focus:border-blue-700 focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={creatingTopup}
                        className="h-10 rounded-lg bg-blue-700 px-5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-60 whitespace-nowrap"
                      >
                        {creatingTopup ? 'Opening UPI...' : 'Pay via UPI Gateway'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Passbook / Transaction Ledger */}
              <div>
                <h4 className="font-display text-sm font-bold text-zinc-950">
                  Wallet Passbook &amp; Ledger
                </h4>
                {walletAccount.transactions.length === 0 && walletAccount.topups.length === 0 ? (
                  <p className="mt-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-6 text-center text-xs text-zinc-500">
                    No wallet transactions yet. Add any amount via UPI above to unlock 1-click checkout.
                  </p>
                ) : (
                  <div className="mt-3 space-y-2">
                    {walletAccount.topups
                      .filter((t) => t.status !== 'credited')
                      .map((t) => (
                        <div
                          key={t.topupId}
                          className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50/50 px-4 py-3 text-xs"
                        >
                          <div>
                            <p className="font-semibold text-zinc-950">
                              Pending Top-Up #{t.topupId}
                            </p>
                            <p className="text-zinc-500">
                              {t.status === 'utr_submitted'
                                ? `UTR ${t.utrNumber} · Awaiting verification`
                                : 'Awaiting UPI payment'}
                            </p>
                          </div>
                          <span className="font-mono font-bold text-amber-800 tabular-nums">
                            +{formatINR(t.amount)}
                          </span>
                        </div>
                      ))}

                    {walletAccount.transactions.map((txn) => (
                      <div
                        key={txn.id}
                        className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 text-xs"
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-full ${
                              txn.type === 'credit'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-zinc-100 text-zinc-700'
                            }`}
                          >
                            {txn.type === 'credit' ? (
                              <ArrowDownLeft className="h-3.5 w-3.5" />
                            ) : (
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            )}
                          </span>
                          <div>
                            <p className="font-semibold text-zinc-950">{txn.title}</p>
                            <p className="font-mono text-[11px] text-zinc-500">
                              {txn.referenceId} · {txn.createdAt}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`font-mono text-sm font-bold tabular-nums ${
                            txn.type === 'credit' ? 'text-emerald-700' : 'text-zinc-950'
                          }`}
                        >
                          {txn.type === 'credit' ? '+' : '-'}
                          {formatINR(txn.amount)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
