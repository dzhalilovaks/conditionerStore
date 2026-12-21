import { NextResponse, type NextRequest } from "next/server";
import { endSession, SESSION_COOKIE, sessionCookieOptions } from "@/server/auth/session";
import { handleAuthRequest } from "../request";

export function POST(request: NextRequest) {
  return handleAuthRequest(request, async () => {
    await endSession(request.cookies.get(SESSION_COOKIE)?.value);
    const response = NextResponse.json({ ok: true });
    response.cookies.set(SESSION_COOKIE, "", { ...sessionCookieOptions, maxAge: 0 });
    return response;
  });
}
