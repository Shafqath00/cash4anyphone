import { NextRequest, NextResponse } from "next/server";
import { checkAdminPassword, createSessionToken } from "@/lib/adminAuth";

const SESSION_COOKIE = "admin_session";
const SESSION_TTL_S = 8 * 60 * 60; // 8 hours

// POST /api/admin/auth — login
export async function POST(request: NextRequest) {
  const { password } = await request.json().catch(() => ({ password: "" }));

  if (!checkAdminPassword(password)) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  const token = createSessionToken();
  const isProduction = process.env.NODE_ENV === "production";
  const cookieValue = [
    `${SESSION_COOKIE}=${token}`,
    `Path=/`,
    `HttpOnly`,
    `SameSite=Lax`,
    `Max-Age=${SESSION_TTL_S}`,
    isProduction ? "Secure" : "",
  ]
    .filter(Boolean)
    .join("; ");

  return new NextResponse(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Set-Cookie": cookieValue,
    },
  });
}

// DELETE /api/admin/auth — logout
export async function DELETE() {
  const cookieValue = `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
  return new NextResponse(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Set-Cookie": cookieValue,
    },
  });
}
