import { NextResponse } from "next/server";

import { getSourceApiClient, resolveApiError } from "@/shared/api";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const incomingFormData = await request.formData();
    const file = incomingFormData.get("file");
    const applyWatermarkValue = incomingFormData.get("applyWatermark");
    const applyWatermark =
      typeof applyWatermarkValue === "string"
        ? applyWatermarkValue
        : new URL(request.url).searchParams.get("applyWatermark");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Файл не передан" }, { status: 400 });
    }

    const formData = new FormData();
    formData.append("file", file, file.name);

    const { data } = await getSourceApiClient().post<unknown>(
      `listings/${id}/photos`,
      formData,
      {
        params:
          applyWatermark !== null && applyWatermark !== undefined
            ? { applyWatermark }
            : undefined,
      },
    );

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error("[POST /api/listings/[id]/photos]", error);

    const { message, status } = resolveApiError(
      error,
      "Не удалось загрузить фото",
    );

    return NextResponse.json({ error: message }, { status });
  }
}
