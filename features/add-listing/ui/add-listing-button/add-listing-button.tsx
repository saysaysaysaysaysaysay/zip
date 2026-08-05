"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { useCreateListing } from "@/entities/listing";
import { AuthDialog } from "@/features/auth";
import { authClient } from "@/lib/auth-client";
import { ApiError } from "@/shared/api";
import { Plus } from "lucide-react";

import type { AddListingValues } from "../../model/add-listing-schema";
import { AddListingDialog } from "../add-listing-dialog/add-listing-dialog";

type AddListingButtonProps = {
  onSubmit?: (values: AddListingValues) => void;
};

function getSubmitErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    return error.message;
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
    if (!session?.user) {
      setSubmitError("Нужно войти в аккаунт");
      return;
    }

    setSubmitError(null);

    try {
      await createListing.mutateAsync({
        title: values.title,
        description: values.description,
        price: values.price,
        categorySlug: values.categorySlug,
        subcategorySlug: values.subcategorySlug,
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
        <Plus />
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
