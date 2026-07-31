import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { favoriteIdsSchema } from "@/entities/favorite";
import { auth } from "@/lib/auth";
import { getSourceApiClient, resolveApiError } from "@/shared/api";

type RouteContext = {
  params: Promise<{ listingId: string }>;
};

export async function DELETE(_request: Request, context: RouteContext) {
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

    const { listingId } = await context.params;
    const { data } = await getSourceApiClient().delete<unknown>(
      `favorites/${listingId}`,
      {
        params: { userId: session.user.id },
      },
    );

    return NextResponse.json(favoriteIdsSchema.parse(data));
  } catch (error) {
    console.error("[DELETE /api/favorites/:listingId]", error);

    const { message, status } = resolveApiError(error);

    return NextResponse.json({ error: message }, { status });
  }
}
