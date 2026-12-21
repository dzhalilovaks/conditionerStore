"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { logo } from "@/data/layout";
import { formatPhoneInput, normalizePhone } from "@/lib/phone";
import type { AccountProfile, AccountResponse, AuthEndpoint } from "@/types/account";

type Step = "phone" | "code";

async function submitAccount(endpoint: AuthEndpoint, data?: Record<string, string>): Promise<AccountResponse> {
  const response = await fetch(`/api/auth/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result: AccountResponse = await response.json();
  if (!response.ok) throw new Error(result.error ?? "Не удалось выполнить запрос.");
  return result;
}

export default function AccountPanel({ profile }: { profile: AccountProfile | null }) {
  const router = useRouter();
  const [open, setOpen] = useState(!profile);
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [resendAt, setResendAt] = useState(0);
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    if (!resendAt) return;
    const timer = window.setInterval(() => {
      setRemaining(Math.max(0, Math.ceil((resendAt - Date.now()) / 1000)));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendAt]);

  function reset() {
    setStep("phone");
    setCode("");
    setError("");
    setResendAt(0);
    setRemaining(0);
  }

  async function sendCode() {
    setBusy(true);
    setError("");
    try {
      await submitAccount("request-code", { phone });
      setStep("code");
      setCode("");
      setResendAt(Date.now() + 60000);
      setRemaining(60);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Ошибка соединения.");
    } finally {
      setBusy(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    if (step === "phone") {
      await sendCode();
      return;
    }
    setBusy(true);
    setError("");
    try {
      const result = await submitAccount("confirm-code", { phone, code });
      if (result.ok) {
        setOpen(false);
        reset();
        router.refresh();
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Ошибка соединения.");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    setBusy(true);
    setError("");
    try {
      await submitAccount("logout");
      reset();
      setOpen(true);
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Ошибка соединения.");
    } finally {
      setBusy(false);
    }
  }

  const valid = step === "phone" ? !!normalizePhone(phone) : /^\d{6}$/.test(code);

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-heading text-3xl">Личный кабинет</h1>
      {profile ? (
        <div className="mt-6 space-y-3 rounded-xl border bg-card p-6">
          <h2 className="text-xl">{profile.name ?? "Профиль"}</h2>
          <p>{profile.phone}</p>
          <Button variant="outline" onClick={logout} disabled={busy}>Выйти</Button>
          {error && !open && <p role="alert" className="text-sm text-destructive">{error}</p>}
        </div>
      ) : (
        <Button className="mt-6" onClick={() => { reset(); setOpen(true); }}>Войти в аккаунт</Button>
      )}
      <Dialog open={open} onOpenChange={(value) => { if (!busy) { setOpen(value); if (!value) reset(); } }}>
        <DialogContent className="gap-5 rounded-2xl bg-card p-6 sm:max-w-md sm:p-9 motion-reduce:animate-none motion-reduce:transition-none">
          <div className="flex justify-center">
            <Image src={logo.src} alt={logo.alt} width={240} height={68} className="h-auto w-32" />
          </div>
          <DialogHeader className="items-center text-center">
            <DialogTitle className="text-xl font-semibold">
              {step === "phone" ? "Войти или создать профиль" : "Подтвердите телефон"}
            </DialogTitle>
            <DialogDescription className={step === "phone" ? "sr-only" : ""}>
              {step === "phone" ? "Введите номер телефона для входа." : `Введите код из SMS для ${phone}.`}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            {step === "phone" && (
              <div className="space-y-2">
                <Label htmlFor="account-phone">Номер телефона</Label>
                <div className="flex items-center gap-2 rounded-lg border px-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
                  <span aria-hidden="true" className="text-sm">🇷🇺 +7</span>
                  <Input id="account-phone" type="tel" inputMode="tel" autoComplete="tel-national" value={phone ? formatPhoneInput(phone) : ""} onChange={(event) => setPhone(formatPhoneInput(event.target.value))} placeholder="(___) ___-__-__" className="h-11 border-0 px-0 focus-visible:ring-0" />
                </div>
              </div>
            )}
            {step === "code" && (
              <div className="space-y-2">
                <Label htmlFor="account-code">Код из SMS</Label>
                <Input id="account-code" autoComplete="one-time-code" inputMode="numeric" value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))} className="h-11" placeholder="000000" />
              </div>
            )}
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={!valid || busy} className="h-11 w-full">
              {busy ? "Подождите…" : step === "phone" ? "Войти" : "Подтвердить"}
            </Button>
            {step === "code" && (
              <Button type="button" variant="ghost" className="w-full" disabled={busy || remaining > 0} onClick={sendCode}>
                {remaining > 0 ? `Повторить через ${remaining} с` : "Отправить код повторно"}
              </Button>
            )}
            {step !== "phone" && (
              <Button type="button" variant="link" className="w-full" disabled={busy} onClick={reset}>Изменить номер</Button>
            )}
          </form>
          {step === "phone" && (
            <p className="text-xs leading-relaxed text-muted-foreground">
              Нажимая «Войти», вы подтверждаете согласие на обработку персональных данных.
            </p>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
