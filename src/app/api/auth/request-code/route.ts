import { NextResponse, type NextRequest } from "next/server";
import { requestCode } from "@/server/auth/otp";
import { handleAuthRequest, readAuthBody, readPhone } from "../request";

export function POST(request: NextRequest) {
  return handleAuthRequest(request, async () => {
    const body = await readAuthBody(request);
    await requestCode(readPhone(body));
    return NextResponse.json({ ok: true });
  });
}
