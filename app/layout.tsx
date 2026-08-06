import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import { headers } from "next/headers";

import "./globals.css";
import styles from "./layout.module.scss";
import { cn } from "@/lib/utils";
import { auth } from "@/lib/auth";
import { QueryProvider } from "@/shared/providers/query-provider";
import { ThemeProvider } from "@/shared/providers/theme-provider";
import { AppFooter } from "@/widgets/app-footer";
import { CookieConsentBanner } from "@/widgets/cookie-consent";
import { MobileNav } from "@/widgets/mobile-nav";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Карточки",
  description: "Страница с карточками и описаниями",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={cn(
        geistSans.variable,
        geistMono.variable,
        styles.html,
        "font-sans",
        inter.variable,
      )}
    >
      <body className={styles.body}>
        <ThemeProvider>
          <QueryProvider>
            <div className={styles.content}>{children}</div>
            <AppFooter />
            <CookieConsentBanner />
            <MobileNav
              initialLoggedIn={Boolean(session?.user)}
              initialUser={
                session?.user
                  ? {
                      name: session.user.name,
                      email: session.user.email,
                      image: session.user.image,
                    }
                  : null
              }
            />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
