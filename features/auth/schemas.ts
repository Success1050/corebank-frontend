import { z } from "zod";

export const accountTypes = ["agent", "staff", "customer"] as const;

export const loginSchema = z.object({
  institutionCode: z.string().trim().min(1, "Institution code is required"),
  username: z.string().trim().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
  accountType: z.enum(accountTypes).default("agent"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const otpSchema = z.object({
  otp: z.string().regex(/^\d{6}$/, "Enter the 6-digit code"),
});

export type AuthFormState = {
  status: "idle" | "error" | "requires2FA";
  message?: string;
  fieldErrors?: Partial<Record<"institutionCode" | "username" | "password" | "otp", string[]>>;
};

export const initialAuthState: AuthFormState = { status: "idle" };
