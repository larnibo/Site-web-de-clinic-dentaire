/**
 * Node.js tests for the serverless functions (npm test) — no network, no real key needed.
 * Covers the shared core plus both wrappers: Vercel (api/*.js) and Netlify (netlify/functions/*.js).
 * Google Gemini / webhook calls are replaced by a fake global fetch.
 */

const assert = require('assert');
const netlifyChat = require('./netlify/functions/chat');
const netlifyAppointment = require('./netlify/functions/appointment');
const vercelChat = require('./api/chat');
const vercelAppointment = require('./api/appointment');

const realFetch = global.fetch;
let calls = [];

/** Install a fake fetch answering from a list of handlers [(url, opts) => {status, body} | undefined]. */
function mockFetch(handler) {
  calls = [];
  global.fetch = async (url, opts = {}) => {
    calls.push({ url: String(url), opts });
    const r = handler(String(url), opts) || { status: 500, body: {} };
    return {
      ok: r.status >= 200 && r.status < 300,
      status: r.status,
      json: async () => r.body,
      text: async () => JSON.stringify(r.body)
    };
  };
}

const geminiOk = text => ({ status: 200, body: { candidates: [{ content: { parts: [{ text }] }, finishReason: 'STOP' }] } });

/** Minimal Vercel (req, res) harness. */
async function callVercel(fn, { method = 'POST', body, ip = '10.0.0.1' } = {}) {
  const res = {
    statusCode: 200,
    headers: {},
    payload: undefined,
    setHeader(k, v) { this.headers[k.toLowerCase()] = v; },
    status(code) { this.statusCode = code; return this; },
    json(obj) { this.payload = obj; return this; }
  };
  await fn({ method, body, headers: { 'x-forwarded-for': ip }, socket: {} }, res);
  return res;
}

const chatBody = (text, language = 'fr') => ({
  messages: [{ role: 'assistant', text: 'Bonjour ! Comment puis-je vous aider ?' }, { role: 'user', text }],
  language
});

let ipCounter = 0;
const freshIp = () => `10.1.0.${++ipCounter}`;

async function runTests() {
  console.log('Running serverless function tests (Vercel + Netlify)...');
  delete process.env.APPOINTMENT_WEBHOOK_URL;
  delete process.env.RESEND_API_KEY;
  delete process.env.CLINIC_EMAIL;
  delete process.env.GEMINI_MODEL;

  // 1. Method guards
  assert.strictEqual((await netlifyChat.handler({ httpMethod: 'PUT', headers: {} })).statusCode, 405);
  assert.strictEqual((await callVercel(vercelChat, { method: 'PUT' })).statusCode, 405);

  // 2. No key -> friendly patient message (no technical text), warning flag for the developer
  delete process.env.GEMINI_API_KEY;
  let r = await callVercel(vercelChat, { body: chatBody('Bonjour'), ip: freshIp() });
  assert.strictEqual(r.statusCode, 200);
  assert.ok(r.payload.reply.includes('+216 71 860 000'));
  assert.ok(!r.payload.reply.includes('GEMINI_API_KEY'), 'patients must not see setup instructions');
  assert.strictEqual(r.payload.warning, 'GEMINI_API_KEY is not set.');

  let h = await callVercel(vercelChat, { method: 'GET' });
  assert.strictEqual(h.payload.geminiKeyConfigured, false);

  // 3. Bad input
  assert.strictEqual((await callVercel(vercelChat, { body: '{not json' })).statusCode, 400);
  assert.strictEqual((await callVercel(vercelChat, { body: { messages: [] }, ip: freshIp() })).statusCode, 400);

  // 4. With a key: happy path, history converted to alternating Gemini turns starting with "user"
  process.env.GEMINI_API_KEY = 'test-key';
  mockFetch(url => (url.includes(':generateContent') ? geminiOk('Nous sommes ouverts du lundi au vendredi, 08:00 - 18:00.') : undefined));
  r = await callVercel(vercelChat, { body: chatBody('Quels sont vos horaires ?'), ip: freshIp() });
  assert.strictEqual(r.statusCode, 200);
  assert.ok(r.payload.reply.includes('08:00'));
  const sent = JSON.parse(calls[0].opts.body);
  assert.strictEqual(calls[0].opts.headers['x-goog-api-key'], 'test-key');
  assert.ok(calls[0].url.includes('gemini-2.5-flash'));
  assert.strictEqual(sent.contents[0].role, 'user', 'leading bot welcome message must be dropped');
  assert.strictEqual(sent.contents.length, 1);
  assert.ok(sent.systemInstruction.parts[0].text.includes('TODAY (Tunis time)'));
  assert.deepStrictEqual(sent.generationConfig.thinkingConfig, { thinkingBudget: 0 });

  // Same through the Netlify wrapper
  const n = await netlifyChat.handler({ httpMethod: 'POST', headers: { 'x-nf-client-connection-ip': freshIp() }, body: JSON.stringify(chatBody('Horaires ?')) });
  assert.strictEqual(n.statusCode, 200);
  assert.ok(JSON.parse(n.body).reply.includes('08:00'));

  // 5. Retired model name -> automatic fallback to the next model
  process.env.GEMINI_MODEL = 'gemini-1.5-flash';
  mockFetch(url => {
    if (url.includes('gemini-1.5-flash')) return { status: 404, body: { error: { message: 'models/gemini-1.5-flash is not found' } } };
    if (url.includes(':generateContent')) return geminiOk('Réponse du modèle de secours');
  });
  r = await callVercel(vercelChat, { body: chatBody('Bonjour'), ip: freshIp() });
  assert.strictEqual(r.payload.reply, 'Réponse du modèle de secours');
  assert.strictEqual(calls.length, 2);
  delete process.env.GEMINI_MODEL;

  // 6. Google quota exceeded (429) -> "busy" message, Arabic when asked in Arabic
  mockFetch(() => ({ status: 429, body: { error: { message: 'Resource exhausted' } } }));
  r = await callVercel(vercelChat, { body: chatBody('مرحبا', 'ar'), ip: freshIp() });
  assert.strictEqual(r.statusCode, 200);
  assert.ok(/[؀-ۿ]/.test(r.payload.reply));
  assert.ok(!('error' in r.payload), 'no internal error details leaked');

  // 7. Invalid key -> friendly fallback, no retry on other models, health check reports it
  mockFetch(() => ({ status: 400, body: { error: { message: 'API key not valid. Please pass a valid API key.' } } }));
  r = await callVercel(vercelChat, { body: chatBody('Bonjour'), ip: freshIp() });
  assert.ok(r.payload.reply.includes('+216 71 860 000'));
  assert.strictEqual(calls.length, 1);
  h = await callVercel(vercelChat, { method: 'GET' });
  assert.strictEqual(h.payload.geminiKeyValid, false);
  assert.ok(!JSON.stringify(h.payload).includes('test-key'), 'health check must never echo the key');

  mockFetch(url => (url.endsWith('/gemini-2.5-flash') ? { status: 200, body: { name: 'models/gemini-2.5-flash' } } : undefined));
  h = await callVercel(vercelChat, { method: 'GET' });
  assert.strictEqual(h.payload.ok, true);

  // 8. Rate limiting (20/min per IP)
  mockFetch(() => geminiOk('ok'));
  const ip = freshIp();
  for (let i = 0; i < 20; i++) await callVercel(vercelChat, { body: chatBody('hi'), ip });
  r = await callVercel(vercelChat, { body: chatBody('hi'), ip });
  assert.strictEqual(r.statusCode, 429);

  // 9. Appointments: validation
  let a = await netlifyAppointment.handler({ httpMethod: 'POST', headers: {}, body: JSON.stringify({ fullName: '' }) });
  assert.strictEqual(a.statusCode, 400);
  a = await callVercel(vercelAppointment, { body: { fullName: 'Karim', phone: '12' } });
  assert.strictEqual(a.statusCode, 400, 'too-short phone rejected');

  const booking = { fullName: 'Karim Mansour', phone: '+216 98 456 789', service: 'Détartrage', dateTime: '2026-12-10T10:00', source: 'test' };

  // No delivery channel configured -> accepted (logged), delivered = []
  a = await callVercel(vercelAppointment, { body: booking });
  assert.strictEqual(a.statusCode, 200);
  assert.strictEqual(a.payload.success, true);
  assert.deepStrictEqual(a.payload.delivered, []);

  // Webhook + e-mail configured -> both called
  process.env.APPOINTMENT_WEBHOOK_URL = 'https://hooks.example.test/rdv';
  process.env.RESEND_API_KEY = 're_test';
  process.env.CLINIC_EMAIL = 'clinic@example.test';
  mockFetch(() => ({ status: 200, body: { id: 'x' } }));
  a = await netlifyAppointment.handler({ httpMethod: 'POST', headers: {}, body: JSON.stringify({ ...booking, fullName: '<b>Karim</b>' }) });
  assert.strictEqual(a.statusCode, 200);
  assert.deepStrictEqual(JSON.parse(a.body).delivered, ['webhook', 'email']);
  const emailCall = calls.find(c => c.url.includes('resend.com'));
  assert.ok(!JSON.parse(emailCall.opts.body).html.includes('<b>Karim'), 'patient input is HTML-escaped in the e-mail');

  // Configured channel failing -> patient told to call instead of a fake confirmation
  process.env.RESEND_API_KEY = '';
  mockFetch(() => ({ status: 500, body: {} }));
  a = await callVercel(vercelAppointment, { body: booking });
  assert.strictEqual(a.statusCode, 502);
  assert.strictEqual(a.payload.success, false);

  global.fetch = realFetch;
  console.log('All serverless function tests passed!');
}

runTests().catch(err => {
  global.fetch = realFetch;
  console.error('Test failed:', err);
  process.exit(1);
});
