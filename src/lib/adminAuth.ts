/**
 * Auth helpers using Web Crypto API — works in both Edge (middleware) and Node.js (server actions).
 */

const SESSION_COOKIE = "admin_session";
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

function secret(): string {
  return process.env.ADMIN_SESSION_SECRET ?? "dev-secret-change-me";
}

async function getKey(): Promise<CryptoKey> {
  const enc = new TextEncoder();
  return crypto.subtle.importKey(
    "raw",
    enc.encode(secret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

function bufToHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function hexToBuf(hex: string): ArrayBuffer {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.slice(i, i + 2), 16);
  }
  return bytes.buffer as ArrayBuffer;
}

// base64url helpers (no Buffer dependency)
function toBase64url(str: string): string {
  if (typeof btoa !== "undefined") {
    return btoa(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
  }
  return Buffer.from(str).toString("base64url");
}

function fromBase64url(str: string): string {
  if (typeof atob !== "undefined") {
    const pad = str.length % 4 === 0 ? str : str + "=".repeat(4 - (str.length % 4));
    return atob(pad.replace(/-/g, "+").replace(/_/g, "/"));
  }
  return Buffer.from(str, "base64url").toString("utf-8");
}

export async function createSessionToken(): Promise<string> {
  const payload = `${Date.now()}`;
  const key = await getKey();
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return toBase64url(`${payload}.${bufToHex(sig)}`);
}

export async function verifySessionToken(token: string): Promise<boolean> {
  try {
    const decoded = fromBase64url(token);
    const dotIdx = decoded.lastIndexOf(".");
    if (dotIdx === -1) return false;
    const ts = decoded.slice(0, dotIdx);
    const sigHex = decoded.slice(dotIdx + 1);
    if (!ts || !sigHex) return false;

    if (Date.now() - Number(ts) > SESSION_TTL_MS) return false;

    const key = await getKey();
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      hexToBuf(sigHex),
      new TextEncoder().encode(ts)
    );
    return valid;
  } catch {
    return false;
  }
}

export function checkAdminPassword(password: string): boolean {
  return password === (process.env.ADMIN_PASSWORD ?? "admin123");
}

export { SESSION_COOKIE, SESSION_TTL_MS };
