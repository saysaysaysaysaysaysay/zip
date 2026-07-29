"use client";

import { useForm } from "@tanstack/react-form";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { authClient } from "@/lib/auth-client";
import { FieldErrorSlot, formFieldStyles } from "@/shared/ui/form-field";

import { signInSchema } from "../../model/sign-in-schema";

type SignInFormProps = {
  onSuccess: () => void;
  onSwitchToSignUp: () => void;
};

export function SignInForm({ onSuccess, onSwitchToSignUp }: SignInFormProps) {
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    validators: {
      onSubmit: signInSchema,
    },
    onSubmit: async ({ value }) => {
      setPasswordError(null);

      const { error: signInError } = await authClient.signIn.email({
        email: value.email,
        password: value.password,
      });

      if (signInError) {
        setPasswordError(signInError.message ?? "Неверный пароль");
        return;
      }

      onSuccess();
    },
  });

  return (
    <form
      id="sign-in-form"
      noValidate
      className={formFieldStyles.form}
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        form.handleSubmit();
      }}
    >
      <FieldGroup className={formFieldStyles.fields}>
        <form.Field
          name="email"
          validators={{
            onBlur: signInSchema.shape.email,
            onChange: signInSchema.shape.email,
          }}
          children={(field) => {
            const isInvalid =
              field.state.meta.errors.length > 0 &&
              (field.state.meta.isDirty || field.state.meta.isTouched);

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="text"
                  inputMode="email"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  aria-invalid={isInvalid}
                  placeholder="you@example.com"
                  autoComplete="username"
                />
                <FieldErrorSlot
                  isInvalid={isInvalid}
                  errors={field.state.meta.errors}
                />
              </Field>
            );
          }}
        />

        <form.Field
          name="password"
          children={(field) => {
            const errors = passwordError
              ? [...field.state.meta.errors, { message: passwordError }]
              : field.state.meta.errors;

            const isInvalid =
              (field.state.meta.isTouched && !field.state.meta.isValid) ||
              !!passwordError;

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Пароль</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="password"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => {
                    setPasswordError(null);
                    field.handleChange(event.target.value);
                  }}
                  aria-invalid={isInvalid}
                  placeholder="Пароль"
                  autoComplete="current-password"
                />
                <FieldErrorSlot isInvalid={isInvalid} errors={errors} />
              </Field>
            );
          }}
        />
      </FieldGroup>

      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <Button
            type="submit"
            disabled={isSubmitting}
            className={formFieldStyles.submit}
          >
            {isSubmitting ? <Spinner /> : "Войти"}
          </Button>
        )}
      </form.Subscribe>

      <p className={formFieldStyles.footer}>
        Нет аккаунта?{" "}
        <button
          type="button"
          onClick={onSwitchToSignUp}
          className={formFieldStyles.link}
        >
          Зарегистрироваться
        </button>
      </p>
    </form>
  );
}
