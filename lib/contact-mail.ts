import nodemailer from 'nodemailer';
import type { ContactEnquiry } from './contact';

export function mailIsConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.CONTACT_FROM_EMAIL);
}

export async function deliverEnquiry(data: ContactEnquiry) {
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    requireTLS: !secure,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  const sent = await transporter.sendMail({
    from: { name: 'Sanjeev Chopra & Associates', address: process.env.CONTACT_FROM_EMAIL! },
    to: process.env.CONTACT_TO_EMAIL || 'info@advocatesanjeevchopra.com',
    replyTo: data.email,
    subject: `Website consultation request: ${data.practice}`,
    text: [
      'Consultation request — Sanjeev Chopra & Associates', '',
      `Name: ${data.name}`, `Phone: ${data.phone}`, `Email: ${data.email}`,
      `Practice area: ${data.practice}`, '', 'Case description:', data.description,
    ].join('\n'),
  });
  if (!sent.accepted?.length) throw new Error('No recipient accepted');
}
