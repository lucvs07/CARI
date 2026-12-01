"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cari } from "@/features/cari/messages";
import { safeNext } from "@/lib/auth/next";
import { getBrowserSupabase } from "@/lib/supabase/browser";

export function CadastroForm({ next: nextProp }: { next?: string }) {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(nextProp ?? params.get("next") ?? "/");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [busy, setBusy] = useState(false);
  const [sucesso, setSucesso] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function cadastrar(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error } = await getBrowserSupabase().auth.signUp({
      email,
      password: senha,
      options: {
        data: { full_name: nome },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });
    setBusy(false);
    if (error) setError(cari.cadastroErro);
    else setSucesso(true);
  }

  function irParaLogin() {
    router.push(`/login?next=${encodeURIComponent(next)}`);
  }

  if (sucesso) {
    return (
      <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 p-6">
        <h1 className="text-2xl font-semibold">Conta criada</h1>
        <p>{cari.cadastroSucesso}</p>
        <Button onClick={irParaLogin} size="lg">
          Entrar
        </Button>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 p-6">
      <h1 className="text-2xl font-semibold">{cari.cadastro}</h1>
      <form onSubmit={cadastrar} className="flex flex-col gap-3">
        <Label htmlFor="nome">{cari.cadastroNome}</Label>
        <Input
          id="nome"
          type="text"
          required
          autoComplete="name"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <Label htmlFor="email-cadastro">E-mail</Label>
        <Input
          id="email-cadastro"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Label htmlFor="senha-cadastro">{cari.cadastroSenha}</Label>
        <Input
          id="senha-cadastro"
          type="password"
          required
          autoComplete="new-password"
          minLength={6}
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        <Button type="submit" size="lg" disabled={busy}>
          Criar conta
        </Button>
      </form>
      {error && <p role="alert" className="text-destructive">{error}</p>}
    </main>
  );
}
