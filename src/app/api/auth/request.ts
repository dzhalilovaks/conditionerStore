import { NextResponse, type NextRequest } from "next/server";
import { normalizePhone } from "@/lib/phone";
import { AccountError } from "@/server/auth/error";

export async function handleAuthRequest(request: NextRequest, action: () => Promise<Response>) {
  try {
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");
    if (!origin || !host || !URL.canParse(origin) || new URL(origin).host !== host) {
      throw new AccountError("Недопустимый запрос.", 403);
    }
    if (Number(request.headers.get("content-length") ?? 0) > 2048) {
      throw new AccountError("Слишком большой запрос.", 413);
    }
    return await action();
  } catch (error) {
    if (error instanceof AccountError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("Account request failed", error instanceof Error ? error.name : "Unknown error");
    return NextResponse.json({ error: "Сервис временно недоступен." }, { status: 503 });
  }
}

export async function readAuthBody(request: NextRequest) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new AccountError("Проверьте данные формы.");
  }
  return body;
}

export function readPhone(body: object) {
  const phone = "phone" in body && typeof body.phone === "string" ? normalizePhone(body.phone) : null;
  if (!phone) throw new AccountError("Введите корректный номер телефона.");
  return phone;
}
