import { NextResponse } from "next/server";

import { getSourceApiClient } from "@/shared/api";

function getErrorMessage(error: unknown) {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error &&
    typeof error.response === "object" &&
    error.response !== null &&
    "data" in error.response &&
    typeof error.response.data === "object" &&
    error.response.data !== null &&
    "message" in error.response.data
  ) {
    const message = error.response.data.message;

    if (typeof message === "string") {
      return message;
    }

    if (Array.isArray(message)) {
      return message.join(", ");
    }
  }

  return "Не удалось загрузить фото";
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const incomingFormData = await request.formData();
    const file = incomingFormData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Файл не передан" }, { status: 400 });
    }

    const formData = new FormData();
    formData.append("file", file, file.name);

    const { data } = await getSourceApiClient().post<unknown>(
      `listings/${id}/photos`,
      formData,
    );

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error("[POST /api/listings/[id]/photos]", error);

    const message = getErrorMessage(error);
    const status =
      typeof error === "object" &&
      error !== null &&
      "response" in error &&
      typeof error.response === "object" &&
      error.response !== null &&
      "status" in error.response &&
      typeof error.response.status === "number"
        ? error.response.status
        : 502;

    return NextResponse.json({ error: message }, { status });
  }
}
