import { NextResponse } from "next/server";

import { userReviewsSchema } from "@/entities/user-rating";
import { getSourceApiClient, resolveApiError } from "@/shared/api";

type RouteContext = {
  params: Promise<{ userId: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { userId } = await context.params;

    const { data } = await getSourceApiClient().get<unknown>(
      `ratings/users/${userId}/reviews`,
    );

    return NextResponse.json(userReviewsSchema.parse(data));
  } catch (error) {
    console.error("[GET /api/ratings/users/[userId]/reviews]", error);

    const { message, status } = resolveApiError(error);

    return NextResponse.json({ error: message }, { status });
  }
}
