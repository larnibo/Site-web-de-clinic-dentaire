/**
 * Shared appointment logic (platform-agnostic).
 *
 * Used by:
 *  - Vercel:  api/appointment.js
 *  - Netlify: netlify/functions/appointment.js
 *
 * Sources: the Contact page form ('contact_form') and the chatbot booking flow ('chatbot').
 *
 * DELIVERY TO THE CLINIC (configure at least one, otherwise requests only reach the server logs):
 *  - APPOINTMENT_WEBHOOK_URL : any URL receiving a JSON POST (Google Apps Script → Google Sheets,
 *                              Zapier / Make "Catch hook", Discord/Slack-compatible relay, ...)
 *  - RESEND_API_KEY + CLINIC_EMAIL (+ optional RESEND_FROM) : e-mail via https://resend.com
 *    (no npm package needed). RESEND_FROM defaults to Resend's test sender "onboarding@resend.dev".
 */

'use strict';

const LIMITS = { fullName: 100, phone: 40, email: 120, service: 100, dateTime: 80, message: 500 };
const ALLOWED_SOURCES = ['contact_form', 'chatbot', 'website', 'test'];

function clean(value, max) {
  // Strip control characters and trim; keep it short.
  return String(value == null ? '' : value).replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function validate(payload) {
  const booking = {
    fullName: clean(payload.fullName, LIMITS.fullName),
    phone: clean(payload.phone, LIMITS.phone),
    email: clean(payload.email, LIMITS.email),
    service: clean(payload.service, LIMITS.service) || 'Général',
    dateTime: clean(payload.dateTime, LIMITS.dateTime) || 'À convenir',
    message: clean(payload.message, LIMITS.message),
    source: ALLOWED_SOURCES.includes(payload.source) ? payload.source : 'website',
    receivedAt: new Date().toISOString()
  };

  if (!booking.fullName || !booking.phone) {
    return { error: 'Le nom et le numéro de téléphone sont obligatoires.' };
  }
  const digits = booking.phone.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) {
    return { error: 'Numéro de téléphone invalide.' };
  }
  if (booking.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email)) {
    return { error: 'Adresse e-mail invalide.' };
  }
  return { booking };
}

async function sendWebhook(booking) {
  const url = (process.env.APPOINTMENT_WEBHOOK_URL || '').trim();
  if (!url) return null;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(booking),
    redirect: 'follow', // Google Apps Script web apps answer with a redirect
    signal: AbortSignal.timeout(10000)
  });
  if (!res.ok) throw new Error(`Webhook HTTP ${res.status}`);
  return 'webhook';
}

async function sendEmail(booking) {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  const to = (process.env.CLINIC_EMAIL || '').trim();
  if (!apiKey || !to) return null;
  const from = (process.env.RESEND_FROM || 'Clinique Sourire <onboarding@resend.dev>').trim();
  const rows = [
    ['Patient', booking.fullName],
    ['Téléphone', booking.phone],
    ['E-mail', booking.email || '—'],
    ['Soin', booking.service],
    ['Date souhaitée', booking.dateTime],
    ['Message', booking.message || '—'],
    ['Source', booking.source],
    ['Reçu le', booking.receivedAt]
  ];
  const html = `<h2>🦷 Nouvelle demande de rendez-vous</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`)
    .join('')}</table>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      from,
      to: to.split(',').map(s => s.trim()).filter(Boolean),
      subject: `🦷 Nouveau RDV : ${booking.fullName} - ${booking.service}`,
      html,
      ...(booking.email ? { reply_to: booking.email } : {})
    }),
    signal: AbortSignal.timeout(10000)
  });
  if (!res.ok) throw new Error(`Resend HTTP ${res.status}: ${(await res.text().catch(() => '')).slice(0, 200)}`);
  return 'email';
}

async function handleAppointment(payload) {
  if (!payload || typeof payload !== 'object') {
    return { status: 400, body: { success: false, error: 'Invalid JSON payload.' } };
  }

  const { booking, error } = validate(payload);
  if (error) return { status: 400, body: { success: false, error } };

  // Server log (always) — visible in Vercel / Netlify function logs.
  console.log('📌 NOUVELLE DEMANDE DE RENDEZ-VOUS :', JSON.stringify(booking));

  const delivered = [];
  const failures = [];
  for (const send of [sendWebhook, sendEmail]) {
    try {
      const channel = await send(booking);
      if (channel) delivered.push(channel);
    } catch (err) {
      failures.push(err.message);
      console.error('[appointment] delivery failed:', err.message);
    }
  }

  // A channel is configured but every one of them failed: tell the patient to call instead.
  if (delivered.length === 0 && failures.length > 0) {
    return { status: 502, body: { success: false, error: "Impossible de transmettre la demande. Merci d'appeler le +216 71 860 000." } };
  }
  if (delivered.length === 0) {
    console.warn('[appointment] No delivery channel configured (APPOINTMENT_WEBHOOK_URL or RESEND_API_KEY + CLINIC_EMAIL): request only stored in logs.');
  }

  return {
    status: 200,
    body: {
      success: true,
      message: 'Demande de rendez-vous enregistrée avec succès.',
      bookingId: 'RDV-' + Date.now().toString(36).toUpperCase(),
      delivered
    }
  };
}

module.exports = { handleAppointment, validate };
