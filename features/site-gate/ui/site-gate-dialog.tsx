"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import styles from "./site-gate-dialog.module.scss";

export function SiteGateDialog() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setPending(true);

    try {
      const response = await fetch("/api/site-gate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, password }),
      });

      const data = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        setError(data?.error ?? "Не удалось войти");
        return;
      }

      const nextPath = searchParams.get("next") || "/";
      router.replace(nextPath.startsWith("/") ? nextPath : "/");
      router.refresh();
    } catch {
      setError("Не удалось войти");
    } finally {
      setPending(false);
    }
  };

  return (
    <Dialog open disablePointerDismissal>
      <DialogContent className={styles.content} showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Закрытый доступ</DialogTitle>
          <DialogDescription>
            Сайт временно доступен только по логину и паролю.
          </DialogDescription>
        </DialogHeader>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <Label htmlFor="site-gate-login">Логин</Label>
            <Input
              id="site-gate-login"
              name="login"
              autoComplete="username"
              value={login}
              onChange={(event) => setLogin(event.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <Label htmlFor="site-gate-password">Пароль</Label>
            <Input
              id="site-gate-password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          {error ? <p className={styles.error}>{error}</p> : null}

          <Button type="submit" disabled={pending} className={styles.submit}>
            {pending ? "Проверяем…" : "Войти"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
