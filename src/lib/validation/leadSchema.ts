import { z } from "zod";

export const inquiryTypes = ["Buying", "Selling", "General"] as const;
export const contactMethods = ["Phone", "Email", "Text"] as const;
export const contactTimes = ["Morning", "Afternoon", "Evening", "No Preference"] as const;

export const leadSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(120),
  email: z.string().trim().email("Enter a valid email address").max(200),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[0-9+().\-\s]*$/, "Enter a valid phone number")
    .optional()
    .or(z.literal("")),
  inquiryType: z.enum(inquiryTypes),
  preferredContactMethod: z.enum(contactMethods),
  preferredContactTime: z.enum(contactTimes).optional(),
  propertyLocation: z.string().trim().max(200).optional().or(z.literal("")),
  budgetRange: z.string().trim().max(100).optional().or(z.literal("")),
  propertySlug: z.string().trim().max(200).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(4000),
  consent: z.literal(true, {
    error: "You must acknowledge the privacy notice to submit this form",
  }),
  website: z.string().optional().or(z.literal("")),
  formRenderedAt: z.number(),
});

export type LeadInput = z.infer<typeof leadSchema>;

export interface FieldErrors {
  [key: string]: string;
}

export function formatZodErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] ? String(issue.path[0]) : "form";
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}
