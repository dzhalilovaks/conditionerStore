import "server-only";
import { AccountError } from "./error";

export function createSmsSender() {
  const endpoint = process.env.SMS_WEBHOOK_URL;
  const secret = process.env.SMS_WEBHOOK_TOKEN;
  if (!endpoint || !secret || !URL.canParse(endpoint) || new URL(endpoint).protocol !== "https:") {
    throw new AccountError("Отправка SMS пока не настроена.", 503);
  }
  return async function sendSms(phone: string, code: string) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${secret}` },
      body: JSON.stringify({ phone, code }),
      signal: AbortSignal.timeout(10000),
      redirect: "error",
    });
    if (!response.ok) throw new Error("SMS delivery failed");
  };
}
