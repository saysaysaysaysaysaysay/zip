"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

import { SignInForm } from "../sign-in-form/sign-in-form";
import { SignUpForm } from "../sign-up-form/sign-up-form";
import styles from "./auth-dialog.module.scss";

type AuthMode = "sign-in" | "sign-up";

type AuthDialogProps = {
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function AuthDialog({
  trigger,
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
}: AuthDialogProps) {
  const router = useRouter();
  const [internalOpen, setInternalOpen] = useState(false);
  const [mode, setMode] = useState<AuthMode>("sign-in");

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;

  const handleOpenChange = (nextOpen: boolean) => {
    if (isControlled) {
      controlledOnOpenChange?.(nextOpen);
    } else {
      setInternalOpen(nextOpen);
    }

    if (!nextOpen) {
      setMode("sign-in");
    }
  };

  const handleSuccess = () => {
    handleOpenChange(false);
    router.refresh();
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {trigger ? (
        <DialogTrigger render={trigger as React.ReactElement} />
      ) : !isControlled ? (
        <DialogTrigger render={<Button variant="outline" />}>
          Войти / Регистрация
        </DialogTrigger>
      ) : null}
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {mode === "sign-in" ? "Вход" : "Регистрация"}
          </DialogTitle>
          <DialogDescription>
            {mode === "sign-in"
              ? "Введите email и пароль, чтобы войти в аккаунт."
              : "Создайте аккаунт, чтобы сохранять карточки."}
          </DialogDescription>
        </DialogHeader>

        <div className={styles.content}>
          {mode === "sign-in" ? (
            <SignInForm
              onSuccess={handleSuccess}
              onSwitchToSignUp={() => setMode("sign-up")}
            />
          ) : (
            <SignUpForm
              onSuccess={handleSuccess}
              onSwitchToSignIn={() => setMode("sign-in")}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
