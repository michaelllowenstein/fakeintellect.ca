import nodemailer from 'nodemailer';
export async function sendNewsletterMail(to: string, subject: string, text: string) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM } = process.env;
  if (!SMTP_HOST || !MAIL_FROM) throw new Error('Newsletter mail is not configured');
  const port = Number(SMTP_PORT || 587);
  const transport = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465,
    requireTLS: process.env.NEWSLETTER_LOCAL_MAIL !== '1' && port !== 465,
    auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000 });
  await transport.sendMail({ from: MAIL_FROM, to, subject, text });
}
