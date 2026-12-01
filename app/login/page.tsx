import { Suspense } from "react";
import { LoginForm } from "./login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: { next?: string; erro?: string };
}) {
  const next = searchParams.next ?? "/";
  const erro = searchParams.erro ?? undefined;
  return (
    <Suspense fallback={<main className="p-6">Carregando…</main>}>
      <LoginForm next={next} erro={erro} />
    </Suspense>
  );
}
