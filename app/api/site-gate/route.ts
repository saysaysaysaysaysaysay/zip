import { NextResponse } from "next/server";

import {
  createSiteGateToken,
  getSiteGateCredentials,
  isSiteGateEnabled,
  SITE_GATE_COOKIE,
} from "@/lib/site-gate";

export async function POST(request: Request) {
  if (!isSiteGateEnabled()) {
    return NextResponse.json({ ok: true, disabled: true });
  }

  const credentials = getSiteGateCredentials();

  if (!credentials) {
    return NextResponse.json(
      { error: "Site gate не настроен (SITE_GATE_USER / SITE_GATE_PASSWORD)" },
      { status: 500 },
    );
  }

  let body: { login?: string; password?: string };

  try {
    body = (await request.json()) as { login?: string; password?: string };
  } catch {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const login = body.login?.trim() ?? "";
  const password = body.password ?? "";

  if (login !== credentials.user || password !== credentials.password) {
    return NextResponse.json(
      { error: "Неверный логин или пароль" },
      { status: 401 },
    );
  }

  const token = await createSiteGateToken();
  const response = NextResponse.json({ ok: true });

  response.cookies.set(SITE_GATE_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return response;
}
