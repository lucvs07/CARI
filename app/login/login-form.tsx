"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cari } from "@/features/cari/messages";
import { safeNext } from "@/lib/auth/next";
import { getBrowserSupabase } from "@/lib/supabase/browser";

export function LoginForm({ next: nextProp, erro }: { next?: string; erro?: string }) {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(nextProp ?? params.get("next") ?? "/");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [sent, setSent] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [error, setError] = useState<string | null>(erro ? cari.loginLinkFailed : null);
  const [busy, setBusy] = useState(false);

  const callback = () => `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

  async function sendLink(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error } = await getBrowserSupabase().auth.signInWithOtp({
      email,
      options: { emailRedirectTo: callback() },
    });
    setBusy(false);
    if (error) setError(cari.loginSendFailed);
    else setSent(true);
  }

  async function entrarComSenha(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error } = await getBrowserSupabase().auth.signInWithPassword({
      email,
      password: senha,
    });
    setBusy(false);
    if (error) setError(cari.loginSenhaFalhou);
  }

  async function redefinirSenha(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error } = await getBrowserSupabase().auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
    });
    setBusy(false);
    if (error) setError(cari.resetSenhaFalhou);
    else setResetSent(true);
  }

  async function google() {
    const { error } = await getBrowserSupabase().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: callback() },
    });
    if (error) setError(cari.loginGoogleFailed);
  }

  function irParaCadastro() {
    router.push(`/cadastro?next=${encodeURIComponent(next)}`);
  }

  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 p-6">
      <h1 className="text-2xl font-semibold">Entrar no CARI</h1>
      <Button variant="outline" size="lg" onClick={google}>
        Entrar com Google
      </Button>
      <form onSubmit={sendLink} className="flex flex-col gap-3">
        <Label htmlFor="email">E-mail</Label>
        <Input
          id="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button type="submit" size="lg" disabled={busy}>
          Receber link por e-mail
        </Button>
      </form>
      {sent && <p role="status">{cari.magicLinkSent}</p>}
      <hr className="border-border" />
      <p className="text-sm text-muted-foreground">{cari.loginSenha}</p>
      <form onSubmit={entrarComSenha} className="flex flex-col gap-3">
        <Label htmlFor="email-senha">E-mail</Label>
        <Input
          id="email-senha"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Label htmlFor="senha">{cari.senhaLabel}</Label>
        <Input
          id="senha"
          type="password"
          required
          autoComplete="current-password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        <Button type="submit" size="lg" disabled={busy}>
          Entrar
        </Button>
      </form>
      {resetSent && <p role="status">{cari.resetSenhaSucesso}</p>}
      {error && <p role="alert" className="text-destructive">{error}</p>}
      <p className="text-sm text-center">
        {cari.cadastroLabel}{" "}
        <button
          onClick={irParaCadastro}
          className="text-primary underline underline-offset-4 hover:text-primary-foreground transition-colors"
        >
          Cadastre-se
        </button>
      </p>
      <p className="text-sm text-center">
        <button
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("reset-form")?.scrollIntoView();
          }}
          className="text-primary underline underline-offset-4 hover:text-primary-foreground transition-colors"
        >
          Esqueceu a senha?
        </button>
      </p>
      <form id="reset-form" onSubmit={redefinirSenha} className="flex flex-col gap-3" style={{ display: resetSent ? "none" : "block" }}>
        <Label htmlFor="email-reset">E-mail para redefinir senha</Label>
        <Input
          id="email-reset"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button type="submit" size="lg" disabled={busy}>
          Enviar link de redefinição
        </Button>
      </form>
    </main>
  );
}
