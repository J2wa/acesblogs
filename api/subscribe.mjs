const recipient = process.env.DISPATCH_RECIPIENT_EMAIL?.trim() || 'press@acesintelligence.xyz';

function errorResponse(error, status) {
  return Response.json({ error }, { status });
}

export async function POST(request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') {
    return errorResponse('Please subscribe directly from news.acesintelligence.xyz.', 403);
  }
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return errorResponse('Invalid content type.', 415);
  }

  let body;
  try {
    const raw = await request.text();
    if (raw.length > 4096) return errorResponse('Request too large.', 413);
    body = JSON.parse(raw);
  } catch {
    return errorResponse('Invalid JSON payload.', 400);
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return errorResponse('Invalid request.', 400);
  }
  if (body.website) {
    return errorResponse('Invalid submission.', 400);
  }

  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const track = typeof body.track === 'string' ? body.track.trim().slice(0, 80) : 'All Dispatches';

  if (!/^[^\s<>@,;:]+@[^\s<>@,;:]+\.[^\s<>@,;:]+$/.test(email) || email.length > 254) {
    return errorResponse('Please provide a valid email address.', 400);
  }

  const apiKey = process.env.RESEND_API_KEY || process.env.connect_RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL
    || (process.env.RESEND_EMAIL_DOMAIN ? `news@${process.env.RESEND_EMAIL_DOMAIN}` : '')
    || (process.env.connect_RESEND_EMAIL_DOMAIN ? `news@${process.env.connect_RESEND_EMAIL_DOMAIN}` : '');

  if (!apiKey || !fromEmail) {
    return errorResponse('Newsletter delivery is not yet configured on this deployment.', 503);
  }

  const idempotencyKey = request.headers.get('idempotency-key') || undefined;
  const headers = {
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json'
  };
  if (idempotencyKey) headers['Idempotency-Key'] = idempotencyKey;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      from: `ACES News <${fromEmail}>`,
      to: [recipient],
      reply_to: email,
      subject: `[ACES Dispatch] New subscriber: ${email} (${track})`,
      text: `New ACES Dispatch subscriber\n\nEmail: ${email}\nTrack: ${track}\nSource: https://news.acesintelligence.xyz\nTimestamp: ${new Date().toISOString()}\n`
    })
  });

  if (!res.ok) {
    return errorResponse('Could not register subscription at this time.', 502);
  }

  return Response.json({ ok: true, email, track }, { status: 200 });
}
