import * as zod from "zod";

export const registerSchema = zod
  .object({
    username: zod
      .string()
      .nonempty("Username cannot be empty!")
      .min(6, "Username must be at least 6 characters long"),

    email: zod
      .string()
      .nonempty("Email cannot be empty!")
      .email("Email must be valid"),

    password: zod
      .string()
      .nonempty("Password cannot be empty!")
      .min(8, "Password must be at least 8 characters long")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(
        /[^A-Za-z0-9]/,
        "Password must contain at least one special character",
      ),

    repeat_password: zod.string().nonempty("Please repeat your password"),
    accepted_terms: zod.boolean(),
  })
  .refine((data) => data.password === data.repeat_password, {
    message: "Passwords do not match!",
    path: ["repeat_password"],
  })
  .refine((data) => data.accepted_terms, {
    message: "You must accept the Terms",
    path: ["accepted_terms"],
  });

export const loginSchema = zod.object({
  email: zod
    .string()
    .nonempty("Email cannot be empty!")
    .email("Email must be valid"),
  password: zod
    .string()
    .nonempty("Password cannot be empty!")
    .min(8, "Password must be at least 8 characters long")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(
      /[^A-Za-z0-9]/,
      "Password must contain at least one special character",
    ),
});
