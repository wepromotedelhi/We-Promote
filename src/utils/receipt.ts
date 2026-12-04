import { formatINR, MERCHANT_UPI_ID } from '../data/packages';
import { PlacedOrder } from '../types/store';

export const OWNER_WHATSAPP_NUMBER = '917303066575';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildOwnerWhatsAppMessage(order: PlacedOrder): string {
  const itemLines = order.items
    .map(
      (i) =>
        `• ${i.packageTitle} (${i.variantLabel}) × ${i.quantity} = ${formatINR(
          i.unitPrice * i.quantity
        )}`
    )
    .join('\n');

  const lines = [
    '*NEW ORDER RECEIVED — WePromote (wepromote.co.in)*',
    `Order ID: #${order.orderId}`,
    `Date: ${order.createdAt}`,
    `Customer: ${order.customerName}`,
    `Business: ${order.businessName}`,
    `Customer Phone: ${order.phone}`,
    `Customer Email: ${order.email}`,
    '',
    '*Packages Ordered:*',
    itemLines,
    '',
    `Subtotal: ${formatINR(order.subtotal)}`,
    ...(order.discountApplied > 0
      ? [`Discount (FIRST100): -${formatINR(order.discountApplied)}`]
      : []),
    `*Total Paid / Payable: ${formatINR(order.totalPaid)}*`,
    `Payment Mode: ${order.paymentMethod}`,
    ...(order.utrNumber ? [`Payment Ref / UTR: ${order.utrNumber}`] : []),
    `Status: ${order.status}`,
  ];

  return lines.join('\n');
}

export function buildOwnerWhatsAppUrl(order: PlacedOrder): string {
  return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    buildOwnerWhatsAppMessage(order)
  )}`;
}

export function downloadOrderTextReceipt(order: PlacedOrder): void {
  const lines = [
    'WEPROMOTE DIGITAL MARKETING AGENCY (by Chhaya Infosystems)',
    'Website: https://wepromote.co.in | UPI: ' + MERCHANT_UPI_ID,
    'Office: A 17 Basement Naraina Vihar Main Road, New Delhi, 110028',
    'Support: +91 7303066575 | +91 9811959469 | 011-41414663 | info@wepromote.co.in',
    '====================================================================',
    `OFFICIAL ORDER RECEIPT`,
    `Order ID: #${order.orderId}`,
    `Date: ${order.createdAt}`,
    `Status: ${order.status}`,
    '--------------------------------------------------------------------',
    `Customer Name: ${order.customerName}`,
    `Business / Brand: ${order.businessName}`,
    `Phone / WhatsApp: ${order.phone}`,
    `Email: ${order.email}`,
    `Payment Method: ${order.paymentMethod}`,
    ...(order.upiId ? [`Merchant UPI ID: ${order.upiId}`] : []),
    ...(order.utrNumber ? [`Payment Ref / UTR: ${order.utrNumber}`] : []),
    '--------------------------------------------------------------------',
    'ITEMS ORDERED:',
    ...order.items.map(
      (it) =>
        `- ${it.packageTitle} (${it.variantLabel}) x${it.quantity} = ${formatINR(
          it.unitPrice * it.quantity
        )}${it.targetHandle ? ` [Target: ${it.targetHandle}]` : ''}`
    ),
    '--------------------------------------------------------------------',
    `Subtotal: ${formatINR(order.subtotal)}`,
    ...(order.discountApplied > 0
      ? [`Discount (FIRST100 · 10%): -${formatINR(order.discountApplied)}`]
      : []),
    `Total Paid / Payable: ${formatINR(order.totalPaid)}`,
    '====================================================================',
    'Thank you for choosing WePromote! For instant onboarding support, WhatsApp +91 7303066575.',
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${order.orderId}-WePromote-Receipt.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadOrderHtmlInvoice(order: PlacedOrder): void {
  const rowsHtml = order.items
    .map(
      (it) => `
      <tr>
        <td style="padding:12px 10px;border-bottom:1px solid #e4e4e7;">
          <div style="font-weight:600;color:#09090b;">${escapeHtml(it.packageTitle)}</div>
          <div style="font-size:12px;color:#52525b;margin-top:2px;">${escapeHtml(it.variantLabel)}${
            it.targetHandle ? ` · Target: ${escapeHtml(it.targetHandle)}` : ''
          }</div>
        </td>
        <td style="padding:12px 10px;border-bottom:1px solid #e4e4e7;text-align:center;font-family:monospace;">${
          it.quantity
        }</td>
        <td style="padding:12px 10px;border-bottom:1px solid #e4e4e7;text-align:right;font-family:monospace;">${escapeHtml(
          formatINR(it.unitPrice)
        )}</td>
        <td style="padding:12px 10px;border-bottom:1px solid #e4e4e7;text-align:right;font-family:monospace;font-weight:600;">${escapeHtml(
          formatINR(it.unitPrice * it.quantity)
        )}</td>
      </tr>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>WePromote Official Receipt #${escapeHtml(order.orderId)}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background:#fafafa; color:#18181b; margin:0; padding:32px 16px; }
    .card { max-width:740px; margin:0 auto; background:#fff; border:1px solid #e4e4e7; border-radius:14px; overflow:hidden; }
    .head { padding:28px 32px; border-bottom:1px solid #e4e4e7; display:flex; justify-content:space-between; align-items:flex-start; gap:16px; flex-wrap:wrap; }
    .badge { display:inline-block; padding:4px 10px; border-radius:6px; background:#ecfdf5; color:#047857; font-size:12px; font-weight:600; border:1px solid #a7f3d0; }
    .grid { display:grid; grid-template-columns:1fr 1fr; gap:20px; padding:24px 32px; border-bottom:1px solid #e4e4e7; background:#fafafa; font-size:13px; }
    @media (max-width:600px) { .grid { grid-template-columns:1fr; } }
    .btn-bar { max-width:740px; margin:0 auto 14px; display:flex; justify-content:flex-end; }
    .print-btn { background:#1d4ed8; color:#fff; border:none; border-radius:8px; padding:10px 18px; font-size:13px; font-weight:600; cursor:pointer; }
    @media print { body { background:#fff; padding:0; } .btn-bar { display:none; } .card { border:none; } }
  </style>
</head>
<body>
  <div class="btn-bar">
    <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  </div>
  <div class="card">
    <div class="head">
      <div>
        <div style="font-size:22px;font-weight:800;letter-spacing:-0.02em;color:#09090b;">WePromote</div>
        <div style="font-size:12px;color:#52525b;margin-top:4px;">Operated by Chhaya Infosystems · wepromote.co.in</div>
        <div style="font-size:12px;color:#52525b;">A 17 Basement Naraina Vihar Main Road, New Delhi, 110028</div>
        <div style="font-size:12px;color:#52525b;">+91 7303066575 · +91 9811959469 · info@wepromote.co.in</div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#71717a;font-weight:600;">Official Order Receipt</div>
        <div style="font-family:monospace;font-size:20px;font-weight:700;color:#09090b;margin-top:4px;">#${escapeHtml(
          order.orderId
        )}</div>
        <div style="font-size:12px;color:#52525b;margin-top:4px;">${escapeHtml(order.createdAt)}</div>
        <div style="margin-top:8px;"><span class="badge">${escapeHtml(order.status)}</span></div>
      </div>
    </div>

    <div class="grid">
      <div>
        <div style="font-size:11px;text-transform:uppercase;color:#71717a;font-weight:600;margin-bottom:6px;">Billed To</div>
        <div style="font-weight:700;color:#09090b;">${escapeHtml(order.customerName)}</div>
        <div style="color:#3f3f46;margin-top:2px;">${escapeHtml(order.businessName)}</div>
        <div style="color:#52525b;margin-top:2px;">Phone: ${escapeHtml(order.phone)}</div>
        <div style="color:#52525b;">Email: ${escapeHtml(order.email)}</div>
      </div>
      <div>
        <div style="font-size:11px;text-transform:uppercase;color:#71717a;font-weight:600;margin-bottom:6px;">Payment Summary</div>
        <div style="font-weight:600;color:#09090b;">${escapeHtml(order.paymentMethod)}</div>
        ${
          order.upiId
            ? `<div style="color:#52525b;margin-top:2px;">UPI ID: <span style="font-family:monospace;">${escapeHtml(
                order.upiId
              )}</span></div>`
            : ''
        }
        ${
          order.utrNumber
            ? `<div style="color:#52525b;margin-top:2px;">UTR / Ref: <span style="font-family:monospace;font-weight:600;">${escapeHtml(
                order.utrNumber
              )}</span></div>`
            : ''
        }
      </div>
    </div>

    <div style="padding:24px 32px;">
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        <thead>
          <tr style="border-bottom:2px solid #e4e4e7;text-align:left;color:#71717a;font-size:11px;text-transform:uppercase;">
            <th style="padding:8px 10px;">Package &amp; Tier</th>
            <th style="padding:8px 10px;text-align:center;">Qty</th>
            <th style="padding:8px 10px;text-align:right;">Rate</th>
            <th style="padding:8px 10px;text-align:right;">Total</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>

      <div style="margin-top:20px;margin-left:auto;max-width:280px;font-size:13px;">
        <div style="display:flex;justify-content:space-between;padding:5px 0;color:#52525b;">
          <span>Subtotal</span>
          <span style="font-family:monospace;">${escapeHtml(formatINR(order.subtotal))}</span>
        </div>
        ${
          order.discountApplied > 0
            ? `<div style="display:flex;justify-content:space-between;padding:5px 0;color:#047857;">
          <span>Coupon FIRST100 (10%)</span>
          <span style="font-family:monospace;">-${escapeHtml(
            formatINR(order.discountApplied)
          )}</span>
        </div>`
            : ''
        }
        <div style="display:flex;justify-content:space-between;padding:10px 0 0;margin-top:6px;border-top:2px solid #09090b;font-size:16px;font-weight:800;color:#09090b;">
          <span>Total Paid</span>
          <span style="font-family:monospace;">${escapeHtml(formatINR(order.totalPaid))}</span>
        </div>
      </div>
    </div>

    <div style="padding:18px 32px;background:#fafafa;border-top:1px solid #e4e4e7;font-size:12px;color:#52525b;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
      <span>Official Digital Receipt · WePromote</span>
      <span>Onboarding Support: WhatsApp +91 7303066575</span>
    </div>
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${order.orderId}-WePromote-Official-Receipt.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
