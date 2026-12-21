import "server-only";
import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { getPrisma } from "@/db/prisma";
import type { Prisma } from "@/generated/prisma/client";
import { AccountError } from "./error";
import { createSmsSender } from "./sms";

const CODE_SECONDS = 300;
const RESEND_SECONDS = 60;

function codeHash(phone: string, code: string) {
  const secret = process.env.ACCOUNT_CODE_SECRET;
  if (!secret || secret.length < 32) throw new AccountError("Вход временно недоступен.", 503);
  return createHmac("sha256", secret).update(`${phone}:${code}`).digest("hex");
}

export async function requestCode(phone: string) {
  const sendSms = createSmsSender();
  const code = String(randomInt(100000, 1000000));
  const hash = codeHash(phone, code);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + CODE_SECONDS * 1000);
  const db = getPrisma();
  const updated = await db.phoneChallenge.updateMany({
    where: { phone, sentAt: { lte: new Date(now.getTime() - RESEND_SECONDS * 1000) } },
    data: { codeHash: hash, attempts: 0, sentAt: now, expiresAt },
  });
  if (!updated.count) {
    try {
      await db.phoneChallenge.create({ data: { phone, codeHash: hash, sentAt: now, expiresAt } });
    } catch (error) {
      if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
        throw new AccountError("Повторите запрос через минуту.", 429);
      }
      throw error;
    }
  }
  try {
    await sendSms(phone, code);
  } catch {
    await db.phoneChallenge.deleteMany({ where: { phone, codeHash: hash } });
    throw new AccountError("Не удалось отправить SMS. Попробуйте позже.", 503);
  }
}

export async function checkCode(tx: Prisma.TransactionClient, phone: string, code: string) {
  const hash = codeHash(phone, code);
  const attempt = await tx.phoneChallenge.updateMany({
    where: { phone, expiresAt: { gt: new Date() }, attempts: { lt: 5 } },
    data: { attempts: { increment: 1 } },
  });
  if (!attempt.count) return false;
  const challenge = await tx.phoneChallenge.findUniqueOrThrow({ where: { phone } });
  if (!timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(challenge.codeHash, "hex"))) {
    return false;
  }
  return true;
}

export async function consumeCode(tx: Prisma.TransactionClient, phone: string) {
  await tx.phoneChallenge.delete({ where: { phone } });
}
