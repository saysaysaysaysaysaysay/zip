import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { listingViewsBatchResultSchema } from "@/entities/listing";
import { auth } from "@/lib/auth";
import { getSourceApiClient, resolveApiError } from "@/shared/api";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { ids?: unknown };
    const ids = Array.isArray(body.ids)
      ? body.ids.filter((id): id is string => typeof id === "string")
      : [];

    const session = await auth.api.getSession({
      headers: await headers(),
    });

    const { data } = await getSourceApiClient().post<unknown>("listings/views", {
      ids,
      viewerUserId: session?.user?.id,
    });

    return NextResponse.json(listingViewsBatchResultSchema.parse(data));
  } catch (error) {
    console.error("[POST /api/listings/views]", error);

    const { message, status } = resolveApiError(
      error,
      "Не удалось зафиксировать просмотры",
    );

    return NextResponse.json({ error: message }, { status });
  }
}
