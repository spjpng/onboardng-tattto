import { z } from "zod";
import { bookPage } from "@/content/site";

export const sizeOptions = bookPage.form.fields.size.options as [string, ...string[]];

// Shared by the fallback BookingForm and the /api/book route.
export const bookingSchema = z.object({
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(7).max(40),
  placement: z.string().trim().max(200).optional().default(""),
  size: z.string().trim().max(60).optional().default(""),
  style: z.string().trim().max(200).optional().default(""),
  description: z.string().trim().max(5000).optional().default(""),
  artist: z.string().trim().max(100).optional().default(""),
  days: z.string().trim().max(200).optional().default(""),
});

export type BookingInput = z.infer<typeof bookingSchema>;
