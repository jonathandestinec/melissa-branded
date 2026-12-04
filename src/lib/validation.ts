import { z } from "zod";

/** Shared input rules, used by both the browser form and the server route. */
export const packageSlug = z.enum(["starter", "growth", "premium"]);

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  contact: z.string().trim().min(5, "Add a phone number, WhatsApp or email").max(120),
  business: z.string().trim().max(120).default(""),
  packageSlug: packageSlug,
  budget: z.coerce.number().int().min(0, "Budget can't be negative").max(100_000_000),
  message: z.string().trim().max(2000).default(""),
  readiness: z.enum(["ready", "needs_advice", "enquiry"], {
    error: "Choose the option that fits you best",
  }),
});

export const advisorSchema = z.object({
  messages: z
    .array(
      z.object({
        from: z.enum(["user", "bot"]),
        text: z.string().trim().min(1).max(600),
      }),
    )
    .min(1)
    .max(40),
});

export const enquiryStatusSchema = z.enum(["new", "contacted", "won", "lost"]);
