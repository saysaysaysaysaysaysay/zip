"use client";

import { useCallback, useRef } from "react";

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
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (values: AddListingValues) => {
    await onSubmit(values);
  };

  const scrollToBottom = useCallback(() => {
    const node = scrollAreaRef.current;

    if (!node) {
      return;
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        node.scrollTo({
          top: node.scrollHeight,
          behavior: "smooth",
        });
      });
    });
  }, []);

  return (
    <Dialog open={open} onOpenChange={onOpenChange} disablePointerDismissal>
      <DialogContent className={styles.dialog}>
        <DialogHeader>
          <DialogTitle>Новое объявление</DialogTitle>
          <DialogDescription>
            Укажите название, описание и добавьте фотографии.
          </DialogDescription>
        </DialogHeader>

        <div ref={scrollAreaRef} className={styles.scrollArea}>
          <AddListingForm
            onSubmit={handleSubmit}
            submitError={submitError}
            onPhotosAdded={scrollToBottom}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
