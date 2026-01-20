import { NextResponse } from "next/server";
import { COOKIE_NAME, getSessionCookieOptions } from "../../../../lib/auth";

export const runtime = "nodejs";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE_NAME, "", { ...getSessionCookieOptions(), maxAge: 0 });
  return response;
}
