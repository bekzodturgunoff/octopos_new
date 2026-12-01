// POST /api/lead — the landing page demo form → the Octopos Telegram group
// (via @octopos_bug_report_bot, "🙋 Olaman" button) and a copy by email to
// support@octopos.uz (Cloudflare Email Service binding LEAD_EMAIL). Served at
// https://leads.itsbek.me/api/lead (cross-origin from the site, hence CORS). The lead
// counts as delivered when either channel accepts it.
// Body shape: see src/components/LeadForm.astro in landingpage_v2.

const TYPES = {
  restaurant: '🍽 Restoran',
  cafe: '☕ Kafe',
  market: '🛒 Market / do\'kon',
  other: 'Boshqa',
};
const LANGS = ['uz', 'en', 'ru', 'ko', 'tr'];
// Apps the visitor ticked in the homepage picker (BusinessPicker.astro).
const APPS = {
  guest: 'Order (QR menyu)',
  'pos-restaurant': 'RestaurantPOS',
  kitchen: 'Kitchen',
  ods: 'Display',
  dash: 'Dash',
  'pos-market': 'MarketPOS',
  website: 'Store (veb-do\'kon)',
  dispatch: 'Dispatch',
};
const MIN_MS = 2500;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const str = (v, max) => {
  if (typeof v !== 'string') return null;
  const s = v.trim().slice(0, max);
  return s || null;
};

export function parseLead(b) {
  if (!b || typeof b !== 'object') return { error: 'body' };
  const name = str(b.name, 80);
  const phone = typeof b.phone === 'string' && /^\+998\d{9}$/.test(b.phone) ? b.phone : null;
  if (!name) return { error: 'name' };
  if (!phone) return { error: 'phone' };

  const utm = b.utm && typeof b.utm === 'object'
    ? { source: str(b.utm.source, 100), medium: str(b.utm.medium, 100), campaign: str(b.utm.campaign, 100) }
    : null;

  return {
    lead: {
      name,
      phone,
      businessType: Object.hasOwn(TYPES, b.businessType) ? b.businessType : null,
      city: str(b.city, 60),
      apps: Array.isArray(b.apps) ? [...new Set(b.apps.filter((a) => Object.hasOwn(APPS, a)))] : [],
      lang: LANGS.includes(b.lang) ? b.lang : 'uz',
      page: str(b.page, 200) ?? '/',
      utm: utm && (utm.source || utm.medium || utm.campaign) ? utm : null,
    },
    spam: (typeof b.website === 'string' && b.website !== '') ||
      !(Number.isFinite(b.elapsedMs) && b.elapsedMs >= MIN_MS),
  };
}

export function formatLead(l) {
  const lines = [
    '<b>📞 Qayta qo\'ng\'iroq so\'rovi — octopos.uz</b>',
    '',
    `<b>Ism:</b> ${esc(l.name)}`,
    `<b>Telefon:</b> ${l.phone}`,
  ];
  if (l.businessType) lines.push(`<b>Biznes:</b> ${TYPES[l.businessType]}`);
  if (l.city) lines.push(`<b>Shahar:</b> ${esc(l.city)}`);
  if (l.apps?.length) lines.push(`<b>Ilovalar:</b> ${l.apps.map((a) => APPS[a]).join(', ')}`);
  lines.push(`<b>Til:</b> ${l.lang} · <b>Sahifa:</b> ${esc(l.page)}`);
  if (l.utm) {
    lines.push(`<b>UTM:</b> ${[l.utm.source, l.utm.medium, l.utm.campaign].map((x) => esc(x ?? '–')).join(' / ')}`);
  }
  return lines.join('\n');
}

// The site (octopos.uz) and this Worker (leads.itsbek.me) are different origins, so the
// browser asks first (OPTIONS) and only reads answers that name the site's origin.
function withCors(res, origin) {
  const h = new Headers(res.headers);
  h.set('access-control-allow-origin', origin);
  h.set('vary', 'origin');
  return new Response(res.body, { status: res.status, headers: h });
}

export default {
  async fetch(request, env) {
    const allowed = (env.ALLOWED_ORIGINS ?? '').split(',').map((s) => s.trim()).filter(Boolean);
    const origin = request.headers.get('origin');
    if (!origin || !allowed.includes(origin)) return json({ ok: false, code: 'ORIGIN' }, 403);
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'access-control-allow-origin': origin,
          'access-control-allow-methods': 'POST',
          'access-control-allow-headers': 'content-type',
          'access-control-max-age': '86400',
          vary: 'origin',
        },
      });
    }
    return withCors(await handle(request, env), origin);
  },
};

async function handle(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/lead') return json({ ok: false }, 404);
    if (request.method !== 'POST') return json({ ok: false }, 405);

    if (env.LEAD_LIMITER) {
      const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
      const { success } = await env.LEAD_LIMITER.limit({ key: ip });
      if (!success) return json({ ok: false, code: 'RATE_LIMITED' }, 429);
    }

    const raw = await request.text();
    if (raw.length > 4096) return json({ ok: false, code: 'VALIDATION' }, 400);
    let body;
    try { body = JSON.parse(raw); } catch { return json({ ok: false, code: 'VALIDATION' }, 400); }

    const { lead, spam, error } = parseLead(body);
    if (error) return json({ ok: false, code: 'VALIDATION', field: error }, 400);
    // Bots: answer like a success so they don't learn the rule; send nothing.
    if (spam) return json({ ok: true });

    const [tg, mail] = await Promise.allSettled([sendTelegram(lead, env), sendEmail(lead, env)]);
    for (const [ch, r] of [['telegram', tg], ['email', mail]]) {
      if (r.status === 'rejected') console.error(`${ch} delivery failed`, r.reason?.code ?? '', r.reason?.message ?? r.reason);
    }
    // Both failed: non-2xx makes the site show its "call us" fallback, so the lead isn't lost silently.
    if (tg.status === 'rejected' && mail.status === 'rejected') return json({ ok: false, code: 'DELIVERY' }, 502);
    return json({ ok: true });
}

async function sendTelegram(lead, env) {
  if (!env.BOT_TOKEN) throw new Error('BOT_TOKEN not set');
  const topic = Number(env.LEAD_TOPIC_ID);
  const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      chat_id: env.LEAD_CHAT_ID,
      ...(topic ? { message_thread_id: topic } : {}),
      text: formatLead(lead),
      parse_mode: 'HTML',
      reply_markup: { inline_keyboard: [[{ text: '🙋 Olaman', callback_data: 'lead:take' }]] },
    }),
  });
  if (!res.ok) throw new Error(`telegram ${res.status}: ${await res.text()}`);
}

export function emailFor(lead, from) {
  const html = formatLead(lead).split('\n').join('<br>');
  const text = html.replace(/<br>/g, '\n').replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  return {
    to: 'support@octopos.uz',
    from: { email: from, name: 'octopos.uz' },
    subject: `Yangi so'rov: ${lead.name.replace(/\s+/g, ' ')}, ${lead.phone}`,
    text,
    html: `<div style="font-family:sans-serif;font-size:15px;line-height:1.5">${html}</div>`,
  };
}

async function sendEmail(lead, env) {
  if (!env.LEAD_EMAIL) throw new Error('LEAD_EMAIL binding not set');
  await env.LEAD_EMAIL.send(emailFor(lead, env.LEAD_EMAIL_FROM ?? 'leads@itsbek.me'));
}
