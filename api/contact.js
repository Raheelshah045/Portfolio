const SCRIPT_URL = process.env.GOOGLE_APPS_SCRIPT_URL;
const recentRequests = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method not allowed.' });
  }
  if (!SCRIPT_URL) return res.status(503).json({ success: false, error: 'Contact service is not configured yet.' });

  const { name, email, subject, message, website, page } = req.body || {};
  if (website) return res.status(200).json({ success: true });
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim();
  const cleanSubject = String(subject || 'General Portfolio Inquiry').trim();
  const cleanMessage = String(message || '').trim();
  if (!cleanName || cleanName.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || cleanEmail.length > 254 || cleanSubject.length > 180 || cleanMessage.length < 10 || cleanMessage.length > 10000) {
    return res.status(400).json({ success: false, error: 'Please check your details. The message must be between 10 and 10,000 characters.' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const ip = String(forwarded || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const recent = (recentRequests.get(ip) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) return res.status(429).json({ success: false, error: 'Too many messages from this connection. Please try again in 15 minutes.' });
  recent.push(now);
  recentRequests.set(ip, recent);

  try {
    const upstream = await fetch(SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: cleanName, email: cleanEmail, subject: cleanSubject, message: cleanMessage, page: String(page || '').slice(0, 500), website: '' }),
      redirect: 'follow'
    });
    const result = await upstream.json();
    if (!upstream.ok || result.success !== true) return res.status(502).json({ success: false, error: 'Email delivery failed. Please try again later.' });
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Contact form upstream error:', error);
    return res.status(502).json({ success: false, error: 'Could not reach the email service. Please try again later.' });
  }
};