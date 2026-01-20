import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createUser, findUserByEmail } from "../../../../lib/db";
import { COOKIE_NAME, getSessionCookieOptions, signToken } from "../../../../lib/auth";

export const runtime = "nodejs";

export async function POST(request) {
  const body = await request.json();
  const email = String(body.email || "").trim().toLowerCase();
  const name = String(body.name || "").trim();
  const password = String(body.password || "");

  if (!email || !name || password.length < 6) {
    return NextResponse.json({ error: "Invalid input." }, { status: 400 });
  }

  const existing = await findUserByEmail(email);
  if (existing) {
    return NextResponse.json({ error: "Email already registered." }, { status: 409 });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await createUser({ email, name, passwordHash });
  const token = signToken({ id: user.id, email, name });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE_NAME, token, getSessionCookieOptions());
  return response;
}
