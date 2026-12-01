import { contactSchema } from '../../../lib/contact';
import { deliverEnquiry, mailIsConfigured } from '../../../lib/contact-mail';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ message: 'Please submit your enquiry from this website.' }, { status: 403 });
  }
  if (Number(request.headers.get('content-length') || 0) > 16000) {
    return Response.json({ message: 'Please shorten your enquiry.' }, { status: 413 });
  }
  let payload: unknown;
  try {
    const body = await request.text();
    if (body.length > 16000) return Response.json({ message: 'Please shorten your enquiry.' }, { status: 413 });
    payload = JSON.parse(body);
  } catch {
    return Response.json({ message: 'We could not read your enquiry. Please try again.' }, { status: 400 });
  }
  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return Response.json({ message: parsed.error.issues[0].message }, { status: 400 });
  }
  if (parsed.data.contact_reference) {
    return Response.json({ message: 'We could not process this enquiry. Please refresh the page and try again.' }, { status: 400 });
  }
  if (!mailIsConfigured()) {
    return Response.json({ message: 'Online enquiries are temporarily unavailable. Please call +91 9711142200 or email info@advocatesanjeevchopra.com.' }, { status: 503 });
  }
  try {
    await deliverEnquiry(parsed.data);
    return Response.json({ message: 'Thank you. Your enquiry has been sent to our team.' });
  } catch {
    return Response.json({ message: 'Your enquiry could not be sent. Please try again, or call +91 9711142200.' }, { status: 502 });
  }
}
