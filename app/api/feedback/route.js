// Receives star rating + feedback from the service pages and emails it to the business inbox.
// Uses the Resend HTTP API via fetch (no extra dependency). Secrets stay on the server.
//
// Required env (server only): RESEND_API_KEY
// Optional env: FEEDBACK_TO_EMAIL (default sewaplusnepalofficial@gmail.com), FEEDBACK_FROM_EMAIL

const DEFAULT_TO = 'sewaplusnepalofficial@gmail.com';
const SERVICES = ['Housekeeping', 'Baby Care', 'Maternity Care', 'Elderly Care', 'Nursing Care', 'Security Guard', 'Driver Services'];
const CITIES = ['Pokhara', 'Kathmandu'];

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clean = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max) : '');

// Best-effort throttle per server instance (not a substitute for a real rate limiter).
const recent = new Map();

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (body && body.website) return Response.json({ ok: true });

  const rating = Number(body?.rating);
  const message = clean(body?.message, 2000);
  const name = clean(body?.name, 100);
  const contact = clean(body?.contact, 120);
  const service = SERVICES.includes(body?.service) ? body.service : '';
  const city = CITIES.includes(body?.city) ? body.city : '';

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return Response.json({ error: 'Please choose a star rating from 1 to 5.' }, { status: 400 });
  }
  if (message.length < 5) {
    return Response.json({ error: 'Please write a short feedback message.' }, { status: 400 });
  }

  const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  const now = Date.now();
  if (now - (recent.get(ip) || 0) < 20000) {
    return Response.json({ error: 'Please wait a moment before sending again.' }, { status: 429 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json({ error: 'Feedback email is not configured yet. Please contact us by phone.' }, { status: 503 });
  }

  const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);
  const subject = `New website feedback: ${rating}/5${service ? ` - ${service}` : ''}${city ? ` (${city})` : ''}`;
  const html = `
    <h2>New feedback from the Sewa Plus Nepal website</h2>
    <p><strong>Rating:</strong> ${stars} (${rating}/5)</p>
    <p><strong>Service:</strong> ${esc(service || 'Not specified')}${city ? ` - ${esc(city)}` : ''}</p>
    <p><strong>Name:</strong> ${esc(name || 'Not given')}</p>
    <p><strong>Phone / email:</strong> ${esc(contact || 'Not given')}</p>
    <p><strong>Feedback:</strong></p>
    <p style="white-space:pre-wrap">${esc(message)}</p>`;
  const text = `Rating: ${rating}/5\nService: ${service || 'Not specified'}${city ? ` - ${city}` : ''}\nName: ${name || 'Not given'}\nPhone / email: ${contact || 'Not given'}\n\nFeedback:\n${message}`;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.FEEDBACK_FROM_EMAIL || 'Sewa Plus Nepal Website <onboarding@resend.dev>',
        to: [process.env.FEEDBACK_TO_EMAIL || DEFAULT_TO],
        subject,
        html,
        text,
      }),
    });
    if (!res.ok) {
      return Response.json({ error: 'We could not send your feedback right now. Please try again later.' }, { status: 502 });
    }
  } catch {
    return Response.json({ error: 'We could not send your feedback right now. Please try again later.' }, { status: 502 });
  }

  recent.set(ip, now);
  return Response.json({ ok: true });
}
