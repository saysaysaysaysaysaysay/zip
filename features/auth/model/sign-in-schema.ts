import * as z from "zod";

export const signInSchema = z.object({
  email: z.email("Введите корректный email"),
  password: z.string().min(1, "Введите пароль"),
});

export type SignInFormValues = z.infer<typeof signInSchema>;
