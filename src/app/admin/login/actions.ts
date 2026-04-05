"use server";

import { cookies } from "next/headers";
import { checkAdminPassword, createSessionToken, SESSION_COOKIE, SESSION_TTL_MS } from "@/lib/adminAuth";
import { redirect } from "next/navigation";

export async function loginAction(prevState: { error: string }, formData: FormData) {
  const password = formData.get("password") as string;
  const from = (formData.get("from") as string) || "/admin/products";

  if (!checkAdminPassword(password)) {
    return { error: "Invalid password" };
  }

  const token = await createSessionToken();
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_MS / 1000,
  });

  redirect(from);
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
  redirect("/admin/login");
}
