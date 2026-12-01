// Only send fields owned by this form, excluding browser/extension autofill additions.
export function buildContactPayload(data: FormData) {
  const value = (name: string) => String(data.get(name) ?? '').trim();
  return {
    name: value('name'),
    phone: value('phone'),
    email: value('email'),
    practice: value('practice'),
    description: value('description'),
    contact_reference: value('contact_reference'),
  };
}
