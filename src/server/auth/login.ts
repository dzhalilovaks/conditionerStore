import "server-only";
import { getPrisma } from "@/db/prisma";
import { AccountError } from "./error";
import { checkCode, consumeCode } from "./otp";
import { createSession } from "./session";

export async function signIn(phone: string, code: string) {
  const token = await getPrisma().$transaction(async (tx) => {
    if (!(await checkCode(tx, phone, code))) return null;

    const existing = await tx.user.findUnique({ where: { phone } });
    const user = existing ?? await tx.user.create({ data: { phone } });
    await consumeCode(tx, phone);
    return createSession(tx, user.id);
  });

  // Commit failed attempts before returning an error to the route.
  if (!token) throw new AccountError("Код неверен или истёк. Запросите новый код.");
  return token;
}
