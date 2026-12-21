import type { Metadata } from "next";
import { Suspense } from "react";
import AccountPanel from "@/components/pages/account/account-panel";
import { getAccountProfile } from "@/server/auth/session";

export const metadata: Metadata = { title: "Аккаунт | ILMATE" };

async function AccountContent() {
  const profile = await getAccountProfile();
  return <AccountPanel profile={profile} />;
}

export default function AccountPage() {
  return (
    <Suspense fallback={<p className="p-6">Загрузка аккаунта…</p>}>
      <AccountContent />
    </Suspense>
  );
}
