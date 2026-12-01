import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker, { parseLead, formatLead, emailFor } from '../src/index.js';

const env = {
  BOT_TOKEN: 'T',
  LEAD_CHAT_ID: '-100',
  LEAD_TOPIC_ID: '42',
  ALLOWED_ORIGINS: 'https://octopos.uz,https://www.octopos.uz',
};
const good = {
  name: ' Aziz <b> ', phone: '+998901234567', businessType: 'cafe', city: 'Toshkent',
  lang: 'ru', page: '/ru/', utm: { source: 'instagram', medium: null, campaign: 'nov' },
  website: '', elapsedMs: 8000,
};
const req = (body, origin = 'https://octopos.uz', method = 'POST') =>
  new Request('https://octopos.uz/api/lead', {
    method, headers: { origin, 'content-type': 'application/json' },
    body: method === 'POST' ? JSON.stringify(body) : undefined,
  });

let sent;
globalThis.fetch = async (url, init) => {
  sent = { url, body: JSON.parse(init.body) };
  return new Response('{"ok":true}', { status: env.__tgStatus ?? 200 });
};

test('valid lead posts to the topic with a Take it button', async () => {
  sent = null;
  const r = await worker.fetch(req(good), env);
  assert.equal(r.status, 200);
  assert.equal(sent.url, 'https://api.telegram.org/botT/sendMessage');
  assert.equal(sent.body.chat_id, '-100');
  assert.equal(sent.body.message_thread_id, 42);
  assert.match(sent.body.text, /Aziz &lt;b&gt;/);
  assert.match(sent.body.text, /\+998901234567/);
  assert.match(sent.body.text, /Kafe/);
  assert.match(sent.body.text, /instagram \/ – \/ nov/);
  assert.equal(sent.body.reply_markup.inline_keyboard[0][0].callback_data, 'lead:take');
});

test('honeypot and too-fast submits are dropped with 200', async () => {
  for (const b of [{ ...good, website: 'x' }, { ...good, elapsedMs: 100 }]) {
    sent = null;
    const r = await worker.fetch(req(b), env);
    assert.equal(r.status, 200);
    assert.equal(sent, null);
  }
});

test('bad input → 400, wrong origin → 403, GET → 405', async () => {
  assert.equal((await worker.fetch(req({ ...good, phone: '901234567' }), env)).status, 400);
  assert.equal((await worker.fetch(req({ ...good, name: '  ' }), env)).status, 400);
  assert.equal((await worker.fetch(req(good, 'https://evil.example'), env)).status, 403);
  assert.equal((await worker.fetch(req(null, 'https://octopos.uz', 'GET'), env)).status, 405);
});

test('Telegram and email both failing → 502 so the site shows its fallback', async () => {
  env.__tgStatus = 400;
  assert.equal((await worker.fetch(req(good), env)).status, 502);
  delete env.__tgStatus;
});

test('unknown business type and lang are normalised; empty topic omits thread', async () => {
  const { lead } = parseLead({ ...good, businessType: 'bank', lang: 'xx', utm: { source: '' } });
  assert.equal(lead.businessType, null);
  assert.equal(lead.lang, 'uz');
  assert.equal(lead.utm, null);
  assert.doesNotMatch(formatLead(lead), /Biznes/);
  sent = null;
  await worker.fetch(req(good), { ...env, LEAD_TOPIC_ID: '' });
  assert.equal('message_thread_id' in sent.body, false);
});

test('ticked apps are kept (known ones only) and shown in the message', () => {
  const { lead } = parseLead({ ...good, apps: ['guest', 'kitchen', 'kitchen', 'bank', 7] });
  assert.deepEqual(lead.apps, ['guest', 'kitchen']);
  assert.match(formatLead(lead), /Ilovalar:<\/b> Order \(QR menyu\), Kitchen/);
  assert.deepEqual(parseLead({ ...good, apps: 'guest' }).lead.apps, []);
});

test('email copy goes to support@ and counts as delivery when Telegram fails', async () => {
  const mails = [];
  const mailEnv = { ...env, __tgStatus: 500, LEAD_EMAIL: { send: async (m) => { mails.push(m); return { messageId: 'x' }; } } };
  env.__tgStatus = 500;
  const r = await worker.fetch(req({ ...good, apps: ['dash'] }), mailEnv);
  delete env.__tgStatus;
  assert.equal(r.status, 200);
  assert.equal(mails.length, 1);
  assert.equal(mails[0].to, 'support@octopos.uz');
  assert.equal(mails[0].from.email, 'leads@itsbek.me');
  assert.match(mails[0].subject, /Aziz <b>, \+998901234567/);
  assert.match(mails[0].text, /Ilovalar: Dash/);
  assert.doesNotMatch(mails[0].text, /<b>Ism/);
});

test('email failure alone does not fail the lead', async () => {
  const r = await worker.fetch(req(good), { ...env, LEAD_EMAIL: { send: async () => { throw Object.assign(new Error('no'), { code: 'E_SENDER_DOMAIN_NOT_AVAILABLE' }); } } });
  assert.equal(r.status, 200);
});

test('email subject has no line breaks', () => {
  const { lead } = parseLead({ ...good, name: 'A\r\nBcc: x@y.z' });
  assert.doesNotMatch(emailFor(lead, 'leads@itsbek.me').subject, /[\r\n]/);
});

test('CORS: preflight and answers name the site; other sites get nothing', async () => {
  const pre = await worker.fetch(new Request('https://leads.itsbek.me/api/lead', {
    method: 'OPTIONS', headers: { origin: 'https://www.octopos.uz', 'access-control-request-method': 'POST' },
  }), env);
  assert.equal(pre.status, 204);
  assert.equal(pre.headers.get('access-control-allow-origin'), 'https://www.octopos.uz');
  assert.match(pre.headers.get('access-control-allow-headers'), /content-type/);

  const ok = await worker.fetch(req(good), env);
  assert.equal(ok.headers.get('access-control-allow-origin'), 'https://octopos.uz');
  const bad = await worker.fetch(req({ name: '' }), env);
  assert.equal(bad.status, 400);
  assert.equal(bad.headers.get('access-control-allow-origin'), 'https://octopos.uz');

  const evil = await worker.fetch(new Request('https://leads.itsbek.me/api/lead', { method: 'OPTIONS', headers: { origin: 'https://evil.example' } }), env);
  assert.equal(evil.status, 403);
  assert.equal(evil.headers.get('access-control-allow-origin'), null);
});
