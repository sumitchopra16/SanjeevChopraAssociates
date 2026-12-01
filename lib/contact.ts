import { z } from 'zod';

export const practiceNames = ['General enquiry', 'Banking & Finance', 'Intellectual Property', 'Real Estate', 'Education', 'Aviation', 'Media', 'Insurance', 'Corporate & Commercial'] as const;
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(100),
  phone: z.string().trim().max(30).regex(/^[+\d\s().-]{7,30}$/, 'Please enter a valid phone number.').refine(value => value.replace(/\D/g, '').length >= 7, 'Please enter a valid phone number.'),
  email: z.string().trim().email('Please enter a valid email address.').max(254),
  practice: z.enum(practiceNames),
  description: z.string().trim().min(10, 'Please describe your matter in at least 10 characters.').max(5000, 'Please keep your description under 5,000 characters.'),
  contact_reference: z.string().trim().max(200).optional(),
});
export type ContactEnquiry = z.infer<typeof contactSchema>;
