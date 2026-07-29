import { NextResponse } from "next/server";

import {
  createListingPayloadSchema,
  listingSchema,
  listingsSchema,
} from "@/entities/listing";
import { getSourceApiClient } from "@/shared/api";

function getErrorMessage(error: unknown) {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error &&
    typeof error.response === "object" &&
    error.response !== null &&
    "data" in error.response &&
    typeof error.response.data === "object" &&
    error.response.data !== null &&
    "message" in error.response.data
  ) {
    const message = error.response.data.message;

    if (typeof message === "string") {
      return message;
    }

    if (Array.isArray(message)) {
      return message.join(", ");
    }
  }

  return "Не удалось выполнить запрос";
}

export async function GET() {
  try {
    const { data } = await getSourceApiClient().get<unknown>("listings");

    return NextResponse.json(listingsSchema.parse(data));
  } catch (error) {
    console.error("[GET /api/listings]", error);

    return NextResponse.json(
      { error: "Не удалось загрузить объявления" },
      { status: 502 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = createListingPayloadSchema.parse(await request.json());
    const { data } = await getSourceApiClient().post<unknown>("listings", body);

    return NextResponse.json(listingSchema.parse(data), { status: 201 });
  } catch (error) {
    console.error("[POST /api/listings]", error);

    const message = getErrorMessage(error);
    const status =
      typeof error === "object" &&
      error !== null &&
      "response" in error &&
      typeof error.response === "object" &&
      error.response !== null &&
      "status" in error.response &&
      typeof error.response.status === "number"
        ? error.response.status
        : 502;

    return NextResponse.json({ error: message }, { status });
  }
}
