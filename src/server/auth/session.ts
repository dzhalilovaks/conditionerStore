import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { getPrisma } from "@/db/prisma";
import type { Prisma } from "@/generated/prisma/client";
import type { AccountProfile } from "@/types/account";

export const SESSION_COOKIE = "ilmate_session";
export const SESSION_SECONDS = 60 * 60 * 24 * 30;
export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
} as const;

function tokenHash(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function createSession(tx: Prisma.TransactionClient, userId: string) {
  const token = randomBytes(32).toString("base64url");
  await tx.userSession.create({
    data: {
      tokenHash: tokenHash(token),
      userId,
      expiresAt: new Date(Date.now() + SESSION_SECONDS * 1000),
    },
  });
  return token;
}

export async function getAccountProfile(): Promise<AccountProfile | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || !/^[A-Za-z0-9_-]{43}$/.test(token)) return null;
  const session = await getPrisma().userSession.findUnique({
    where: { tokenHash: tokenHash(token), expiresAt: { gt: new Date() } },
    include: { user: { select: { name: true, phone: true } } },
  });
  return session ? { name: session.user.name, phone: session.user.phone } : null;
}

export async function endSession(token?: string) {
  if (token) await getPrisma().userSession.deleteMany({ where: { tokenHash: tokenHash(token) } });
}
