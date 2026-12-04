import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  MessageCircle,
  Minus,
  Plus,
  Tag,
  Trash2,
  Wallet,
  X,
} from 'lucide-react';
import { BRAND_LOGO_URL, formatINR, MERCHANT_UPI_ID } from '../data/packages';
import { CartItem, PlacedOrder, WalletAccountSummary } from '../types/store';
import {
  buildOwnerWhatsAppMessage,
  buildOwnerWhatsAppUrl,
  downloadOrderHtmlInvoice,
  downloadOrderTextReceipt,
} from '../utils/receipt';
import { UpiPaymentGateway } from './UpiPaymentGateway';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
  couponCode: string | null;
  onApplyCoupon: (code: string) => boolean;
  onRemoveCoupon: () => void;
  onOrderPlaced: (order: PlacedOrder) => void;
  walletToken: string | null;
  walletAccount: WalletAccountSummary | null;
  onOpenWallet: (suggestedAmount?: number) => void;
  onWalletUpdated: (account: WalletAccountSummary) => void;
}

type PaymentMode = 'upi' | 'wallet' | 'whatsapp';

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  couponCode,
  onApplyCoupon,
  onRemoveCoupon,
  onOrderPlaced,
  walletToken,
  walletAccount,
  onOpenWallet,
  onWalletUpdated,
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ type: 'error' | 'ok'; text: string } | null>(
    null
  );
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'upi-pay' | 'receipt'>(
    'cart'
  );
  const [receipt, setReceipt] = useState<PlacedOrder | null>(null);
  const [pendingOrderId, setPendingOrderId] = useState<string>('');

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [paymentMode, setPaymentMode] = useState<PaymentMode>('upi');
  const [formError, setFormError] = useState('');
  const [payingWithWallet, setPayingWithWallet] = useState(false);
  const [copiedOrderMsg, setCopiedOrderMsg] = useState(false);
  const [ownerAlertStatus, setOwnerAlertStatus] = useState<{
    waMeUrl?: string;
  } | null>(null);
  const autoWaAnchorRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open && checkoutStep === 'receipt') {
      setCheckoutStep('cart');
    }
  }, [open, checkoutStep]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discountRate = couponCode === 'FIRST100' ? 0.1 : 0;
  const discountAmount = subtotal * discountRate;
  const finalTotal = Math.max(0, subtotal - discountAmount);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = couponInput.trim().toUpperCase();
    if (!cleaned) {
      setCouponFeedback({ type: 'error', text: 'Enter coupon code FIRST100 for 10% off.' });
      return;
    }
    const ok = onApplyCoupon(cleaned);
    if (ok) {
      setCouponFeedback({ type: 'ok', text: 'Coupon FIRST100 applied (10% discount).' });
      setCouponInput('');
    } else {
      setCouponFeedback({ type: 'error', text: 'Invalid code. Try FIRST100 for 10% discount.' });
    }
  };

  const finalizeOrder = (opts: {
    orderId: string;
    utrNumber?: string;
    autoDetected?: boolean;
    verifiedAmount?: number;
    ownerAlert?: {
      waMeUrl?: string;
    };
  }) => {
    const itemsSnapshot = [...items];
    const confirmedTotal =
      typeof opts.verifiedAmount === 'number' ? opts.verifiedAmount : finalTotal;
    const newOrder: PlacedOrder = {
      orderId: opts.orderId,
      createdAt: new Date().toLocaleString('en-IN'),
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      businessName: businessName.trim() || 'Direct Brand Order',
      paymentMethod:
        paymentMode === 'upi'
          ? `UPI Instant (${MERCHANT_UPI_ID})`
          : paymentMode === 'wallet'
            ? 'WePromote Wallet (Instant Balance)'
            : 'Confirm via WhatsApp Desk (+91 7303066575)',
      upiId: paymentMode === 'upi' ? MERCHANT_UPI_ID : undefined,
      utrNumber: opts.utrNumber,
      items: itemsSnapshot,
      subtotal,
      discountApplied: discountAmount,
      totalPaid: confirmedTotal,
      status: opts.autoDetected
        ? 'Confirmed · Onboarding Scheduled'
        : opts.utrNumber
          ? 'Payment Submitted · UTR Recorded'
          : 'Confirmed · Onboarding Scheduled',
    };

    const instantWaUrl = opts.ownerAlert?.waMeUrl || buildOwnerWhatsAppUrl(newOrder);
    setOwnerAlertStatus({ waMeUrl: instantWaUrl });
    setCopiedOrderMsg(false);
    setReceipt(newOrder);
    onOrderPlaced(newOrder);
    onClearCart();
    setCheckoutStep('receipt');

    if (autoWaAnchorRef.current) {
      autoWaAnchorRef.current.href = instantWaUrl;
      autoWaAnchorRef.current.click();
    }

    void fetch('/api/orders/notify-owner', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: newOrder.orderId,
        items: itemsSnapshot.map((it) => ({
          packageId: it.packageId,
          variantId: it.variantId,
          quantity: it.quantity,
        })),
        couponCode,
        customerName: newOrder.customerName,
        customerPhone: newOrder.phone,
        customerEmail: newOrder.email,
        businessName: newOrder.businessName,
        paymentMethod: newOrder.paymentMethod,
        utrNumber: opts.utrNumber,
        statusLabel: newOrder.status,
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { waMeUrl?: string } | null) => {
        if (data?.waMeUrl) {
          setOwnerAlertStatus({ waMeUrl: data.waMeUrl });
        }
      })
      .catch(() => {});
  };

  const handleCheckoutFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (customerName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[+\d\s-]{8,15}$/.test(phone.trim())) {
      setFormError('Please enter a valid 10-digit WhatsApp or phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address for your invoice.');
      return;
    }

    const generatedId = `WP-${Math.floor(100000 + Math.random() * 899999)}`;

    if (paymentMode === 'upi') {
      setPendingOrderId(generatedId);
      setCheckoutStep('upi-pay');
      return;
    }

    if (paymentMode === 'wallet') {
      if (!walletToken || !walletAccount) {
        setFormError('Unlock your WePromote Wallet first to pay using wallet balance.');
        onOpenWallet(finalTotal);
        return;
      }
      if (walletAccount.balance + 0.001 < finalTotal) {
        const shortfall = Number(Math.max(0.01, finalTotal - walletAccount.balance).toFixed(2));
        setFormError(
          `Insufficient wallet balance (${formatINR(walletAccount.balance)}). Add ${formatINR(shortfall)} via UPI.`
        );
        return;
      }

      setPayingWithWallet(true);
      try {
        const res = await fetch('/api/wallet/pay-order', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${walletToken}`,
          },
          body: JSON.stringify({
            orderId: generatedId,
            items: items.map((it) => ({
              packageId: it.packageId,
              variantId: it.variantId,
              quantity: it.quantity,
            })),
            couponCode,
            customerName: customerName.trim(),
            customerPhone: phone.trim(),
            customerEmail: email.trim(),
            businessName: businessName.trim(),
          }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          wallet?: WalletAccountSummary;
          order?: { utrNumber?: string; amount?: number };
          ownerAlert?: {
            deliveryStatus?: 'sent_auto' | 'ready_whatsapp_link';
            waMeUrl?: string;
          };
        };
        if (!res.ok || !data.ok) {
          setFormError(data.error || 'Could not complete wallet payment.');
          return;
        }
        if (data.wallet) {
          onWalletUpdated(data.wallet);
        }
        finalizeOrder({
          orderId: generatedId,
          utrNumber: data.order?.utrNumber || `WLT-${generatedId.slice(3)}`,
          autoDetected: true,
          verifiedAmount: data.order?.amount ?? finalTotal,
          ownerAlert: data.ownerAlert,
        });
      } catch {
        setFormError('Network error processing wallet payment.');
      } finally {
        setPayingWithWallet(false);
      }
      return;
    }

    finalizeOrder({ orderId: generatedId });
  };



  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart drawer"
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <div className="min-w-0">
            <img
              src={BRAND_LOGO_URL}
              alt="WePromote"
              referrerPolicy="no-referrer"
              className="mb-1.5 h-6 w-auto object-contain"
            />
            <h2 className="font-display text-lg font-bold text-zinc-950">
              {checkoutStep === 'cart' && `Your Package Cart (${totalCount})`}
              {checkoutStep === 'checkout' && 'Customer & Payment Mode'}
              {checkoutStep === 'upi-pay' && 'Pay via UPI Gateway'}
              {checkoutStep === 'receipt' && 'Order Confirmed'}
            </h2>
            <p className="text-xs text-zinc-500">
              {checkoutStep === 'cart' && 'Apply FIRST100 for 10% off all packages'}
              {checkoutStep === 'checkout' && 'Instant UPI QR or WhatsApp desk confirmation'}
              {checkoutStep === 'upi-pay' && `Direct UPI to ${MERCHANT_UPI_ID}`}
              {checkoutStep === 'receipt' && 'Saved to Order History · Ready for onboarding'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkoutStep === 'receipt' && receipt ? (
            <div className="space-y-5 py-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5">
                <div className="flex items-center gap-2.5 text-emerald-800">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span className="font-display text-base font-bold">
                    Order #{receipt.orderId} Confirmed
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-emerald-900/80">
                  Thank you, {receipt.customerName}. Your order is recorded and our New Delhi campaign desk will coordinate onboarding on {receipt.phone}.
                </p>
              </div>

              <div className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-zinc-50 text-sm">
                <div className="flex justify-between gap-3 px-4 py-3">
                  <span className="text-zinc-500">Brand / Business</span>
                  <span className="text-right font-medium text-zinc-900">
                    {receipt.businessName}
                  </span>
                </div>
                <div className="flex justify-between gap-3 px-4 py-3">
                  <span className="text-zinc-500">Payment Mode</span>
                  <span className="text-right font-medium text-zinc-900">
                    {receipt.paymentMethod}
                  </span>
                </div>
                {receipt.utrNumber && (
                  <div className="flex justify-between gap-3 px-4 py-3">
                    <span className="text-zinc-500">UPI UTR / Ref</span>
                    <span className="font-mono font-semibold text-zinc-950">
                      {receipt.utrNumber}
                    </span>
                  </div>
                )}
                <div className="flex justify-between gap-3 px-4 py-3">
                  <span className="text-zinc-500">Invoice Email</span>
                  <span className="text-right font-medium text-zinc-900">{receipt.email}</span>
                </div>
                {receipt.discountApplied > 0 && (
                  <div className="flex justify-between px-4 py-3 text-emerald-700">
                    <span>FIRST100 Savings</span>
                    <span className="font-mono font-medium tabular-nums">
                      -{formatINR(receipt.discountApplied)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between px-4 py-3 font-semibold text-zinc-950">
                  <span>Order Total</span>
                  <span className="font-mono tabular-nums">{formatINR(receipt.totalPaid)}</span>
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs text-emerald-950">
                <p className="font-semibold">
                  Order Logged &amp; WhatsApp Ready for Owner (+91 7303066575)
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-emerald-900/80">
                  Your order details are saved directly on the WePromote Merchant Desk. If WhatsApp did not open automatically on your device, tap the green button below to send directly to +91 7303066575.
                </p>
              </div>

              <div className="space-y-2.5">
                <a
                  href={ownerAlertStatus?.waMeUrl || buildOwnerWhatsAppUrl(receipt)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Order on WhatsApp (+91 7303066575)</span>
                </a>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => downloadOrderHtmlInvoice(receipt)}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-blue-700 px-3 text-xs font-semibold text-white transition-colors hover:bg-blue-800"
                  >
                    <Download className="h-4 w-4 shrink-0" />
                    <span>Official Receipt (PDF/HTML)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadOrderTextReceipt(receipt)}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 text-xs font-semibold text-zinc-800 hover:bg-zinc-50"
                  >
                    <FileText className="h-4 w-4 shrink-0" />
                    <span>Text Receipt (.txt)</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard
                      ?.writeText(buildOwnerWhatsAppMessage(receipt))
                      .then(() => setCopiedOrderMsg(true))
                      .catch(() => {});
                  }}
                  className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
                >
                  {copiedOrderMsg ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" />
                      <span className="text-emerald-700">Order Details Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Order Summary</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCheckoutStep('cart');
                    onClose();
                  }}
                  className="h-10 w-full rounded-lg bg-zinc-950 text-xs font-semibold text-white hover:bg-zinc-800"
                >
                  Continue Browsing Packages
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="font-display text-base font-semibold text-zinc-900">
                Your cart is empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-zinc-500">
                Select any social media, Google, WhatsApp, or website package from our catalog to get started.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 inline-flex h-10 items-center rounded-lg bg-blue-700 px-5 text-xs font-semibold text-white hover:bg-blue-800"
              >
                Explore Packages
              </button>
            </div>
          ) : checkoutStep === 'upi-pay' ? (
            <UpiPaymentGateway
              orderId={pendingOrderId}
              amount={finalTotal}
              items={items}
              couponCode={couponCode}
              customerName={customerName.trim()}
              customerPhone={phone.trim()}
              customerEmail={email.trim()}
              businessName={businessName.trim()}
              onConfirmUtr={(utr, autoDetected, verifiedAmount) =>
                finalizeOrder({
                  orderId: pendingOrderId,
                  utrNumber: utr,
                  autoDetected,
                  verifiedAmount,
                })
              }
              onBack={() => setCheckoutStep('checkout')}
            />
          ) : checkoutStep === 'checkout' ? (
            <form id="checkout-form" onSubmit={handleCheckoutFormSubmit} className="space-y-4">
              {formError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {formError}
                </div>
              )}

              <div>
                <label htmlFor="co-name" className="block text-xs font-semibold text-zinc-900">
                  Full Name *
                </label>
                <input
                  id="co-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Rohan Sharma"
                  className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm focus:border-blue-700 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="co-phone" className="block text-xs font-semibold text-zinc-900">
                  WhatsApp / Phone Number *
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98119 59469"
                  className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm focus:border-blue-700 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="co-email" className="block text-xs font-semibold text-zinc-900">
                  Email Address *
                </label>
                <input
                  id="co-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="founder@yourbrand.in"
                  className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm focus:border-blue-700 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="co-biz" className="block text-xs font-semibold text-zinc-900">
                  Business / Brand Name (Optional)
                </label>
                <input
                  id="co-biz"
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Your Brand or Storefront Name"
                  className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm focus:border-blue-700 focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-zinc-900">
                  Select Payment Method
                </span>
                <div className="mt-2 space-y-2">
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors ${
                      paymentMode === 'upi'
                        ? 'border-blue-700 bg-blue-50/40'
                        : 'border-zinc-200 bg-white hover:border-zinc-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment-mode"
                      checked={paymentMode === 'upi'}
                      onChange={() => setPaymentMode('upi')}
                      className="mt-0.5 h-4 w-4 accent-blue-700"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-zinc-950">
                        UPI QR &amp; App Instant Pay ({MERCHANT_UPI_ID})
                      </div>
                      <div className="mt-0.5 text-[11px] text-zinc-500">
                        Scan live QR or pay via GPay, PhonePe, Paytm, BHIM
                      </div>
                    </div>
                  </label>

                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors ${
                      paymentMode === 'wallet'
                        ? 'border-blue-700 bg-blue-50/40'
                        : 'border-zinc-200 bg-white hover:border-zinc-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment-mode"
                      checked={paymentMode === 'wallet'}
                      onChange={() => setPaymentMode('wallet')}
                      className="mt-0.5 h-4 w-4 accent-blue-700"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-zinc-950">
                        <span className="inline-flex items-center gap-1.5">
                          <Wallet className="h-3.5 w-3.5 text-blue-700" />
                          <span>WePromote Prepaid Wallet</span>
                        </span>
                        {walletAccount && (
                          <span className="font-mono text-blue-700 tabular-nums">
                            {formatINR(walletAccount.balance)}
                          </span>
                        )}
                      </div>
                      {!walletAccount ? (
                        <div className="mt-1 flex items-center justify-between gap-2 text-[11px] text-zinc-500">
                          <span>Pay 1-click from prepaid wallet funds</span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              onOpenWallet(finalTotal);
                            }}
                            className="font-semibold text-blue-700 hover:underline"
                          >
                            Unlock Wallet
                          </button>
                        </div>
                      ) : walletAccount.balance + 0.001 < finalTotal ? (
                        <div className="mt-1 flex items-center justify-between gap-2 text-[11px] text-amber-700">
                          <span>
                            Need {formatINR(Math.max(0, finalTotal - walletAccount.balance))} more
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              onOpenWallet(
                                Number(
                                  Math.max(0.01, finalTotal - walletAccount.balance).toFixed(2)
                                )
                              );
                            }}
                            className="font-semibold text-blue-700 hover:underline"
                          >
                            Add Funds via UPI
                          </button>
                        </div>
                      ) : (
                        <div className="mt-0.5 text-[11px] text-emerald-700">
                          Sufficient balance · Order confirms immediately
                        </div>
                      )}
                    </div>
                  </label>

                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors ${
                      paymentMode === 'whatsapp'
                        ? 'border-blue-700 bg-blue-50/40'
                        : 'border-zinc-200 bg-white hover:border-zinc-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment-mode"
                      checked={paymentMode === 'whatsapp'}
                      onChange={() => setPaymentMode('whatsapp')}
                      className="mt-0.5 h-4 w-4 accent-blue-700"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-zinc-950">
                        Confirm &amp; Pay via WhatsApp Desk
                      </div>
                      <div className="mt-0.5 text-[11px] text-zinc-500">
                        Book order now and pay with +91 7303066575 support
                      </div>
                    </div>
                  </label>
                </div>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.cartItemId}
                  className="rounded-xl border border-zinc-200 bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-500">{item.category}</p>
                      <h3 className="text-sm font-semibold text-zinc-950">
                        {item.packageTitle}
                      </h3>
                      <p className="mt-0.5 text-xs text-zinc-600">{item.variantLabel}</p>
                      {item.targetHandle && (
                        <p className="mt-1 truncate text-xs text-blue-700">
                          Target: {item.targetHandle}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.cartItemId)}
                      aria-label={`Remove ${item.packageTitle}`}
                      className="rounded p-1 text-zinc-400 transition-colors hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-3">
                    <div className="inline-flex h-8 items-center rounded-md border border-zinc-200 bg-zinc-50">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.cartItemId, -1)}
                        aria-label="Decrease item quantity"
                        className="flex h-full w-8 items-center justify-center text-zinc-600 hover:text-zinc-950"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-7 text-center font-mono text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.cartItemId, 1)}
                        aria-label="Increase item quantity"
                        className="flex h-full w-8 items-center justify-center text-zinc-600 hover:text-zinc-950"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <span className="font-mono text-sm font-semibold text-zinc-950 tabular-nums">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              ))}

              {/* Coupon box */}
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900">
                    <Tag className="h-3.5 w-3.5 text-blue-700" />
                    Coupon Code
                  </span>
                  {!couponCode && (
                    <button
                      type="button"
                      onClick={() => {
                        onApplyCoupon('FIRST100');
                        setCouponFeedback({
                          type: 'ok',
                          text: 'Coupon FIRST100 applied (10% discount).',
                        });
                      }}
                      className="text-xs font-semibold text-blue-700 hover:underline"
                    >
                      Use FIRST100
                    </button>
                  )}
                </div>

                {couponCode ? (
                  <div className="mt-2.5 flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
                    <span className="font-medium">
                      Code <span className="font-mono font-bold">{couponCode}</span> active (10% off)
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onRemoveCoupon();
                        setCouponFeedback(null);
                      }}
                      className="font-semibold text-emerald-900 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleCouponSubmit} className="mt-2.5 flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Enter FIRST100"
                      aria-label="Coupon code"
                      className="h-9 flex-1 rounded-lg border border-zinc-300 bg-white px-3 text-xs uppercase placeholder:normal-case focus:border-blue-700 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="h-9 rounded-lg bg-zinc-950 px-4 text-xs font-semibold text-white hover:bg-zinc-800"
                    >
                      Apply
                    </button>
                  </form>
                )}

                {couponFeedback && !couponCode && (
                  <p className="mt-2 text-xs text-red-600">{couponFeedback.text}</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sticky footer inside drawer for cart & checkout form steps */}
        {items.length > 0 && (checkoutStep === 'cart' || checkoutStep === 'checkout') && (
          <div className="border-t border-zinc-200 bg-zinc-50 px-6 py-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-zinc-600">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatINR(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount (FIRST100 · 10%)</span>
                  <span className="font-mono tabular-nums">-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-zinc-200 pt-2 text-base font-bold text-zinc-950">
                <span>Total Payable</span>
                <span className="font-mono tabular-nums">{formatINR(finalTotal)}</span>
              </div>
            </div>

            {checkoutStep === 'cart' ? (
              <button
                type="button"
                onClick={() => setCheckoutStep('checkout')}
                className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-blue-700 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('cart')}
                  className="h-11 rounded-lg border border-zinc-300 bg-white px-4 text-xs font-semibold text-zinc-700 hover:bg-zinc-100"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={payingWithWallet}
                  className="h-11 flex-1 rounded-lg bg-blue-700 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-60"
                >
                  {paymentMode === 'upi'
                    ? `Pay via UPI · ${formatINR(finalTotal)}`
                    : paymentMode === 'wallet'
                      ? payingWithWallet
                        ? 'Processing Wallet...'
                        : `Pay via Wallet · ${formatINR(finalTotal)}`
                      : `Confirm Order · ${formatINR(finalTotal)}`}
                </button>
              </div>
            )}
          </div>
        )}
        <a
          ref={autoWaAnchorRef}
          href="https://wa.me/917303066575"
          target="_blank"
          rel="noopener noreferrer"
          className="sr-only"
          aria-hidden="true"
          tabIndex={-1}
        >
          Send WhatsApp Alert
        </a>
      </div>
    </div>
  );
};
