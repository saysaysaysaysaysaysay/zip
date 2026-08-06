"use client";

import { useEffect, useRef } from "react";

import { recordListingViews } from "../api/listings-api";
import {
  getUncountedListingIds,
  markListingIdsCounted,
  unmarkListingIdsCounted,
} from "../lib/listing-views-session";

/** Один batch-запрос на пачку карточек, попавших в ленту (с дедупом на вкладку). */
export function useRecordListingViews(listingIds: string[]) {
  const idsKey = listingIds.join(",");
  const inFlightRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const ids = getUncountedListingIds(listingIds).filter(
      (id) => !inFlightRef.current.has(id),
    );

    if (ids.length === 0) {
      return;
    }

    for (const id of ids) {
      inFlightRef.current.add(id);
    }

    // Сразу помечаем, чтобы Strict Mode / повторный эффект не удвоил
    markListingIdsCounted(ids);

    let cancelled = false;

    void recordListingViews(ids)
      .catch(() => {
        if (cancelled) return;
        unmarkListingIdsCounted(ids);
      })
      .finally(() => {
        for (const id of ids) {
          inFlightRef.current.delete(id);
        }
      });

    return () => {
      cancelled = true;
    };
    // idsKey стабилизирует зависимость от содержимого массива
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idsKey]);
}
