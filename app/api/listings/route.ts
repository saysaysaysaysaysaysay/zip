import { headers } from "next/headers";
import { NextResponse } from "next/server";

import {
  createListingPayloadSchema,
  listingSchema,
  listingsSchema,
} from "@/entities/listing";
import { auth } from "@/lib/auth";
import { getSourceApiClient, resolveApiError } from "@/shared/api";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const mine = url.searchParams.get("mine") === "true";
    const authorUserIdParam = url.searchParams.get("authorUserId")?.trim();

    const params: { authorUserId?: string } = {};

    if (mine) {
      const session = await auth.api.getSession({
        headers: await headers(),
      });

      if (!session?.user) {
        return NextResponse.json(
          { error: "Нужно войти в аккаунт" },
          { status: 401 },
        );
      }

      params.authorUserId = session.user.id;
    } else if (authorUserIdParam) {
      params.authorUserId = authorUserIdParam;
    }

    const { data } = await getSourceApiClient().get<unknown>("listings", {
      params,
    });

    return NextResponse.json(listingsSchema.parse(data));
  } catch (error) {
    console.error("[GET /api/listings]", error);

    const { message, status } = resolveApiError(
      error,
      "Не удалось загрузить объявления",
    );

    return NextResponse.json({ error: message }, { status });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { error: "Нужно войти в аккаунт" },
        { status: 401 },
      );
    }

    const body = createListingPayloadSchema.parse(await request.json());
    const { data } = await getSourceApiClient().post<unknown>("listings", {
      ...body,
      authorUserId: session.user.id,
    });

    return NextResponse.json(listingSchema.parse(data), { status: 201 });
  } catch (error) {
    console.error("[POST /api/listings]", error);

    const { message, status } = resolveApiError(error);

    return NextResponse.json({ error: message }, { status });
  }
}
