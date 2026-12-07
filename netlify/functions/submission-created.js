// Runs automatically after every Netlify Forms submission (event name: submission-created).
// For the "join" form it sends the VTW welcome email via Resend. Needs RESEND_API_KEY set in Netlify.
const { subject, html, text } = require('./welcome-email');

exports.handler = async (event) => {
  let payload;
  try { payload = JSON.parse(event.body).payload; } catch (e) { return { statusCode: 400, body: 'bad payload' }; }
  if (!payload || payload.form_name !== 'join') return { statusCode: 200, body: 'not the join form' };

  const data = payload.data || {};
  const to = String(data.email || '').trim();
  if (data['bot-field'] || !/^\S+@\S+\.\S+$/.test(to) || to.length > 254) return { statusCode: 200, body: 'skipped' };

  const key = String(process.env.RESEND_API_KEY || '').replace(/\s+/g, '');
  if (!key) { console.log('RESEND_API_KEY is not set; welcome email not sent'); return { statusCode: 200, body: 'no key' }; }

  let res;
  try {
    res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'VTW Productions <info@vtw-productions.com>',
      to: [to],
      reply_to: 'info@vtw-productions.com',
      subject, html, text,
      headers: { 'List-Unsubscribe': '<mailto:info@vtw-productions.com?subject=Unsubscribe>' }
    })
    });
  } catch (err) {
    console.error('welcome email fetch failed:', err && err.message, err && err.cause && (err.cause.code || err.cause.message));
    return { statusCode: 502, body: 'fetch failed: ' + (err && err.message) };
  }
  const out = await res.text();
  console.log('welcome email', res.status, out);
  return { statusCode: res.ok ? 200 : 502, body: out };
};
