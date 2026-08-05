import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";

import "./globals.css";
import styles from "./layout.module.scss";
import { cn } from "@/lib/utils";
import { QueryProvider } from "@/shared/providers/query-provider";
import { ThemeProvider } from "@/shared/providers/theme-provider";
import { AppFooter } from "@/widgets/app-footer";


const inter = Inter({subsets:['latin'],variable:'--font-sans'});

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={cn(geistSans.variable, geistMono.variable, styles.html, "font-sans", inter.variable)}
    >
      <body className={styles.body}>
        <ThemeProvider>
          <QueryProvider>
            <div className={styles.content}>{children}</div>
            <AppFooter />
          </QueryProvider>
        </ThemeProvider>
      </body>

    </html>
  );
}
