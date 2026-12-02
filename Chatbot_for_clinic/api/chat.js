'use strict';

/**
 * Vercel Function: POST /api/chat  (chat with the Gemini receptionist)
 *                  GET  /api/chat  (health check: is GEMINI_API_KEY set and valid?)
 * Logic lives in ./_lib/chat-core.js (shared with the Netlify function).
 */
const { handleChat, healthCheck } = require('./_lib/chat-core');
const { clientIp, readBody, send } = require('./_lib/http');

module.exports = async function handler(req, res) {
  if (req.method === 'GET') {
    const { status, body } = await healthCheck();
    return send(res, status, body);
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return send(res, 405, { error: 'Method Not Allowed. Use POST.' });
  }
  const body = readBody(req);
  if (body === null) return send(res, 400, { error: 'Invalid JSON payload in request body.' });
  const ip = clientIp(req.headers, req.socket && req.socket.remoteAddress);
  const result = await handleChat(body, ip);
  return send(res, result.status, result.body);
};
