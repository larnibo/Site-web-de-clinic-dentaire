/**
 * Netlify Function: /.netlify/functions/appointment  (also reachable as /api/appointment, see netlify.toml)
 * Logic lives in api/_lib/appointment-core.js (shared with the Vercel function).
 * Delivery to the clinic: set APPOINTMENT_WEBHOOK_URL and/or RESEND_API_KEY + CLINIC_EMAIL.
 */
const { handleAppointment } = require('../../api/_lib/appointment-core');

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body)
});

exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') {
    return { ...json(405, { error: 'Method Not Allowed. Please send a POST request.' }), headers: { 'Content-Type': 'application/json', Allow: 'POST' } };
  }
  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch (err) {
    return json(400, { success: false, error: 'Invalid JSON payload.' });
  }
  const result = await handleAppointment(payload);
  return json(result.status, result.body);
};
