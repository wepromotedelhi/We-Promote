import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import {
  computeServerOrderTotals,
  MERCHANT_UPI_ID,
} from './src/data/packagePricing.ts';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const SESSION_SIGNING_KEY =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

interface OrderLineItem {
  packageId: string;
  packageTitle: string;
  variantId: string;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
}

interface PaymentSession {
  orderId: string;
  subtotal: number;
  discountApplied: number;
  amount: number;
  items: OrderLineItem[];
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  businessName: string;
  status: 'pending' | 'utr_submitted' | 'paid';
  utrNumber?: string;
  createdAt: number;
  paidAt?: string;
  source?: 'webhook' | 'merchant_desk' | 'manual_utr' | 'wallet';
}

interface WalletTransactionRecord {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  title: string;
  referenceId: string;
  createdAt: string;
}

interface WalletTopupRecord {
  topupId: string;
  phone: string;
  amount: number;
  status: 'pending' | 'utr_submitted' | 'credited';
  utrNumber?: string;
  createdAt: number;
  creditedAt?: string;
}

interface WalletAccountRecord {
  phone: string;
  holderName: string;
  pinSalt: string;
  pinHashHex: string;
  balance: number;
  transactions: WalletTransactionRecord[];
  createdAt: number;
}

const OWNER_WHATSAPP_NUMBER = '917303066575';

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
  deliveryStatus: 'logged_and_ready';
  createdAt: string;
}

const paymentSessions = new Map<string, PaymentSession>();
const usedUtrRegistry = new Map<string, string>(); // utr -> orderId or topupId
const walletAccounts = new Map<string, WalletAccountRecord>(); // normalized 10-digit phone -> account
const walletTopups = new Map<string, WalletTopupRecord>(); // WTU-xxxxxx -> topup
const ownerWhatsAppAlerts: OwnerWhatsAppAlertRecord[] = [];
const dispatchedAlertKeys = new Set<string>(); // `${orderId}:${stage}`

function buildOwnerAlertMessage(params: {
  orderId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  businessName: string;
  items: OrderLineItem[];
  subtotal: number;
  discountApplied: number;
  amount: number;
  paymentMethod: string;
  utrNumber?: string;
  statusLabel: string;
}): string {
  const itemLines = params.items
    .map(
      (i) =>
        `• ${i.packageTitle} (${i.variantLabel}) x${i.quantity} = ₹${(
          i.unitPrice * i.quantity
        ).toFixed(2)}`
    )
    .join('\n');

  return [
    '*NEW ORDER RECEIVED — WePromote (wepromote.co.in)*',
    `Order ID: #${params.orderId}`,
    `Customer: ${params.customerName} (${params.customerPhone})`,
    `Business: ${params.businessName}`,
    `Email: ${params.customerEmail}`,
    '',
    '*Packages:*',
    itemLines,
    '',
    `Subtotal: ₹${params.subtotal.toFixed(2)}`,
    ...(params.discountApplied > 0
      ? [`Discount (FIRST100): -₹${params.discountApplied.toFixed(2)}`]
      : []),
    `*Total Paid / Payable: ₹${params.amount.toFixed(2)}*`,
    `Payment Mode: ${params.paymentMethod}`,
    ...(params.utrNumber ? [`Ref / UTR: ${params.utrNumber}`] : []),
    `Status: ${params.statusLabel}`,
  ].join('\n');
}

async function dispatchOwnerWhatsAppAlert(params: {
  orderId: string;
  stage: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  businessName: string;
  items: OrderLineItem[];
  subtotal: number;
  discountApplied: number;
  amount: number;
  paymentMethod: string;
  utrNumber?: string;
  statusLabel: string;
}): Promise<OwnerWhatsAppAlertRecord> {
  const dedupeKey = `${params.orderId}:${params.stage}`;
  const existing = ownerWhatsAppAlerts.find(
    (a) => a.orderId === params.orderId && dispatchedAlertKeys.has(dedupeKey)
  );
  if (existing) return existing;

  const messageText = buildOwnerAlertMessage(params);
  const waMeUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;
  const deliveryStatus: 'logged_and_ready' = 'logged_and_ready';

  const record: OwnerWhatsAppAlertRecord = {
    alertId: `WA-${Date.now().toString().slice(-6)}`,
    orderId: params.orderId,
    customerName: params.customerName,
    customerPhone: params.customerPhone,
    amount: params.amount,
    paymentMethod: params.paymentMethod,
    utrNumber: params.utrNumber,
    messageText,
    waMeUrl,
    deliveryStatus,
    createdAt: new Date().toLocaleString('en-IN'),
  };

  dispatchedAlertKeys.add(dedupeKey);
  ownerWhatsAppAlerts.unshift(record);
  if (ownerWhatsAppAlerts.length > 100) {
    ownerWhatsAppAlerts.length = 100;
  }

  return record;
}

// In-memory claimed merchant passcode hash (used only if MERCHANT_ADMIN_PASSCODE env is unset)
let claimedAdminCreds: { salt: string; hashHex: string } | null = null;

// Sliding-window rate limiter per IP + bucket
const rateBuckets = new Map<string, number[]>();

function checkRateLimit(ip: string, bucket: string, maxRequests: number, windowMs: number): boolean {
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const timestamps = (rateBuckets.get(key) || []).filter((ts) => now - ts < windowMs);
  if (timestamps.length >= maxRequests) {
    rateBuckets.set(key, timestamps);
    return false;
  }
  timestamps.push(now);
  rateBuckets.set(key, timestamps);
  return true;
}

function getClientIp(req: Request): string {
  const forwarded = req.header('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function createRateLimiter(bucket: string, maxRequests: number, windowMs: number) {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(ip, bucket, maxRequests, windowMs)) {
      res.status(429).json({ error: 'Too many requests. Please wait a moment and try again.' });
      return;
    }
    next();
  };
}

// Prune expired sessions and stale rate buckets every 15 minutes
setInterval(() => {
  const cutoff = Date.now() - 4 * 60 * 60 * 1000;
  for (const [id, session] of paymentSessions.entries()) {
    if (session.createdAt < cutoff && session.status === 'pending') {
      paymentSessions.delete(id);
    }
  }
  const rateCutoff = Date.now() - 10 * 60 * 1000;
  for (const [key, timestamps] of rateBuckets.entries()) {
    const fresh = timestamps.filter((t) => t > rateCutoff);
    if (fresh.length === 0) rateBuckets.delete(key);
    else rateBuckets.set(key, fresh);
  }
}, 15 * 60 * 1000).unref();

function safeCompareStrings(aStr: string, bStr: string): boolean {
  const a = Buffer.from(aStr);
  const b = Buffer.from(bStr);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function isPlausibleUtr(raw: string): boolean {
  const cleaned = raw.trim().toUpperCase();
  if (!/^[A-Z0-9]{10,24}$/.test(cleaned)) return false;
  // Reject repeated digits (000000000000, 111111111111) and trivial ascending runs
  if (/^(.)\1+$/.test(cleaned)) return false;
  if (cleaned === '123456789012' || cleaned === '012345678901') return false;
  return true;
}

function hashPasscode(passcode: string, salt: string): string {
  return crypto.scryptSync(passcode, salt, 64).toString('hex');
}

function verifyPasscode(passcode: string): boolean {
  const envPasscode = process.env.MERCHANT_ADMIN_PASSCODE;
  if (envPasscode && envPasscode.length > 0) {
    return safeCompareStrings(passcode, envPasscode);
  }
  if (!claimedAdminCreds) return false;
  const candidateHex = hashPasscode(passcode, claimedAdminCreds.salt);
  return safeCompareStrings(candidateHex, claimedAdminCreds.hashHex);
}

function signMerchantToken(): string {
  const exp = Date.now() + 8 * 60 * 60 * 1000; // 8 hours
  const payload = Buffer.from(JSON.stringify({ role: 'merchant', exp })).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SIGNING_KEY)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyMerchantToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, providedSig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SIGNING_KEY)
    .update(payload)
    .digest('base64url');
  if (!safeCompareStrings(providedSig, expectedSig)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === 'merchant' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function requireMerchantAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.header('authorization') || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Merchant authentication required.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  if (!verifyMerchantToken(token)) {
    res.status(401).json({ error: 'Invalid or expired merchant session.' });
    return;
  }
  next();
}

function normalizePhoneKey(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length >= 10) {
    return digits.slice(-10);
  }
  return digits;
}

function signWalletToken(phone: string): string {
  const exp = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
  const payload = Buffer.from(JSON.stringify({ role: 'wallet', phone, exp })).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SIGNING_KEY)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyWalletToken(token: string): string | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, providedSig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SIGNING_KEY)
    .update(payload)
    .digest('base64url');
  if (!safeCompareStrings(providedSig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      phone?: string;
      exp?: number;
    };
    if (
      parsed.role === 'wallet' &&
      typeof parsed.phone === 'string' &&
      /^\d{10}$/.test(parsed.phone) &&
      typeof parsed.exp === 'number' &&
      parsed.exp > Date.now()
    ) {
      return parsed.phone;
    }
    return null;
  } catch {
    return null;
  }
}

function requireWalletAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.header('authorization') || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Please unlock your WePromote Wallet first.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  const phone = verifyWalletToken(token);
  if (!phone || !walletAccounts.has(phone)) {
    res.status(401).json({ error: 'Wallet session expired. Please unlock with your phone & PIN.' });
    return;
  }
  res.locals.walletPhone = phone;
  next();
}

function summarizeWallet(account: WalletAccountRecord) {
  const topups = Array.from(walletTopups.values())
    .filter((t) => t.phone === account.phone)
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 15);
  return {
    phone: account.phone,
    holderName: account.holderName,
    balance: Number(account.balance.toFixed(2)),
    transactions: account.transactions.slice(0, 30),
    topups,
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

  // Security headers (preserve iframe embedding in AI Studio preview by omitting X-Frame-Options)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  app.use(express.json({ limit: '32kb' }));
  app.use((err: Error, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'body' in err) {
      res.status(400).json({ error: 'Invalid JSON payload.' });
      return;
    }
    next(err);
  });

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      mode: 'upi_only',
      upiId: MERCHANT_UPI_ID,
      webhookConfigured: Boolean(process.env.PAYMENT_WEBHOOK_SECRET),
    });
  });

  // Create server-authoritative UPI payment session (recalculates prices from catalog on server)
  app.post(
    '/api/payments/session',
    createRateLimiter('pay_session', 15, 60 * 1000),
    (req, res) => {
      const body = req.body as {
        orderId?: string;
        items?: Array<{ packageId: string; variantId: string; quantity: number }>;
        couponCode?: string | null;
        customerName?: string;
        customerPhone?: string;
        customerEmail?: string;
        businessName?: string;
      };

      const orderId = typeof body.orderId === 'string' ? body.orderId.trim() : '';
      if (!/^WP-\d{6}$/.test(orderId)) {
        res.status(400).json({ error: 'Invalid orderId format.' });
        return;
      }

      const customerName =
        typeof body.customerName === 'string' ? body.customerName.trim().slice(0, 100) : '';
      const customerPhone =
        typeof body.customerPhone === 'string' ? body.customerPhone.trim().slice(0, 24) : '';
      const customerEmail =
        typeof body.customerEmail === 'string' ? body.customerEmail.trim().slice(0, 120) : '';
      const businessName =
        typeof body.businessName === 'string'
          ? body.businessName.trim().slice(0, 100)
          : 'Direct Brand Order';

      if (customerName.length < 2 || !/^[+\d\s-]{8,15}$/.test(customerPhone)) {
        res.status(400).json({ error: 'Valid customer name and phone number are required.' });
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
        res.status(400).json({ error: 'Valid customer email is required.' });
        return;
      }

      const computed = computeServerOrderTotals(body.items || [], body.couponCode);
      if (!computed.ok) {
        res.status(400).json({ error: computed.error });
        return;
      }

      const existing = paymentSessions.get(orderId);
      if (existing) {
        res.json({
          ok: true,
          orderId: existing.orderId,
          subtotal: existing.subtotal,
          discountApplied: existing.discountApplied,
          amount: existing.amount,
          mode: 'upi_direct',
          upiId: MERCHANT_UPI_ID,
          status: existing.status,
          autoVerifyActive: true,
        });
        return;
      }

      const session: PaymentSession = {
        orderId,
        subtotal: computed.subtotal,
        discountApplied: computed.discountApplied,
        amount: computed.payableAmount,
        items: computed.normalizedItems,
        customerName,
        customerPhone,
        customerEmail,
        businessName: businessName || 'Direct Brand Order',
        status: 'pending',
        createdAt: Date.now(),
      };

      paymentSessions.set(orderId, session);

      res.json({
        ok: true,
        orderId: session.orderId,
        subtotal: session.subtotal,
        discountApplied: session.discountApplied,
        amount: session.amount,
        mode: 'upi_direct',
        upiId: MERCHANT_UPI_ID,
        status: session.status,
        autoVerifyActive: true,
      });
    }
  );

  // Public payment status polling (returns zero PII — status & amount only)
  app.get(
    '/api/payments/status/:orderId',
    createRateLimiter('pay_status', 60, 60 * 1000),
    (req, res) => {
      const orderId = String(req.params.orderId || '').trim();
      if (!/^WP-\d{6}$/.test(orderId)) {
        res.status(400).json({ error: 'Invalid orderId.' });
        return;
      }

      const session = paymentSessions.get(orderId);
      if (!session) {
        res.status(404).json({ error: 'Payment session not found.' });
        return;
      }

      res.json({
        status: session.status,
        mode: 'upi_direct',
        amount: session.amount,
        utrNumber: session.status === 'paid' ? session.utrNumber : undefined,
        paidAt: session.status === 'paid' ? session.paidAt : undefined,
        source: session.status === 'paid' ? session.source : undefined,
        webhookConfigured: Boolean(process.env.PAYMENT_WEBHOOK_SECRET),
      });
    }
  );

  // Customer UTR submission with duplicate-UTR replay protection
  app.post(
    '/api/payments/confirm-utr',
    createRateLimiter('pay_utr', 12, 60 * 1000),
    (req, res) => {
      const body = req.body as { orderId?: string; utrNumber?: string };
      const orderId = typeof body.orderId === 'string' ? body.orderId.trim() : '';
      const utrNumber =
        typeof body.utrNumber === 'string' ? body.utrNumber.trim().toUpperCase() : '';

      if (!/^WP-\d{6}$/.test(orderId)) {
        res.status(400).json({ error: 'Invalid orderId.' });
        return;
      }
      if (!isPlausibleUtr(utrNumber)) {
        res.status(400).json({
          error: 'Please enter a genuine 12-digit UPI UTR / Reference number from your payment app.',
        });
        return;
      }

      const existingOrderForUtr = usedUtrRegistry.get(utrNumber);
      if (existingOrderForUtr && existingOrderForUtr !== orderId) {
        res.status(409).json({
          error: 'This UTR reference has already been used on another order.',
        });
        return;
      }

      const session = paymentSessions.get(orderId);
      if (!session) {
        res.status(404).json({ error: 'Payment session expired. Please retry checkout.' });
        return;
      }

      usedUtrRegistry.set(utrNumber, orderId);

      if (session.status !== 'paid') {
        session.status = 'utr_submitted';
        session.utrNumber = utrNumber;
        session.source = 'manual_utr';
      }

      void dispatchOwnerWhatsAppAlert({
        orderId,
        stage: 'utr_submitted',
        customerName: session.customerName,
        customerPhone: session.customerPhone,
        customerEmail: session.customerEmail,
        businessName: session.businessName,
        items: session.items,
        subtotal: session.subtotal,
        discountApplied: session.discountApplied,
        amount: session.amount,
        paymentMethod: `UPI Instant (${MERCHANT_UPI_ID})`,
        utrNumber,
        statusLabel: 'Payment Submitted · UTR Recorded',
      });

      res.json({
        ok: true,
        orderId,
        utrNumber,
        amount: session.amount,
        status: session.status,
      });
    }
  );

  // Authenticated UPI / SMS Notification Webhook for automatic bank confirmation
  app.post(
    '/api/payments/webhook',
    createRateLimiter('pay_webhook', 30, 60 * 1000),
    (req, res) => {
      const expectedSecret = process.env.PAYMENT_WEBHOOK_SECRET;
      if (!expectedSecret) {
        res.status(503).json({ error: 'PAYMENT_WEBHOOK_SECRET is not configured on server.' });
        return;
      }

      const headerSecret = req.header('x-webhook-secret') || '';
      const body = req.body as {
        secret?: string;
        orderId?: string;
        utrNumber?: string;
        amount?: number;
        text?: string;
      };

      const providedSecret = headerSecret || (typeof body.secret === 'string' ? body.secret : '');
      if (!providedSecret || !safeCompareStrings(providedSecret, expectedSecret)) {
        res.status(401).json({ error: 'Unauthorized webhook request.' });
        return;
      }

      let refId = typeof body.orderId === 'string' ? body.orderId.trim().toUpperCase() : '';
      let utrNumber =
        typeof body.utrNumber === 'string' ? body.utrNumber.trim().toUpperCase() : '';

      if (!refId && typeof body.text === 'string') {
        const refMatch = body.text.match(/(?:WP|WTU)-\d{6}/i);
        if (refMatch) refId = refMatch[0].toUpperCase();
      }
      if (!utrNumber && typeof body.text === 'string') {
        const utrMatch = body.text.match(/\b\d{12}\b/);
        if (utrMatch) utrNumber = utrMatch[0];
      }

      if (/^WTU-\d{6}$/.test(refId)) {
        const topup = walletTopups.get(refId);
        if (!topup) {
          res.status(404).json({ error: 'Matching pending wallet top-up not found.' });
          return;
        }
        if (body.amount !== undefined && Number(body.amount) + 0.5 < topup.amount) {
          res.status(400).json({ error: 'Received amount is less than wallet top-up total.' });
          return;
        }
        const finalUtr = utrNumber || `UPI${Date.now()}`;
        const existingForUtr = usedUtrRegistry.get(finalUtr);
        if (existingForUtr && existingForUtr !== refId) {
          res.status(409).json({ error: 'Duplicate UTR rejected.' });
          return;
        }
        const wallet = walletAccounts.get(topup.phone);
        if (!wallet) {
          res.status(404).json({ error: 'Target wallet account not found.' });
          return;
        }
        if (topup.status !== 'credited') {
          usedUtrRegistry.set(finalUtr, refId);
          topup.status = 'credited';
          topup.utrNumber = finalUtr;
          topup.creditedAt = new Date().toISOString();
          wallet.balance = Number((wallet.balance + topup.amount).toFixed(2));
          wallet.transactions.unshift({
            id: `TXN-${Date.now().toString().slice(-6)}`,
            type: 'credit',
            amount: topup.amount,
            title: `Wallet Top-Up via UPI (${MERCHANT_UPI_ID})`,
            referenceId: `${refId} · UTR ${finalUtr}`,
            createdAt: new Date().toLocaleString('en-IN'),
          });
        }
        res.json({ ok: true, topupId: refId, status: 'credited', utrNumber: topup.utrNumber });
        return;
      }

      if (!/^WP-\d{6}$/.test(refId)) {
        res.status(400).json({ error: 'Could not identify valid orderId (WP-xxxxxx) or topupId (WTU-xxxxxx).' });
        return;
      }

      const session = paymentSessions.get(refId);
      if (!session) {
        res.status(404).json({ error: 'Matching pending order session not found.' });
        return;
      }

      if (body.amount !== undefined && Number(body.amount) + 0.5 < session.amount) {
        res.status(400).json({ error: 'Received payment amount is less than order total.' });
        return;
      }

      const finalUtr = utrNumber || `UPI${Date.now()}`;
      const existingOrderForUtr = usedUtrRegistry.get(finalUtr);
      if (existingOrderForUtr && existingOrderForUtr !== refId) {
        res.status(409).json({ error: 'Duplicate UTR rejected.' });
        return;
      }

      usedUtrRegistry.set(finalUtr, refId);
      session.status = 'paid';
      session.utrNumber = finalUtr;
      session.paidAt = new Date().toISOString();
      session.source = 'webhook';

      void dispatchOwnerWhatsAppAlert({
        orderId: refId,
        stage: 'paid',
        customerName: session.customerName,
        customerPhone: session.customerPhone,
        customerEmail: session.customerEmail,
        businessName: session.businessName,
        items: session.items,
        subtotal: session.subtotal,
        discountApplied: session.discountApplied,
        amount: session.amount,
        paymentMethod: `UPI Instant (${MERCHANT_UPI_ID})`,
        utrNumber: finalUtr,
        statusLabel: 'Paid & Confirmed (Webhook)',
      });

      res.json({ ok: true, orderId: refId, status: 'paid', utrNumber: session.utrNumber });
    }
  );

  // Customer Wallet Auth, Top-Up & Package Checkout Routes
  app.post(
    '/api/wallet/register',
    createRateLimiter('wallet_auth', 10, 5 * 60 * 1000),
    (req, res) => {
      const body = req.body as { phone?: string; holderName?: string; pin?: string };
      const phone = normalizePhoneKey(typeof body.phone === 'string' ? body.phone : '');
      const holderName =
        typeof body.holderName === 'string' ? body.holderName.trim().slice(0, 80) : '';
      const pin = typeof body.pin === 'string' ? body.pin.trim() : '';

      if (!/^\d{10}$/.test(phone)) {
        res.status(400).json({ error: 'Enter a valid 10-digit Indian mobile number.' });
        return;
      }
      if (holderName.length < 2) {
        res.status(400).json({ error: 'Enter your name or business name.' });
        return;
      }
      if (pin.length < 4 || pin.length > 12) {
        res.status(400).json({ error: 'Choose a Wallet PIN between 4 and 12 characters.' });
        return;
      }
      if (walletAccounts.has(phone)) {
        res.status(409).json({
          error: 'Wallet already exists for this phone number. Switch to Unlock Wallet.',
        });
        return;
      }

      const pinSalt = crypto.randomBytes(16).toString('hex');
      const account: WalletAccountRecord = {
        phone,
        holderName,
        pinSalt,
        pinHashHex: hashPasscode(pin, pinSalt),
        balance: 0,
        transactions: [],
        createdAt: Date.now(),
      };
      walletAccounts.set(phone, account);

      const token = signWalletToken(phone);
      res.json({ ok: true, token, wallet: summarizeWallet(account) });
    }
  );

  app.post(
    '/api/wallet/login',
    createRateLimiter('wallet_auth', 10, 5 * 60 * 1000),
    (req, res) => {
      const body = req.body as { phone?: string; pin?: string };
      const phone = normalizePhoneKey(typeof body.phone === 'string' ? body.phone : '');
      const pin = typeof body.pin === 'string' ? body.pin.trim() : '';

      const account = walletAccounts.get(phone);
      if (!account || !pin) {
        res.status(401).json({ error: 'Invalid mobile number or Wallet PIN.' });
        return;
      }
      const candidate = hashPasscode(pin, account.pinSalt);
      if (!safeCompareStrings(candidate, account.pinHashHex)) {
        res.status(401).json({ error: 'Invalid mobile number or Wallet PIN.' });
        return;
      }

      const token = signWalletToken(phone);
      res.json({ ok: true, token, wallet: summarizeWallet(account) });
    }
  );

  app.get('/api/wallet/me', requireWalletAuth, (_req, res) => {
    const phone = String(res.locals.walletPhone);
    const account = walletAccounts.get(phone)!;
    res.json({ ok: true, wallet: summarizeWallet(account) });
  });

  app.post(
    '/api/wallet/topup/session',
    requireWalletAuth,
    createRateLimiter('wallet_topup', 20, 60 * 1000),
    (req, res) => {
      const phone = String(res.locals.walletPhone);
      const rawAmount = Number((req.body as { amount?: number }).amount);
      const amount = Number(rawAmount.toFixed(2));
      if (!Number.isFinite(rawAmount) || amount <= 0 || amount > 100000) {
        res.status(400).json({ error: 'Enter a valid amount greater than ₹0 (up to ₹1,00,000).' });
        return;
      }
      const topupId = `WTU-${Math.floor(100000 + Math.random() * 899999)}`;
      const topup: WalletTopupRecord = {
        topupId,
        phone,
        amount,
        status: 'pending',
        createdAt: Date.now(),
      };
      walletTopups.set(topupId, topup);

      res.json({ ok: true, topup, upiId: MERCHANT_UPI_ID });
    }
  );

  app.post(
    '/api/wallet/topup/submit-utr',
    requireWalletAuth,
    createRateLimiter('wallet_topup', 12, 60 * 1000),
    (req, res) => {
      const phone = String(res.locals.walletPhone);
      const body = req.body as { topupId?: string; utrNumber?: string };
      const topupId = typeof body.topupId === 'string' ? body.topupId.trim().toUpperCase() : '';
      const utrNumber =
        typeof body.utrNumber === 'string' ? body.utrNumber.trim().toUpperCase() : '';

      if (!/^WTU-\d{6}$/.test(topupId)) {
        res.status(400).json({ error: 'Invalid top-up reference ID.' });
        return;
      }
      const topup = walletTopups.get(topupId);
      if (!topup || topup.phone !== phone) {
        res.status(404).json({ error: 'Top-up session not found for your wallet.' });
        return;
      }
      if (!isPlausibleUtr(utrNumber)) {
        res.status(400).json({
          error: 'Enter a genuine 12-digit UPI UTR / Reference number from your payment app.',
        });
        return;
      }

      const existingRefForUtr = usedUtrRegistry.get(utrNumber);
      if (existingRefForUtr && existingRefForUtr !== topupId) {
        res.status(409).json({ error: 'This UTR has already been used on another transaction.' });
        return;
      }

      usedUtrRegistry.set(utrNumber, topupId);
      if (topup.status === 'pending') {
        topup.status = 'utr_submitted';
        topup.utrNumber = utrNumber;
      }

      const account = walletAccounts.get(phone)!;
      res.json({ ok: true, topup, wallet: summarizeWallet(account) });
    }
  );

  app.post(
    '/api/wallet/pay-order',
    requireWalletAuth,
    createRateLimiter('wallet_pay', 12, 60 * 1000),
    async (req, res) => {
      const phone = String(res.locals.walletPhone);
      const account = walletAccounts.get(phone)!;
      const body = req.body as {
        orderId?: string;
        items?: Array<{ packageId: string; variantId: string; quantity: number }>;
        couponCode?: string | null;
        customerName?: string;
        customerPhone?: string;
        customerEmail?: string;
        businessName?: string;
      };

      const orderId = typeof body.orderId === 'string' ? body.orderId.trim() : '';
      if (!/^WP-\d{6}$/.test(orderId)) {
        res.status(400).json({ error: 'Invalid orderId format.' });
        return;
      }
      if (paymentSessions.has(orderId)) {
        res.status(409).json({ error: 'This order reference has already been processed.' });
        return;
      }

      const customerName =
        typeof body.customerName === 'string' ? body.customerName.trim().slice(0, 100) : '';
      const customerPhone =
        typeof body.customerPhone === 'string' ? body.customerPhone.trim().slice(0, 24) : '';
      const customerEmail =
        typeof body.customerEmail === 'string' ? body.customerEmail.trim().slice(0, 120) : '';
      const businessName =
        typeof body.businessName === 'string'
          ? body.businessName.trim().slice(0, 100)
          : 'Direct Brand Order';

      if (customerName.length < 2 || !/^[+\d\s-]{8,15}$/.test(customerPhone)) {
        res.status(400).json({ error: 'Valid customer name and phone number are required.' });
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
        res.status(400).json({ error: 'Valid customer email is required.' });
        return;
      }

      const computed = computeServerOrderTotals(body.items || [], body.couponCode);
      if (!computed.ok) {
        res.status(400).json({ error: computed.error });
        return;
      }

      if (account.balance + 0.001 < computed.payableAmount) {
        res.status(400).json({
          error: `Insufficient wallet balance. Available ₹${account.balance.toFixed(2)}, required ₹${computed.payableAmount.toFixed(2)}.`,
          shortfall: Number(Math.max(0, computed.payableAmount - account.balance).toFixed(2)),
        });
        return;
      }

      account.balance = Number((account.balance - computed.payableAmount).toFixed(2));
      const walletRef = `WLT-${orderId.slice(3)}`;
      account.transactions.unshift({
        id: `TXN-${Date.now().toString().slice(-6)}`,
        type: 'debit',
        amount: computed.payableAmount,
        title: `Package Order #${orderId}`,
        referenceId: walletRef,
        createdAt: new Date().toLocaleString('en-IN'),
      });

      const paidSession: PaymentSession = {
        orderId,
        subtotal: computed.subtotal,
        discountApplied: computed.discountApplied,
        amount: computed.payableAmount,
        items: computed.normalizedItems,
        customerName,
        customerPhone,
        customerEmail,
        businessName: businessName || 'Direct Brand Order',
        status: 'paid',
        utrNumber: walletRef,
        createdAt: Date.now(),
        paidAt: new Date().toISOString(),
        source: 'wallet',
      };
      paymentSessions.set(orderId, paidSession);

      const alert = await dispatchOwnerWhatsAppAlert({
        orderId,
        stage: 'paid',
        customerName,
        customerPhone,
        customerEmail,
        businessName: businessName || 'Direct Brand Order',
        items: computed.normalizedItems,
        subtotal: computed.subtotal,
        discountApplied: computed.discountApplied,
        amount: computed.payableAmount,
        paymentMethod: 'WePromote Wallet (Instant Balance)',
        utrNumber: walletRef,
        statusLabel: 'Paid via Wallet · Onboarding Scheduled',
      });

      res.json({
        ok: true,
        order: paidSession,
        wallet: summarizeWallet(account),
        ownerAlert: {
          deliveryStatus: alert.deliveryStatus,
          waMeUrl: alert.waMeUrl,
        },
      });
    }
  );

  // Dispatch / log Owner WhatsApp Order Notification (+91 7303066575)
  app.post(
    '/api/orders/notify-owner',
    createRateLimiter('owner_notify', 15, 60 * 1000),
    async (req, res) => {
      const body = req.body as {
        orderId?: string;
        items?: Array<{ packageId: string; variantId: string; quantity: number }>;
        couponCode?: string | null;
        customerName?: string;
        customerPhone?: string;
        customerEmail?: string;
        businessName?: string;
        paymentMethod?: string;
        utrNumber?: string;
        statusLabel?: string;
      };

      const orderId = typeof body.orderId === 'string' ? body.orderId.trim() : '';
      if (!/^WP-\d{6}$/.test(orderId)) {
        res.status(400).json({ error: 'Invalid orderId.' });
        return;
      }

      const customerName =
        typeof body.customerName === 'string' ? body.customerName.trim().slice(0, 100) : '';
      const customerPhone =
        typeof body.customerPhone === 'string' ? body.customerPhone.trim().slice(0, 24) : '';
      const customerEmail =
        typeof body.customerEmail === 'string' ? body.customerEmail.trim().slice(0, 120) : '';
      const businessName =
        typeof body.businessName === 'string'
          ? body.businessName.trim().slice(0, 100)
          : 'Direct Brand Order';

      if (customerName.length < 2 || !/^[+\d\s-]{8,15}$/.test(customerPhone)) {
        res.status(400).json({ error: 'Valid customer name and phone required.' });
        return;
      }

      const computed = computeServerOrderTotals(body.items || [], body.couponCode);
      if (!computed.ok) {
        res.status(400).json({ error: computed.error });
        return;
      }

      if (!paymentSessions.has(orderId)) {
        paymentSessions.set(orderId, {
          orderId,
          subtotal: computed.subtotal,
          discountApplied: computed.discountApplied,
          amount: computed.payableAmount,
          items: computed.normalizedItems,
          customerName,
          customerPhone,
          customerEmail: customerEmail || 'info@wepromote.co.in',
          businessName: businessName || 'Direct Brand Order',
          status: 'pending',
          utrNumber: typeof body.utrNumber === 'string' ? body.utrNumber.trim() : undefined,
          createdAt: Date.now(),
        });
      }

      const alert = await dispatchOwnerWhatsAppAlert({
        orderId,
        stage: body.utrNumber ? 'utr_submitted' : 'order_received',
        customerName,
        customerPhone,
        customerEmail: customerEmail || 'info@wepromote.co.in',
        businessName: businessName || 'Direct Brand Order',
        items: computed.normalizedItems,
        subtotal: computed.subtotal,
        discountApplied: computed.discountApplied,
        amount: computed.payableAmount,
        paymentMethod:
          typeof body.paymentMethod === 'string'
            ? body.paymentMethod.slice(0, 60)
            : 'WhatsApp Desk (+91 7303066575)',
        utrNumber: typeof body.utrNumber === 'string' ? body.utrNumber.trim() : undefined,
        statusLabel:
          typeof body.statusLabel === 'string'
            ? body.statusLabel.slice(0, 60)
            : 'Order Received · Pending Onboarding',
      });

      res.json({
        ok: true,
        deliveryStatus: alert.deliveryStatus,
        waMeUrl: alert.waMeUrl,
      });
    }
  );

  // Merchant Desk Auth Status & First-Run Bootstrap
  app.get('/api/admin/auth-state', (_req, res) => {
    const envConfigured = Boolean(process.env.MERCHANT_ADMIN_PASSCODE);
    res.json({
      configured: envConfigured || claimedAdminCreds !== null,
      needsFirstRunSetup: !envConfigured && claimedAdminCreds === null,
    });
  });

  app.post(
    '/api/admin/setup',
    createRateLimiter('admin_auth', 8, 5 * 60 * 1000),
    (req, res) => {
      if (process.env.MERCHANT_ADMIN_PASSCODE || claimedAdminCreds !== null) {
        res.status(403).json({ error: 'Merchant passcode is already configured.' });
        return;
      }

      const passcode =
        typeof (req.body as { passcode?: string }).passcode === 'string'
          ? (req.body as { passcode: string }).passcode.trim()
          : '';

      if (passcode.length < 6 || passcode.length > 64) {
        res.status(400).json({ error: 'Choose a passcode between 6 and 64 characters.' });
        return;
      }

      const salt = crypto.randomBytes(16).toString('hex');
      claimedAdminCreds = {
        salt,
        hashHex: hashPasscode(passcode, salt),
      };

      const token = signMerchantToken();
      res.json({ ok: true, token });
    }
  );

  app.post(
    '/api/admin/login',
    createRateLimiter('admin_auth', 8, 5 * 60 * 1000),
    (req, res) => {
      const passcode =
        typeof (req.body as { passcode?: string }).passcode === 'string'
          ? (req.body as { passcode: string }).passcode.trim()
          : '';

      if (!passcode || !verifyPasscode(passcode)) {
        res.status(401).json({ error: 'Invalid merchant passcode.' });
        return;
      }

      const token = signMerchantToken();
      res.json({ ok: true, token });
    }
  );

  app.get('/api/admin/orders', requireMerchantAuth, (_req, res) => {
    const orders = Array.from(paymentSessions.values()).sort(
      (a, b) => b.createdAt - a.createdAt
    );
    const topups = Array.from(walletTopups.values())
      .sort((a, b) => b.createdAt - a.createdAt)
      .map((t) => ({
        ...t,
        holderName: walletAccounts.get(t.phone)?.holderName || 'Customer',
      }));
    const wallets = Array.from(walletAccounts.values())
      .sort((a, b) => b.createdAt - a.createdAt)
      .map((w) => ({
        phone: w.phone,
        holderName: w.holderName,
        balance: Number(w.balance.toFixed(2)),
        transactionCount: w.transactions.length,
      }));
    res.json({
      ok: true,
      orders,
      topups,
      wallets,
      ownerAlerts: ownerWhatsAppAlerts.slice(0, 40),
    });
  });

  // Merchant clicks "Approve Payment" -> customer browser auto-detects "paid" immediately!
  app.post('/api/admin/verify-payment', requireMerchantAuth, (req, res) => {
    const body = req.body as { orderId?: string; utrNumber?: string };
    const orderId = typeof body.orderId === 'string' ? body.orderId.trim() : '';
    const suppliedUtr =
      typeof body.utrNumber === 'string' ? body.utrNumber.trim().toUpperCase() : '';

    if (!/^WP-\d{6}$/.test(orderId)) {
      res.status(400).json({ error: 'Invalid orderId.' });
      return;
    }

    const session = paymentSessions.get(orderId);
    if (!session) {
      res.status(404).json({ error: 'Order session not found.' });
      return;
    }

    const finalUtr = suppliedUtr || session.utrNumber || `VERIFIED-${orderId.slice(3)}`;
    if (suppliedUtr && !isPlausibleUtr(suppliedUtr)) {
      res.status(400).json({ error: 'Invalid UTR format.' });
      return;
    }

    const existingOrderForUtr = usedUtrRegistry.get(finalUtr);
    if (existingOrderForUtr && existingOrderForUtr !== orderId) {
      res.status(409).json({ error: 'This UTR is already assigned to another order.' });
      return;
    }

    usedUtrRegistry.set(finalUtr, orderId);
    session.status = 'paid';
    session.utrNumber = finalUtr;
    session.paidAt = new Date().toISOString();
    session.source = 'merchant_desk';

    void dispatchOwnerWhatsAppAlert({
      orderId,
      stage: 'paid',
      customerName: session.customerName,
      customerPhone: session.customerPhone,
      customerEmail: session.customerEmail,
      businessName: session.businessName,
      items: session.items,
      subtotal: session.subtotal,
      discountApplied: session.discountApplied,
      amount: session.amount,
      paymentMethod: `UPI Instant (${MERCHANT_UPI_ID})`,
      utrNumber: finalUtr,
      statusLabel: 'Paid & Confirmed (Merchant Approved)',
    });

    res.json({ ok: true, order: session });
  });

  // Merchant approves a pending Wallet UPI Top-Up -> customer's Wallet balance updates live
  app.post('/api/admin/verify-topup', requireMerchantAuth, (req, res) => {
    const body = req.body as { topupId?: string; utrNumber?: string };
    const topupId = typeof body.topupId === 'string' ? body.topupId.trim().toUpperCase() : '';
    const suppliedUtr =
      typeof body.utrNumber === 'string' ? body.utrNumber.trim().toUpperCase() : '';

    if (!/^WTU-\d{6}$/.test(topupId)) {
      res.status(400).json({ error: 'Invalid topupId.' });
      return;
    }

    const topup = walletTopups.get(topupId);
    if (!topup) {
      res.status(404).json({ error: 'Wallet top-up request not found.' });
      return;
    }
    if (topup.status === 'credited') {
      res.status(409).json({ error: 'This top-up has already been credited.' });
      return;
    }

    const account = walletAccounts.get(topup.phone);
    if (!account) {
      res.status(404).json({ error: 'Wallet account not found.' });
      return;
    }

    const finalUtr = suppliedUtr || topup.utrNumber || `VERIFIED-${topupId.slice(4)}`;
    if (suppliedUtr && !isPlausibleUtr(suppliedUtr)) {
      res.status(400).json({ error: 'Invalid UTR format.' });
      return;
    }

    const existingForUtr = usedUtrRegistry.get(finalUtr);
    if (existingForUtr && existingForUtr !== topupId) {
      res.status(409).json({ error: 'This UTR has already been used on another transaction.' });
      return;
    }

    usedUtrRegistry.set(finalUtr, topupId);
    topup.status = 'credited';
    topup.utrNumber = finalUtr;
    topup.creditedAt = new Date().toISOString();

    account.balance = Number((account.balance + topup.amount).toFixed(2));
    account.transactions.unshift({
      id: `TXN-${Date.now().toString().slice(-6)}`,
      type: 'credit',
      amount: topup.amount,
      title: `Wallet Top-Up Approved (${MERCHANT_UPI_ID})`,
      referenceId: `${topupId} · UTR ${finalUtr}`,
      createdAt: new Date().toLocaleString('en-IN'),
    });

    res.json({ ok: true, topup, balance: account.balance });
  });

  // Merchant manual wallet credit (for offline bank transfer / NEFT / promo adjustment)
  app.post('/api/admin/wallet-adjust', requireMerchantAuth, (req, res) => {
    const body = req.body as { phone?: string; amount?: number; note?: string };
    const phone = normalizePhoneKey(typeof body.phone === 'string' ? body.phone : '');
    const amount = Number(body.amount);
    const note =
      typeof body.note === 'string' && body.note.trim().length > 0
        ? body.note.trim().slice(0, 80)
        : 'Merchant Wallet Credit';

    if (!/^\d{10}$/.test(phone)) {
      res.status(400).json({ error: 'Valid 10-digit registered mobile number required.' });
      return;
    }
    const account = walletAccounts.get(phone);
    if (!account) {
      res.status(404).json({ error: 'No wallet found for this mobile number.' });
      return;
    }
    const cleanAmt = Number(amount.toFixed(2));
    if (!Number.isFinite(amount) || cleanAmt <= 0 || cleanAmt > 100000) {
      res.status(400).json({ error: 'Enter a credit amount greater than ₹0 (up to ₹1,00,000).' });
      return;
    }
    account.balance = Number((account.balance + cleanAmt).toFixed(2));
    account.transactions.unshift({
      id: `TXN-${Date.now().toString().slice(-6)}`,
      type: 'credit',
      amount: cleanAmt,
      title: note,
      referenceId: `DESK-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toLocaleString('en-IN'),
    });

    res.json({ ok: true, phone, balance: account.balance });
  });

  app.get('/robots.txt', (req, res) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${baseUrl.replace(/\/+$/, '')}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/+$/, '');
    const routes = [
      '/',
      '/shop',
      '/our-clients',
      '/about-us',
      '/ceo-founder',
      '/privacy-policy',
      '/term-and-condition',
      '/refund-policy',
      '/careers',
      '/training',
      '/product/social-media-starter-package',
      '/unlocking-creativity-embrace-your-inner-artist',
      '/exploring-new-horizons-adventures-await',
      '/beyond-the-surface-unveiling-hidden-gems',
      '/navigating-the-unknown-a-journey-discovery',
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
      .map((r) => `  <url><loc>${baseUrl}${r}</loc></url>`)
      .join('\n')}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(import.meta.dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`WePromote UPI server listening on http://0.0.0.0:${PORT}`);
  });

  const shutdown = () => {
    server.close(() => process.exit(0));
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
