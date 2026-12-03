import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  MessageCircle,
  Minus,
  Plus,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { formatINR } from '../data/packages';
import { CartItem, PlacedOrder } from '../types/store';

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
}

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
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ type: 'error' | 'ok'; text: string } | null>(
    null
  );
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'receipt'>('cart');
  const [receipt, setReceipt] = useState<PlacedOrder | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI / QR Instant Payment');
  const [formError, setFormError] = useState('');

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

  const handleCompleteOrder = (e: React.FormEvent) => {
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

    const orderNum = `WP-${Math.floor(100000 + Math.random() * 899999)}`;
    const newOrder: PlacedOrder = {
      orderId: orderNum,
      createdAt: new Date().toLocaleString('en-IN'),
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      businessName: businessName.trim() || 'Direct Brand Order',
      paymentMethod,
      items: [...items],
      subtotal,
      discountApplied: discountAmount,
      totalPaid: finalTotal,
      status: 'Confirmed · Onboarding Scheduled',
    };

    setReceipt(newOrder);
    onOrderPlaced(newOrder);
    onClearCart();
    setCheckoutStep('receipt');
  };

  const handleDownloadInvoice = () => {
    if (!receipt) return;
    const lines = [
      'WEPROMOTE DIGITAL MARKETING AGENCY (wepromote.co.in)',
      'A 17 Basement Naraina Vihar Main Road, New Delhi, 110028',
      'Support: +91 7303066575 | +91 9811959469 | info@wepromote.co.in',
      '------------------------------------------------------------',
      `Order ID: #${receipt.orderId}`,
      `Date: ${receipt.createdAt}`,
      `Customer: ${receipt.customerName}`,
      `Business: ${receipt.businessName}`,
      `Phone: ${receipt.phone}`,
      `Email: ${receipt.email}`,
      `Payment Method: ${receipt.paymentMethod}`,
      '------------------------------------------------------------',
      'ITEMS:',
      ...receipt.items.map(
        (it) =>
          `- ${it.packageTitle} (${it.variantLabel}) x${it.quantity} = ${formatINR(it.unitPrice * it.quantity)}`
      ),
      '------------------------------------------------------------',
      `Subtotal: ${formatINR(receipt.subtotal)}`,
      ...(receipt.discountApplied > 0
        ? [`Discount (FIRST100): -${formatINR(receipt.discountApplied)}`]
        : []),
      `Total Payable: ${formatINR(receipt.totalPaid)}`,
      '------------------------------------------------------------',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${receipt.orderId}-WePromote-Receipt.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const whatsappOrderText = receipt
    ? encodeURIComponent(
        `Hello WePromote, I placed Order #${receipt.orderId} (${formatINR(receipt.totalPaid)}) for ${receipt.items.map((i) => `${i.packageTitle} [${i.variantLabel}]`).join(', ')}. Name: ${receipt.customerName}, Phone: ${receipt.phone}`
      )
    : '';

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
          <div>
            <h2 className="font-display text-lg font-bold text-zinc-950">
              {checkoutStep === 'cart' && `Your Package Cart (${totalCount})`}
              {checkoutStep === 'checkout' && 'Confirm Order Details'}
              {checkoutStep === 'receipt' && 'Order Confirmed'}
            </h2>
            <p className="text-xs text-zinc-500">
              {checkoutStep === 'cart' && 'Apply FIRST100 for 10% off all packages'}
              {checkoutStep === 'checkout' && 'Our New Delhi campaign desk contacts you within 2 hours'}
              {checkoutStep === 'receipt' && 'Saved to Order History · Ready for WhatsApp dispatch'}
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
                  Thank you, {receipt.customerName}. Our team at WePromote has logged your order and will coordinate onboarding on {receipt.phone}.
                </p>
              </div>

              <div className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-zinc-50 text-sm">
                <div className="flex justify-between px-4 py-3">
                  <span className="text-zinc-500">Brand / Business</span>
                  <span className="font-medium text-zinc-900">{receipt.businessName}</span>
                </div>
                <div className="flex justify-between px-4 py-3">
                  <span className="text-zinc-500">Payment Mode</span>
                  <span className="font-medium text-zinc-900">{receipt.paymentMethod}</span>
                </div>
                <div className="flex justify-between px-4 py-3">
                  <span className="text-zinc-500">Invoice Email</span>
                  <span className="font-medium text-zinc-900">{receipt.email}</span>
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

              <div className="space-y-2.5">
                <a
                  href={`https://wa.me/917303066575?text=${whatsappOrderText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Order Brief on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleDownloadInvoice}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white text-xs font-semibold text-zinc-800 hover:bg-zinc-50"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Receipt (.txt)</span>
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
          ) : checkoutStep === 'checkout' ? (
            <form id="checkout-form" onSubmit={handleCompleteOrder} className="space-y-4">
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
                <label htmlFor="co-pay" className="block text-xs font-semibold text-zinc-900">
                  Preferred Payment Mode
                </label>
                <select
                  id="co-pay"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm focus:border-blue-700 focus:outline-none"
                >
                  <option>UPI / QR Instant Payment</option>
                  <option>Razorpay / Card / NetBanking Link</option>
                  <option>Confirm via WhatsApp Desk (+91 7303066575)</option>
                </select>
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

        {/* Sticky footer inside drawer */}
        {items.length > 0 && checkoutStep !== 'receipt' && (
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
                  className="h-11 flex-1 rounded-lg bg-blue-700 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  Confirm Order · {formatINR(finalTotal)}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
