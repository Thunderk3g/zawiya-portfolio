import { z } from "zod";

/**
 * Schemas shared between the contact form (Server Action) and any future
 * client-side validation. Keep the rules in lockstep with the form fields.
 */
export const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Enter a valid email address"),
  subject: z.string().trim().min(1, "Subject is required").max(160),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
  // Honeypot — must remain empty.
  website: z.string().max(0).optional().default(""),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
