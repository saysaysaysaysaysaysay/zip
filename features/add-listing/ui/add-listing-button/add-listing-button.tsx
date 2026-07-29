"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { useCreateListing } from "@/entities/listing";
import { AuthDialog } from "@/features/auth";
import { authClient } from "@/lib/auth-client";

import type { AddListingValues } from "../../model/add-listing-schema";
import { AddListingDialog } from "../add-listing-dialog/add-listing-dialog";

type AddListingButtonProps = {
  onSubmit?: (values: AddListingValues) => void;
};

function getSubmitErrorMessage(error: unknown) {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error &&
    typeof error.response === "object" &&
    error.response !== null &&
    "data" in error.response &&
    typeof error.response.data === "object" &&
    error.response.data !== null
  ) {
    const data = error.response.data as { error?: string; message?: string };

    return data.error ?? data.message ?? "Не удалось добавить объявление";
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Не удалось добавить объявление";
}

export function AddListingButton({ onSubmit }: AddListingButtonProps) {
  const { data: session, isPending } = authClient.useSession();
  const createListing = useCreateListing();
  const [authOpen, setAuthOpen] = useState(false);
  const [listingOpen, setListingOpen] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleClick = () => {
    if (session?.user) {
      setSubmitError(null);
      setListingOpen(true);
      return;
    }

    setAuthOpen(true);
  };

  const handleListingOpenChange = (open: boolean) => {
    setListingOpen(open);

    if (!open) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (values: AddListingValues) => {
    if (!session?.user?.name) {
      setSubmitError("Не удалось определить имя автора");
      return;
    }

    setSubmitError(null);

    try {
      await createListing.mutateAsync({
        title: values.title,
        description: values.description,
        authorName: session.user.name,
        photos: values.photos,
      });

      onSubmit?.(values);
      setListingOpen(false);
    } catch (error) {
      setSubmitError(getSubmitErrorMessage(error));
    }
  };

  return (
    <>
      <Button
        type="button"
        variant="default"
        disabled={isPending || createListing.isPending}
        onClick={handleClick}
      >
        Добавить объявление
      </Button>

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
      <AddListingDialog
        open={listingOpen}
        onOpenChange={handleListingOpenChange}
        onSubmit={handleSubmit}
        submitError={submitError}
      />
    </>
  );
}
