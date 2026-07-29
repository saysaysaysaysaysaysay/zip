"use client";

import { useForm } from "@tanstack/react-form";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { FieldErrorSlot, formFieldStyles } from "@/shared/ui/form-field";

import {
  signUpSchema,
  validateConfirmPassword,
} from "../../model/sign-up-schema";

type SignUpFormProps = {
  onSuccess: () => void;
  onSwitchToSignIn: () => void;
};

export function SignUpForm({ onSuccess, onSwitchToSignIn }: SignUpFormProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validators: {
      onSubmit: signUpSchema,
    },
    onSubmit: async ({ value }) => {
      setSubmitError(null);

      const { error: signUpError } = await authClient.signUp.email({
        name: value.name,
        email: value.email,
        password: value.password,
      });

      if (signUpError) {
        setSubmitError(signUpError.message ?? "Не удалось зарегистрироваться");
        return;
      }

      onSuccess();
    },
  });

  return (
    <form
      id="sign-up-form"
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
          name="name"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Имя</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  aria-invalid={isInvalid}
                  placeholder="Иван"
                  autoComplete="name"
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
          name="email"
          validators={{
            onBlur: signUpSchema.shape.email,
            onChange: signUpSchema.shape.email,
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
                  autoComplete="email"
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
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Пароль</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="password"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  aria-invalid={isInvalid}
                  placeholder="Минимум 8 символов"
                  autoComplete="new-password"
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
          name="confirmPassword"
          validators={{
            onChange: ({ value, fieldApi }) =>
              validateConfirmPassword({
                value,
                password: fieldApi.form.getFieldValue("password"),
              }),
            onChangeListenTo: ["password"],
          }}
          children={(field) => {
            const isInvalid =
              field.state.meta.errors.length > 0 &&
              (field.state.meta.isDirty || field.state.meta.isTouched);

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Повторите пароль</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="password"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  aria-invalid={isInvalid}
                  placeholder="Повторите пароль"
                  autoComplete="new-password"
                />
                <FieldErrorSlot
                  isInvalid={isInvalid}
                  errors={field.state.meta.errors}
                />
              </Field>
            );
          }}
        />
      </FieldGroup>

      {submitError ? (
        <p className={formFieldStyles.formError}>{submitError}</p>
      ) : null}

      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <Button
            type="submit"
            disabled={isSubmitting}
            className={formFieldStyles.submit}
          >
            {isSubmitting ? "Создаём..." : "Создать аккаунт"}
          </Button>
        )}
      </form.Subscribe>

      <p className={formFieldStyles.footer}>
        Уже есть аккаунт?{" "}
        <button
          type="button"
          onClick={onSwitchToSignIn}
          className={formFieldStyles.link}
        >
          Войти
        </button>
      </p>
    </form>
  );
}
