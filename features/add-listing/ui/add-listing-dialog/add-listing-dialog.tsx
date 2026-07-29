"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { AddListingValues } from "../../model/add-listing-schema";
import { AddListingForm } from "../add-listing-form/add-listing-form";
import styles from "./add-listing-dialog.module.scss";

type AddListingDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: AddListingValues) => Promise<void>;
  submitError?: string | null;
};

export function AddListingDialog({
  open,
  onOpenChange,
  onSubmit,
  submitError,
}: AddListingDialogProps) {
  const handleSubmit = async (values: AddListingValues) => {
    await onSubmit(values);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Новое объявление</DialogTitle>
          <DialogDescription>
            Укажите название, описание и добавьте фотографии.
          </DialogDescription>
        </DialogHeader>

        <div className={styles.content}>
          <AddListingForm onSubmit={handleSubmit} submitError={submitError} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
