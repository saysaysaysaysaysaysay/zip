"use client";

import { FieldError } from "@/components/ui/field";

import styles from "./form-field.module.scss";

type FieldErrorSlotProps = {
  message?: string;
  isInvalid?: boolean;
  errors?: Array<{ message?: string } | undefined>;
};

export function FieldErrorSlot({
  message,
  isInvalid,
  errors,
}: FieldErrorSlotProps) {
  const showFieldError = isInvalid && errors && errors.length > 0;

  return (
    <div className={styles.errorSlot} aria-live="polite">
      {showFieldError ? (
        <FieldError errors={errors} className={styles.fieldError} />
      ) : message ? (
        <p className={styles.fieldError}>{message}</p>
      ) : null}
    </div>
  );
}
