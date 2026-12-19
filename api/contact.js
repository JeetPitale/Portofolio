import nodemailer from 'nodemailer';

const DEFAULT_RECIPIENT = 'jeetdipakpitale1107@gmail.com';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const escHtml = (s) =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const name = String(payload?.name ?? '').trim();
  const email = String(payload?.email ?? '').trim();
  const subject = String(payload?.subject ?? '').trim();
  const message = String(payload?.message ?? '').trim();
  const honeypot = String(payload?.website ?? '').trim();

  // Quietly ignore bot submissions that fill the hidden field
  if (honeypot) {
    return Response.json({ ok: true, message: 'Message received.' }, { status: 200 });
  }

  if (!name || name.length > 120) {
    return Response.json({ ok: false, error: 'Please enter a valid name (1–120 characters).' }, { status: 400 });
  }
  if (!EMAIL_RE.test(email) || email.length > 180) {
    return Response.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 });
  }
  if (!message || message.length > 4000) {
    return Response.json({ ok: false, error: 'Please enter a message (1–4000 characters).' }, { status: 400 });
  }

  const smtpUser = (process.env.SMTP_USER || DEFAULT_RECIPIENT).trim();
  const smtpPass = (process.env.SMTP_PASS || '').trim();
  const smtpHost = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpSecure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : smtpPort === 465;
  const recipient = (process.env.CONTACT_TO || DEFAULT_RECIPIENT).trim();

  if (!smtpPass) {
    console.error('SMTP contact aborted: SMTP_PASS environment variable is missing.');
    return Response.json(
      {
        ok: false,
        code: 'SMTP_NOT_CONFIGURED',
        error: 'SMTP server password (SMTP_PASS) is not configured yet in Vercel.',
      },
      { status: 503 },
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const mailSubject = subject
      ? `[Portfolio] ${subject.slice(0, 120)}`
      : `[Portfolio] Message from ${name}`;

    const textBody = [
      `New message from your JeetOS Portfolio (${name})`,
      `From: ${name} <${email}>`,
      subject ? `Subject: ${subject}` : null,
      '',
      message,
    ]
      .filter(Boolean)
      .join('\n');

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #EEEFE9; color: #111111; border: 1.5px solid #BFC1B7; border-radius: 8px;">
        <div style="display:inline-block; background:#F54E00; color:#FFFFFF; font-weight:700; font-size:12px; padding:4px 10px; border-radius:4px; margin-bottom:12px;">
          JeetOS Portfolio · New Contact Message
        </div>
        <h2 style="margin:0 0 12px; font-size:18px;">From ${escHtml(name)}</h2>
        <p style="margin:0 0 6px; font-size:14px;"><strong>Sender Email:</strong> <a href="mailto:${escHtml(email)}">${escHtml(email)}</a></p>
        ${subject ? `<p style="margin:0 0 14px; font-size:14px;"><strong>Subject:</strong> ${escHtml(subject)}</p>` : ''}
        <div style="background:#FDFDF8; border:1px solid #BFC1B7; border-radius:6px; padding:14px; font-size:14px; line-height:1.6; white-space:pre-wrap;">${escHtml(message)}</div>
        <p style="margin:14px 0 0; font-size:12px; color:#65675E;">Hit Reply to respond directly to ${escHtml(name)} (${escHtml(email)}).</p>
      </div>
    `;

    await transporter.sendMail({
      from: `"JeetOS Portfolio" <${smtpUser}>`,
      to: recipient,
      replyTo: `"${name.replace(/["\r\n]/g, '')}" <${email}>`,
      subject: mailSubject,
      text: textBody,
      html: htmlBody,
    });

    return Response.json({ ok: true, message: `Email delivered to ${recipient}` }, { status: 200 });
  } catch (err) {
    console.error('SMTP contact delivery failed:', err);
    return Response.json(
      { ok: false, error: 'Failed to send email via SMTP. Check SMTP credentials and logs.' },
      { status: 500 },
    );
  }
}
