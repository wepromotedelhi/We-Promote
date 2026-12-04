import React, { useEffect, useState } from 'react';
import { Download, FileText, MessageCircle, PackageCheck, Search, X } from 'lucide-react';
import { BRAND_LOGO_URL, formatINR } from '../data/packages';
import { PlacedOrder } from '../types/store';
import {
  buildOwnerWhatsAppUrl,
  downloadOrderHtmlInvoice,
  downloadOrderTextReceipt,
} from '../utils/receipt';

interface OrderLookupModalProps {
  open: boolean;
  onClose: () => void;
  orders: PlacedOrder[];
}

export const OrderLookupModal: React.FC<OrderLookupModalProps> = ({
  open,
  onClose,
  orders,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const trimmed = query.trim().toLowerCase();
  const filtered = trimmed
    ? orders.filter(
        (o) =>
          o.orderId.toLowerCase().includes(trimmed) ||
          o.phone.toLowerCase().includes(trimmed) ||
          o.email.toLowerCase().includes(trimmed) ||
          (o.utrNumber && o.utrNumber.toLowerCase().includes(trimmed))
      )
    : orders;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="track-order-title"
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
            <h3 id="track-order-title" className="font-display text-xl font-bold text-zinc-950">
              Track &amp; View Orders
            </h3>
            <p className="mt-0.5 text-xs text-zinc-500">
              Look up your placed orders by Order ID, UTR reference, phone number, or email.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order tracker"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search WP-123456, UTR number, or phone..."
              className="h-10 w-full rounded-lg border border-zinc-300 bg-white pr-3 pl-10 text-sm focus:border-blue-700 focus:outline-none"
            />
          </div>

          {filtered.length === 0 ? (
            <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-10 text-center">
              <PackageCheck className="mx-auto h-8 w-8 text-zinc-400" />
              <p className="mt-2 font-display text-sm font-semibold text-zinc-900">
                {orders.length === 0
                  ? 'No orders placed in this browser yet'
                  : 'No matching orders found'}
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                For orders placed via WhatsApp or phone, contact +91 7303066575.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {filtered.map((order) => (
                <div
                  key={order.orderId}
                  className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono font-bold text-zinc-950">#{order.orderId}</span>
                    <span className="text-xs font-medium text-emerald-700">{order.status}</span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-500">
                    {order.createdAt} · {order.customerName} ({order.paymentMethod})
                  </p>
                  {order.utrNumber && (
                    <p className="mt-1 font-mono text-xs text-zinc-700">
                      UTR: {order.utrNumber}
                    </p>
                  )}
                  <div className="mt-2.5 space-y-1 border-t border-zinc-200 pt-2.5 text-xs text-zinc-700">
                    {order.items.map((item) => (
                      <div key={item.cartItemId} className="flex justify-between">
                        <span>
                          {item.packageTitle} ({item.variantLabel}) × {item.quantity}
                        </span>
                        <span className="font-mono tabular-nums">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2.5 flex justify-between border-t border-zinc-200 pt-2 text-xs font-bold text-zinc-950">
                    <span>Total</span>
                    <span className="font-mono tabular-nums">{formatINR(order.totalPaid)}</span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-zinc-200 pt-3">
                    <button
                      type="button"
                      onClick={() => downloadOrderHtmlInvoice(order)}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-blue-700 px-3 text-[11px] font-semibold text-white transition-colors hover:bg-blue-800"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download Official Receipt</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadOrderTextReceipt(order)}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-2.5 text-[11px] font-semibold text-zinc-700 hover:bg-zinc-100"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>.TXT</span>
                    </button>
                    <a
                      href={buildOwnerWhatsAppUrl(order)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-emerald-600 px-3 text-[11px] font-semibold text-white transition-colors hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp Owner</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
