import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { favoriteIdsSchema } from "@/entities/favorite";
import { auth } from "@/lib/auth";
import { getSourceApiClient, resolveApiError } from "@/shared/api";

export async function GET() {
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

    const { data } = await getSourceApiClient().get<unknown>("favorites", {
      params: { userId: session.user.id },
    });

    return NextResponse.json(favoriteIdsSchema.parse(data));
  } catch (error) {
    console.error("[GET /api/favorites]", error);

    const { message, status } = resolveApiError(error);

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

    const body = (await request.json()) as { listingId?: string };

    if (!body.listingId) {
      return NextResponse.json(
        { error: "ID объявления обязателен" },
        { status: 400 },
      );
    }

    const { data } = await getSourceApiClient().post<unknown>("favorites", {
      listingId: body.listingId,
      userId: session.user.id,
    });

    return NextResponse.json(favoriteIdsSchema.parse(data), { status: 201 });
  } catch (error) {
    console.error("[POST /api/favorites]", error);

    const { message, status } = resolveApiError(error);

    return NextResponse.json({ error: message }, { status });
  }
}
