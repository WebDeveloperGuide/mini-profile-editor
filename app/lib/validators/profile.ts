import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  bio: z.string().optional(),
  email: z
    .string({ required_error: "Email is required" })
    .min(1, "Email is required")
    .email("Invalid email address"),
  phone: z
    .string()
    .min(10, "Phone number must be valid")
    .max(15, "Phone number must be at most 15 digits"),
  location: z.string().optional(),
});

export type ProfileFormData = z.infer<typeof profileSchema>;
