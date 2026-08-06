import { headers } from "next/headers";
import { NextResponse } from "next/server";

import {
  createListingPayloadSchema,
  listingSchema,
  listingsPageSchema,
} from "@/entities/listing";
import { auth } from "@/lib/auth";
import { getSourceApiClient, resolveApiError } from "@/shared/api";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const mine = url.searchParams.get("mine") === "true";
    const authorUserIdParam = url.searchParams.get("authorUserId")?.trim();

    const params: {
      authorUserId?: string;
      categorySlug?: string;
      subcategorySlug?: string;
      cursor?: string;
      limit?: string;
      ids?: string;
      q?: string;
    } = {};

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

    const categorySlug = url.searchParams.get("categorySlug")?.trim();
    const subcategorySlug = url.searchParams.get("subcategorySlug")?.trim();
    const cursor = url.searchParams.get("cursor")?.trim();
    const limit = url.searchParams.get("limit")?.trim();
    const ids = url.searchParams.get("ids")?.trim();
    const q = url.searchParams.get("q")?.trim();

    if (categorySlug) {
      params.categorySlug = categorySlug;
    }

    if (subcategorySlug) {
      params.subcategorySlug = subcategorySlug;
    }

    if (cursor) {
      params.cursor = cursor;
    }

    if (limit) {
      params.limit = limit;
    }

    if (ids) {
      params.ids = ids;
    }

    if (q) {
      params.q = q;
    }

    const { data } = await getSourceApiClient().get<unknown>("listings", {
      params,
    });

    return NextResponse.json(listingsPageSchema.parse(data));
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
