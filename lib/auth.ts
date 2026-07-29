import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";

import { prisma } from "@/lib/prisma";
import { i18n } from "@better-auth/i18n";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  plugins: [i18n({
    defaultLocale: "ru",
    detection: ["callback"],
    getLocale: () => "ru",
    translations: {
      ru: {
        INVALID_EMAIL_OR_PASSWORD: "Неверный email или пароль",
        USER_ALREADY_EXISTS: "Пользователь уже существует",
      },
    },
  }), nextCookies()],
});
