# Changelog

Todas as mudanças relevantes do **CARI** são registradas neste arquivo.

O projeto segue [Versionamento Semântico](https://semver.org/lang/pt-BR/) (`MAJOR.MINOR.PATCH`). O histórico SemVer inicia na reescrita **v2** como PWA, logo após a tag legada [`tcc-2023`](https://github.com/lucvs07/CARI/tree/tcc-2023) (versão original em PHP + MySQL).

## [2.2.0] - 2026-11-30

### Adicionado
- **Redefinição de senha por e-mail** ([PR #3](https://github.com/lucvs07/CARI/pull/3)): fluxo completo com `resetPasswordForEmail`, link **"Esqueceu a senha?"** em `app/login/login-form.tsx` e mensagens de validação e retorno em português em `features/cari/messages.ts`.

## [2.1.0] - 2026-11-30

### Adicionado
- **Login nativo por e-mail e senha** ([PR #2](https://github.com/lucvs07/CARI/pull/2)): autenticação com `signInWithPassword` e `signUp` lado a lado com magic link e Google.
- **Cadastro de conta com nome, e-mail e senha** em `app/cadastro/cadastro-form.tsx` e mensagens de erro/feedback em português.

## [2.0.0] - 2026-11-10

### Adicionado
- **Reescrita completa do núcleo do CARI v2 como PWA mobile-first** ([PR #1](https://github.com/lucvs07/CARI/pull/1)): aplicação em Next.js 16, React 19, TypeScript strict, Tailwind CSS 4, shadcn/ui, TanStack Query persistido em IndexedDB, Serwist e Supabase.
- **Banco de dados e regras de segurança** (`supabase/migrations/0001`–`0005`): Row Level Security (RLS) por casa via `is_member`, grants por coluna, regra do último dono, trigger `items_to_list_when_empty` e RPCs `create_household`, `create_invite`, `accept_invite`, `finish_shopping`, `leave_household` e `ping`.
- **Autenticação e onboarding:** login por magic link e Google e fluxo inicial de criação da primeira casa.
- **Tela de Estoque:** ajuste rápido de quantidade (`−/+`), ação **"acabou"** com desfazer, edição de itens e bloqueio preventivo sem rede.
- **Lista de compras em tempo real:** fila offline tolerante a sinal fraco e finalização atômica e idempotente das compras.
- **PWA instalável:** cache da Lista de compras e limpeza automática dos dados locais ao sair ou trocar de conta.
- **Gestão de Casa:** renomear casa, listar membros, gerar convites válidos por 7 dias e sair da casa.
- **Identidade visual preservada:** paleta original, tipografia **Chillax** e mascote **Cari**.
- **Automação e operação:** workflows de CI, aplicação de migrations, keepalive semanal e backup semanal criptografado com `age`.

### Removido
- Código legado do TCC 2023 em PHP + MySQL (preservado intacto na tag [`tcc-2023`](https://github.com/lucvs07/CARI/tree/tcc-2023)).
