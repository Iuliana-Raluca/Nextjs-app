import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { findUserByEmail } from "../../../../lib/db";
import { COOKIE_NAME, getSessionCookieOptions, signToken } from "../../../../lib/auth";

export const runtime = "nodejs";

export async function POST(request) {
  const body = await request.json();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  if (!email || !password) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 400 });
  }

  const user = await findUserByEmail(email);
  if (!user) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }

  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }

  const token = signToken({ id: user.id, email: user.email, name: user.name });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE_NAME, token, getSessionCookieOptions());
  return response;
}
