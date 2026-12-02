/**
 * Node.js verification test for Netlify Functions (npm test)
 * Tests /netlify/functions/chat.js and /netlify/functions/appointment.js
 */

const assert = require('assert');
const chatFn = require('./netlify/functions/chat');
const appointmentFn = require('./netlify/functions/appointment');

async function runTests() {
  console.log('Running Netlify Functions Node.js tests...');

  // 1. Test chat.js method guard
  const getRes = await chatFn.handler({ httpMethod: 'GET', headers: {} }, {});
  assert.strictEqual(getRes.statusCode, 405, 'GET to chat should return 405');

  // 2. Test chat.js missing key friendly instructional fallback
  const prevKey = process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_API_KEY;
  const chatRes = await chatFn.handler({
    httpMethod: 'POST',
    headers: { 'x-nf-client-connection-ip': '127.0.0.1' },
    body: JSON.stringify({
      messages: [{ role: 'user', text: 'Bonjour' }],
      language: 'fr'
    })
  }, {});
  assert.strictEqual(chatRes.statusCode, 200);
  const chatBody = JSON.parse(chatRes.body);
  assert.ok(chatBody.reply && chatBody.reply.includes('GEMINI_API_KEY'));
  if (prevKey !== undefined) process.env.GEMINI_API_KEY = prevKey;

  // 3. Test appointment.js validation
  const badApt = await appointmentFn.handler({
    httpMethod: 'POST',
    headers: {},
    body: JSON.stringify({ fullName: '' })
  }, {});
  assert.strictEqual(badApt.statusCode, 400, 'Missing fields should return 400');

  // 4. Test appointment.js success
  const okApt = await appointmentFn.handler({
    httpMethod: 'POST',
    headers: {},
    body: JSON.stringify({
      fullName: 'Karim Mansour',
      phone: '+216 98 456 789',
      service: 'Détartrage',
      dateTime: '2026-12-10T10:00',
      source: 'test'
    })
  }, {});
  assert.strictEqual(okApt.statusCode, 200);
  const okBody = JSON.parse(okApt.body);
  assert.strictEqual(okBody.success, true);

  console.log('All Node.js Netlify Function tests passed!');
}

runTests().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});
