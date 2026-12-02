/**
 * Netlify Function: /.netlify/functions/chat  (also reachable as /api/chat, see netlify.toml)
 * Logic lives in api/_lib/chat-core.js (shared with the Vercel function).
 */
const { handleChat, healthCheck } = require('../../api/_lib/chat-core');

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body)
});

exports.handler = async function (event) {
  if (event.httpMethod === 'GET') {
    const { status, body } = await healthCheck();
    return json(status, body);
  }
  if (event.httpMethod !== 'POST') {
    return { ...json(405, { error: 'Method Not Allowed. Use POST.' }), headers: { 'Content-Type': 'application/json', Allow: 'GET, POST' } };
  }

  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch (err) {
    return json(400, { error: 'Invalid JSON payload in request body.' });
  }

  const headers = event.headers || {};
  const ip = String(headers['x-nf-client-connection-ip'] || headers['client-ip'] || headers['x-forwarded-for'] || 'unknown-ip')
    .split(',')[0]
    .trim();

  const result = await handleChat(body, ip);
  return json(result.status, result.body);
};
