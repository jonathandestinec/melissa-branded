import { z } from "zod";

/** Shared input rules, used by both the browser form and the server route. */
export const packageSlug = z.enum(["starter", "growth", "premium"]);

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  contact: z.string().trim().min(5, "Add a phone number, WhatsApp or email").max(120),
  business: z.string().trim().min(2, "What is your business called?").max(120),
  packageSlug: packageSlug,
  budget: z.coerce.number().int().min(0, "Budget can't be negative").max(100_000_000),
  message: z.string().trim().max(2000).default(""),
});

export const advisorSchema = z.object({
  budget: z.coerce.number().int().min(0).max(100_000_000),
  businessSize: z.enum(["solo", "small", "growing", "established"]),
  businessType: z.string().trim().min(2).max(80),
});

export const enquiryStatusSchema = z.enum(["new", "contacted", "won", "lost"]);
