import { z } from "zod";

export const RegisterValidationSchema = z
  .object({
    name: z
      .string({
        invalid_type_error: "Please enter a valid name",
      })
      .min(3, "Name should be at least 3 characters long"),
    email: z.string().email("Email is not valid"),
    password: z
      .string()
      .min(8, "Password should be at least 8 characters long"),
    passwordConfirm: z
      .string()
      .min(8, "Password should be at least 8 characters long"),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: "Passwords do not match",
    path: ["passwordConfirm"],
  });
