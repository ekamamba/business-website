import { z } from "zod";
import { prisma } from "@/lib/prisma";

export const loginSchema = z.object({
  email: z.email("Please enter a valid email address."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long."),
});

export type LoginInput = z.infer<typeof loginSchema>;