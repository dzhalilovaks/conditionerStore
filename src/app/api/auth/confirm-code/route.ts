import { NextResponse, type NextRequest } from "next/server";
import { AccountError } from "@/server/auth/error";
import { signIn } from "@/server/auth/login";
import { SESSION_COOKIE, SESSION_SECONDS, sessionCookieOptions } from "@/server/auth/session";
import { handleAuthRequest, readAuthBody, readPhone } from "../request";

export function POST(request: NextRequest) {
  return handleAuthRequest(request, async () => {
    const body = await readAuthBody(request);
    const phone = readPhone(body);
    const code = "code" in body && typeof body.code === "string" ? body.code : "";
    if (!/^\d{6}$/.test(code)) throw new AccountError("Введите шестизначный код.");

    const token = await signIn(phone, code);
    const response = NextResponse.json({ ok: true });
    response.cookies.set(SESSION_COOKIE, token, { ...sessionCookieOptions, maxAge: SESSION_SECONDS });
    return response;
  });
}
