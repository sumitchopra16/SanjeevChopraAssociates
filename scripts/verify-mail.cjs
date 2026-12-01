const fs = require('node:fs');
const nodemailer = require('nodemailer');

async function main() {
  for (const file of ['.env.local', '.env']) {
    if (fs.existsSync(file)) process.loadEnvFile(file);
  }
  const required = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'CONTACT_FROM_EMAIL'];
  const missing = required.filter(name => !process.env[name]?.trim());
  if (missing.length) {
    console.error(`Email setup incomplete. Set these server-side variables: ${missing.join(', ')}`);
    process.exitCode = 1;
    return;
  }
  const port = Number(process.env.SMTP_PORT || 587);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error('SMTP_PORT must be a valid port number.');
    process.exitCode = 1;
    return;
  }
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    requireTLS: !secure,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
    logger: false,
    debug: false,
  });
  try {
    await transport.verify();
    console.log('SMTP connection and authentication verified. No email was sent. Inbox delivery still needs an end-to-end test.');
  } catch (error) {
    const reasons = {
      EAUTH: 'The mailbox rejected authentication. Check the account authentication settings and credentials.',
      EDNS: 'The SMTP host could not be resolved. Check the provider settings.',
      ETIMEDOUT: 'The SMTP connection timed out. Check the host, port and network access.',
      ESOCKET: 'The SMTP connection could not be established. Check the port and TLS settings.',
      ECONNECTION: 'The SMTP server could not be reached. Check the provider settings.',
    };
    console.error(reasons[error.code] || 'SMTP verification failed. Check your provider settings and authentication method.');
    process.exitCode = 1;
  } finally {
    transport.close();
  }
}
main().catch(() => { console.error('Could not complete email verification.'); process.exitCode = 1; });
