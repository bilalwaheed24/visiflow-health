import { z } from "zod";

// US phone: exactly 10 digits once formatting characters are stripped.
const usPhoneRegex = /^\+?1?[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "Name is too long."),
  phone: z
    .string()
    .trim()
    .regex(usPhoneRegex, "Please enter a valid 10-digit US phone number."),
  email: z.string().trim().email("Please enter a valid email address."),
  organization: z.string().trim().max(120).optional().or(z.literal("")),
  specialty: z.string().trim().max(60).optional().or(z.literal("")),
  claimVolume: z.string().trim().max(20).optional().or(z.literal("")),
  subject: z.string().trim().max(150).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please provide a bit more detail (at least 10 characters).")
    .max(1500, "Message is too long (1,500 character limit)."),
  smsConsent: z.boolean().optional(),
  privacyConsent: z
    .boolean()
    .refine((value) => value === true, {
      message: "You must agree to the Privacy Policy to submit this form.",
    }),
  // Honeypot: real users never fill this in; bots often do.
  company: z.string().max(0, "Spam detected.").optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const claimVolumeOptions = [
  { value: "<500", label: "Under 500 / month" },
  { value: "500-2000", label: "500 – 2,000 / month" },
  { value: "2000-5000", label: "2,000 – 5,000 / month" },
  { value: "5000+", label: "5,000+ / month" },
] as const;
