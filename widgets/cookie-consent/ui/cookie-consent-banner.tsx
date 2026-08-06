"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

import styles from "./cookie-consent-banner.module.scss";

const STORAGE_KEY = "zip-cookie-consent";
const STORAGE_VALUE = "accepted-v1";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      setVisible(stored !== STORAGE_VALUE);
    } catch {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, STORAGE_VALUE);
    } catch {
      // ignore quota / private mode
    }
    setVisible(false);
  };

  if (!visible) {
    return null;
  }

  return (
    <div className={styles.root} role="region" aria-label="Уведомление о cookie">
      <Alert className={styles.alert}>
        <Cookie aria-hidden />
        <AlertTitle className={styles.title}>Мы используем cookie</AlertTitle>
        <AlertDescription className={styles.description}>
          <p>
            Сайт сохраняет файлы cookie, чтобы работать стабильно, помнить вход в
            аккаунт и улучшать удобство. Продолжая пользоваться сайтом, вы
            принимаете{" "}
            <Link href="/cookies" className={styles.link}>
              Политику использования cookie
            </Link>
            .
          </p>
        </AlertDescription>
        <div className={styles.actions}>
          <Button type="button" size="sm" onClick={accept}>
            Принимаю
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            render={<Link href="/cookies" />}
          >
            Подробнее
          </Button>
        </div>
      </Alert>
    </div>
  );
}
