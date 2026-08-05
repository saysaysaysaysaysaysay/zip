"use client";

import { XIcon } from "lucide-react";
import type { Ref } from "react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";

import { formatPriceInput, parsePriceInput } from "./lib";

type PriceInputProps = {
  id?: string;
  name?: string;
  value?: number | null;
  onChange?: (value: number | undefined) => void;
  onBlur?: () => void;
  placeholder?: string;
  "aria-invalid"?: boolean;
  ref?: Ref<HTMLInputElement>;
};

export function PriceInput({
  id,
  name,
  value,
  onChange,
  onBlur,
  placeholder = "0",
  "aria-invalid": ariaInvalid,
  ref,
}: PriceInputProps) {
  const hasValue = value != null;

  return (
    <InputGroup>
      <InputGroupAddon align="inline-start">
        <InputGroupText>₽</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput
        id={id}
        type="text"
        inputMode="numeric"
        placeholder={placeholder}
        autoComplete="off"
        aria-invalid={ariaInvalid}
        value={formatPriceInput(value)}
        onChange={(event) => {
          onChange?.(parsePriceInput(event.target.value));
        }}
        onBlur={onBlur}
        name={name}
        ref={ref}
      />
      {hasValue ? (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            type="button"
            size="icon-xs"
            aria-label="Очистить цену"
            onClick={() => onChange?.(undefined)}
          >
            <XIcon />
          </InputGroupButton>
        </InputGroupAddon>
      ) : null}
    </InputGroup>
  );
}
