import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { userRatingSchema } from "@/entities/user-rating";
import { auth } from "@/lib/auth";
import { getSourceApiClient, resolveApiError } from "@/shared/api";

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

    const body = (await request.json()) as {
      targetUserId?: string;
      score?: number;
      text?: string | null;
    };

    if (!body.targetUserId) {
      return NextResponse.json(
        { error: "ID пользователя обязателен" },
        { status: 400 },
      );
    }

    if (
      typeof body.score !== "number" ||
      !Number.isInteger(body.score) ||
      body.score < 1 ||
      body.score > 5
    ) {
      return NextResponse.json(
        { error: "Оценка должна быть от 1 до 5" },
        { status: 400 },
      );
    }

    const { data } = await getSourceApiClient().post<unknown>("ratings", {
      targetUserId: body.targetUserId,
      reviewerUserId: session.user.id,
      score: body.score,
      text: body.text ?? null,
    });

    return NextResponse.json(userRatingSchema.parse(data), { status: 201 });
  } catch (error) {
    console.error("[POST /api/ratings]", error);

    const { message, status } = resolveApiError(error);

    return NextResponse.json({ error: message }, { status });
  }
}
