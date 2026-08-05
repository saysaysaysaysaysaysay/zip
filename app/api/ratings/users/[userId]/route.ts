import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { userRatingSchema } from "@/entities/user-rating";
import { auth } from "@/lib/auth";
import { getSourceApiClient, resolveApiError } from "@/shared/api";

type RouteContext = {
  params: Promise<{ userId: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { userId } = await context.params;
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    const params: { reviewerUserId?: string } = {};

    if (session?.user) {
      params.reviewerUserId = session.user.id;
    }

    const { data } = await getSourceApiClient().get<unknown>(
      `ratings/users/${userId}`,
      { params },
    );

    return NextResponse.json(userRatingSchema.parse(data));
  } catch (error) {
    console.error("[GET /api/ratings/users/[userId]]", error);

    const { message, status } = resolveApiError(error);

    return NextResponse.json({ error: message }, { status });
  }
}
