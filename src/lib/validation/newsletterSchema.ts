import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address").max(200),
  website: z.string().optional().or(z.literal("")),
  formRenderedAt: z.number(),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
