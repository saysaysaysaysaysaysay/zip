import * as z from "zod";

export const signUpSchema = z
  .object({
    name: z.string().min(1, "Введите имя"),
    email: z.email("Введите корректный email"),
    password: z
      .string()
      .min(8, "Пароль должен быть не короче 8 символов"),
    confirmPassword: z.string().min(1, "Повторите пароль"),
    acceptedPersonalData: z.boolean(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  })
  .refine((data) => data.acceptedPersonalData, {
    message: "Необходимо дать согласие на обработку персональных данных",
    path: ["acceptedPersonalData"],
  });

export type SignUpFormValues = z.infer<typeof signUpSchema>;

export function validateConfirmPassword({
  value,
  password,
}: {
  value: string;
  password: string;
}) {
  if (!value) {
    return undefined;
  }

  if (value !== password) {
    return { message: "Пароли не совпадают" };
  }

  return undefined;
}
