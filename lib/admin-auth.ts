export const ADMIN_COOKIE_NAME = "blt_admin_session";
const SESSION_MAX_AGE_SECONDS = 7 * 24 * 60 * 60;

const encoder = new TextEncoder();

function getEnvString(key: "ADMIN_PASSWORD" | "ADMIN_SESSION_SECRET"): string | undefined {
  const value = process.env[key];
  if (typeof value === "string" && value.length > 0) return value;
  return undefined;
}

function getExpectedPassword(): string {
  return getEnvString("ADMIN_PASSWORD") ?? "BanLenTieng@2026";
}

function getSigningSecret(): string {
  return getEnvString("ADMIN_SESSION_SECRET") ?? `blt-admin-signing:${getExpectedPassword()}`;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(input: string): Uint8Array | null {
  try {
    const normalized = input.replace(/-/g, "+").replace(/_/g, "/");
    const padLength = (4 - (normalized.length % 4)) % 4;
    const binary = atob(`${normalized}${"=".repeat(padLength)}`);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      out[i] = binary.charCodeAt(i);
    }
    return out;
  } catch {
    return null;
  }
}

function timingSafeBytesEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function importHmacKey(): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(getSigningSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

/**
 * Constant-time SHA-256 password verification safe for Cloudflare Workers.
 */
export async function verifyAdminPassword(candidate: string): Promise<boolean> {
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(candidate)),
    crypto.subtle.digest("SHA-256", encoder.encode(getExpectedPassword())),
  ]);
  return timingSafeBytesEqual(new Uint8Array(hashA), new Uint8Array(hashB));
}

export async function createAdminSessionToken(): Promise<string> {
  const payload = JSON.stringify({
    sub: "admin",
    exp: Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
  });
  const encodedPayload = toBase64Url(encoder.encode(payload));
  const key = await importHmacKey();
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(encodedPayload));
  return `${encodedPayload}.${toBase64Url(new Uint8Array(signature))}`;
}

export async function verifyAdminSessionToken(token: string): Promise<boolean> {
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [encodedPayload, encodedSig] = parts;
  if (!encodedPayload || !encodedSig) return false;

  const sigBytes = fromBase64Url(encodedSig);
  if (!sigBytes) return false;

  const key = await importHmacKey();
  const validSig = await crypto.subtle.verify(
    "HMAC",
    key,
    sigBytes as BufferSource,
    encoder.encode(encodedPayload),
  );
  if (!validSig) return false;

  const payloadBytes = fromBase64Url(encodedPayload);
  if (!payloadBytes) return false;
  try {
    const parsed = JSON.parse(new TextDecoder().decode(payloadBytes)) as { sub?: string; exp?: number };
    return parsed.sub === "admin" && typeof parsed.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function readCookieFromRequest(request: Request, name: string): string | null {
  const header = request.headers.get("cookie");
  if (!header) return null;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    if (key === name) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return null;
}

export async function isAdminAuthenticated(request: Request): Promise<boolean> {
  const token = readCookieFromRequest(request, ADMIN_COOKIE_NAME);
  if (!token) return false;
  return verifyAdminSessionToken(token);
}

export function buildSessionCookie(token: string, request: Request): string {
  const isHttps = request.url.startsWith("https://");
  return `${ADMIN_COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_MAX_AGE_SECONDS}${isHttps ? "; Secure" : ""}`;
}

export function buildClearSessionCookie(request: Request): string {
  const isHttps = request.url.startsWith("https://");
  return `${ADMIN_COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${isHttps ? "; Secure" : ""}`;
}
