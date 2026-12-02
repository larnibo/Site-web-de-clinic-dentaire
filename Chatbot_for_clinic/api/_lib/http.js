'use strict';

/** Shared helpers for the Vercel (req, res) functions. */

function clientIp(headers, fallback) {
  const fwd = headers['x-forwarded-for'] || headers['x-real-ip'] || '';
  return String(fwd).split(',')[0].trim() || fallback || 'unknown-ip';
}

/** Vercel parses JSON bodies lazily and throws on invalid JSON: read it safely. */
function readBody(req) {
  try {
    const body = req.body;
    if (typeof body === 'string') return body ? JSON.parse(body) : {};
    return body || {};
  } catch (e) {
    return null;
  }
}

function send(res, status, body) {
  res.setHeader('Cache-Control', 'no-store');
  res.status(status).json(body);
}

module.exports = { clientIp, readBody, send };
