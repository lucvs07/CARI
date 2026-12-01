import { Suspense } from "react";
import { CadastroForm } from "./cadastro-form";

export default async function CadastroPage({
  searchParams,
}: {
  searchParams: { next?: string };
}) {
  const next = searchParams.next ?? "/";
  return (
    <Suspense fallback={<main className="p-6">Carregando…</main>}>
      <CadastroForm next={next} />
    </Suspense>
  );
}
