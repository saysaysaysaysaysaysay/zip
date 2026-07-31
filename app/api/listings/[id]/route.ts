import { NextResponse } from "next/server";

import { listingSchema } from "@/entities/listing";
import { ApiError, getSourceApiClient, resolveApiError } from "@/shared/api";

type ListingRouteProps = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: ListingRouteProps) {
  const { id } = await params;

  try {
    const { data } = await getSourceApiClient().get<unknown>(`listings/${id}`);

    return NextResponse.json(listingSchema.parse(data));
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return NextResponse.json(
        { error: "Объявление не найдено" },
        { status: 404 },
      );
    }

    console.error(`[GET /api/listings/${id}]`, error);

    const { message, status } = resolveApiError(
      error,
      "Не удалось загрузить объявление",
    );

    return NextResponse.json({ error: message }, { status });
  }
}
