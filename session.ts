import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const secretValue = process.env.SESSION_SECRET;

if (!secretValue || secretValue.trim().length === 0) {
  throw new Error("SESSION_SECRET is missing or empty in .env.local");
}

const secret = new TextEncoder().encode(secretValue);

export async function createSession(userId: string) {
  const token = await new SignJWT({ userId })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(secret);
  const store = await cookies();
  store.set("session", token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function getUserId(): Promise<string | null> {
  const store = await cookies();
  const token = store.get("session")?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload.userId as string;
  } catch {
    return null;
  }
}

export async function deleteSession() {
  const store = await cookies();
  store.delete("session");
}