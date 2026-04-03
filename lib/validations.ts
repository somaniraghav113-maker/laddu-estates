import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email address"),
    phone: z.string().optional(),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export const profileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z.string().optional(),
});

export const interestSchema = z.object({
  projectId: z.string().min(1),
  message: z.string().optional(),
});

export const projectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required"),
  description: z.string().min(1, "Description is required"),
  longDescription: z.string().optional(),
  price: z.coerce.number().min(0, "Price must be positive"),
  priceLabel: z.string().min(1, "Price label is required"),
  location: z.string().min(1, "Location is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  type: z.string().min(1, "Type is required"),
  status: z.string().min(1, "Status is required"),
  bedrooms: z.string().optional(),
  area: z.string().optional(),
  amenities: z.string().min(1, "At least one amenity is required"),
  images: z.string().min(1, "At least one image URL is required"),
  featured: z.coerce.boolean().default(false),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type InterestInput = z.infer<typeof interestSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
