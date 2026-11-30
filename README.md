# Sanjeev Chopra & Associates

Responsive Next.js renovation of https://www.advocatesanjeevchopra.com/.

## Development

Run `npm ci`, then `npm run dev`. For production use `npm run build` and `npm start`. Run `npm run typecheck` for TypeScript validation.

The dependency declarations and locked versions match `D:/Projects/DEV_ENV/soraksh-website/package.json` and its package lock at migration time: Next.js 16.3.2, React / React DOM 19.2.8, Tailwind CSS 4 and TypeScript 5. The source site's supporting dependency versions are retained as requested.

## Content preservation

`content/source/` contains the original homepage and all eight included HTML sections, downloaded on 11 October 2026. All eight practice areas, thirteen lawyers, five client identities, two offices, both telephone numbers, email, about/approach/methodology text and original disclaimer are represented in the new page. Public logos and three actual portraits are stored locally. Generic missing-photo placeholders are replaced by initials. The old footer's social icons had only `#` destinations; no real social profiles were present.

The original disclaimer wording is retained verbatim. It opens in a native modal dialog on the first visit of each browser session, requires “I Agree”, and can be reopened from the footer. Session acceptance is stored in sessionStorage.

## Enquiries

The consultation form submits to `/api/contact`, validates enquiries on the server and uses Nodemailer for SMTP delivery. GoDaddy mailbox configuration was explicitly deferred. Until SMTP is configured, the endpoint returns a useful 503 message with the firm's telephone/email; entered values stay in the form. Success is shown only after the mail transport accepts the enquiry.

To enable delivery later, copy `.env.example` to `.env.local` or add its variables in Vercel. Obtain the actual SMTP host, port, TLS mode and credentials from the mailbox account; no specific GoDaddy plan is assumed. Set `CONTACT_FROM_EMAIL` to an authorized sender. Credentials stay server-side.

Run `node --test tests/contact.test.cjs` for validation and delivery-outcome checks with mocked mail delivery. Tests send no email. The local Turbopack subprocess currently fails in this Windows environment; production validation also passes via `node node_modules/next/dist/bin/next build --webpack`.

This is a local Next.js project. No existing live website or domain has been changed.

## UI refinements

Consultation calls to action link directly to the form, including on mobile. Practice cards include brief descriptions. Actual team photos retain their colours and share a consistent 4:5 crop. Scroll reveals are progressive enhancement and honour reduced-motion preferences. The SC favicon is provided as SVG, 16/32/48-pixel ICO, and an Apple touch icon.
