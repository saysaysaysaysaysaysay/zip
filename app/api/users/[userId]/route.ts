import { NextResponse } from "next/server";

import { userProfileSchema } from "@/entities/user";
import { getSourceApiClient, resolveApiError } from "@/shared/api";

type RouteContext = {
  params: Promise<{ userId: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { userId } = await context.params;

    const { data } = await getSourceApiClient().get<unknown>(`users/${userId}`);

    return NextResponse.json(userProfileSchema.parse(data));
  } catch (error) {
    console.error("[GET /api/users/[userId]]", error);

    const { message, status } = resolveApiError(error);

    return NextResponse.json({ error: message }, { status });
  }
}
