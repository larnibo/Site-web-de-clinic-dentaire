'use strict';

/**
 * Vercel Function: POST /api/appointment
 * Logic lives in ./_lib/appointment-core.js (shared with the Netlify function).
 */
const { handleAppointment } = require('./_lib/appointment-core');
const { readBody, send } = require('./_lib/http');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { error: 'Method Not Allowed. Please send a POST request.' });
  }
  const body = readBody(req);
  if (body === null) return send(res, 400, { success: false, error: 'Invalid JSON payload.' });
  const result = await handleAppointment(body);
  return send(res, result.status, result.body);
};
