# Expo React Native Boilerplate

Boilerplate interno para apps mobile em Expo/React Native, com arquitetura em
camadas, autenticação pronta (mockada), theming light/dark e DX configurada.

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Expo SDK 57 / React Native 0.86 / React 19.2 |
| Navegação | Expo Router (file-based) |
| Theming | @shopify/restyle (light/dark) |
| Estado (client) | Zustand |
| Estado (server) | @tanstack/react-query |
| Formulários | react-hook-form + zod |
| Listas | @shopify/flash-list |
| Storage | expo-secure-store (tokens) + react-native-mmkv (preferências) |
| HTTP | axios |
| Lint/Format | Biome |
| Testes | Jest (jest-expo) + @testing-library/react-native |
| Linguagem | TypeScript (strict) |

## Pré-requisitos

- **Node.js** >= 20
- **pnpm** >= 10 (gerenciador de pacotes padrão — não use npm/yarn)
- **Dev build** (não Expo Go): o projeto usa `react-native-mmkv`, que exige
  build nativo. Rode com `npx expo run:ios` / `npx expo run:android` ou gere um
  dev build via EAS. O Expo Go **não** funciona por causa dos módulos nativos.

## Instalação

```bash
pnpm install
cp .env.example .env   # ajuste as variáveis se necessário
```

## Como rodar

```bash
pnpm start        # dev server (Metro)
pnpm ios          # build + iOS
pnpm android      # build + Android
pnpm web          # web
```

Por padrão `EXPO_PUBLIC_API_MOCKED=true`: a autenticação e a lista usam dados
mockados. Faça login com **qualquer e-mail válido + senha de 6 ou mais caracteres**.

## Arquitetura

Estrutura em camadas com dependências unidirecionais:

```
app/                # Rotas (Expo Router)
  (auth)/           #   Fluxo público (sign-in)
  (app)/            #   Fluxo protegido (guard de sessão)
    (tabs)/         #     Tabs: Início / Lista / Ajustes
src/
  core/             # Infraestrutura: api, auth, theme, storage, config
  entities/         # Domínio: service + mapper + types (ex.: post)
  features/         # Telas self-contained: auth, home, list, settings
  shared/           # Componentes e utils reutilizáveis
```

### Camadas de `src/`

| Camada | Responsabilidade |
|---|---|
| `core/` | Infraestrutura transversal, sem regra de negócio. Subdividida em: |
| `core/api` | Cliente axios + interceptors (Bearer + refresh), endpoints e `unwrap`. |
| `core/auth` | Sessão: store (Zustand), service (mock), provider, `token.service` (secure-store), `useAuth`. |
| `core/theme` | Design tokens do Restyle, temas light/dark, `ThemeProvider` e store de preferência. |
| `core/storage` | Wrappers de persistência: `secure-store` (tokens) e `mmkv` (preferências). |
| `core/config` | Variáveis de ambiente tipadas e validadas (zod). |
| `entities/` | Domínio: acesso a dados de um recurso (`service`), mapeamento DTO→modelo (`mapper`) e tipos. Ex.: `post`. |
| `features/` | Telas self-contained e sua lógica de UI (components, hooks, types). Ex.: `auth`, `home`, `list`, `settings`. |
| `shared/` | Componentes de UI e utils reutilizáveis, sem regra de negócio (Button, Input, EmptyState, etc.). |

**Regra de dependência:**
`app → features → (entities | shared | core)`;
`entities → core`; `shared → core/theme`.
O `core` **nunca** importa de `features`.

### Fluxo de autenticação

1. No boot, o `AuthProvider` hidrata a sessão a partir do token no secure-store.
2. `app/index.tsx` redireciona: com sessão → `(app)`, sem sessão → `(auth)/sign-in`.
3. `app/(app)/_layout.tsx` protege as rotas privadas (guard de deep-link).
4. O interceptor de auth injeta `Authorization: Bearer <token>`; o interceptor de
   refresh renova o token em 401 (com deduplicação de requisições concorrentes) e
   faz logout se o refresh falhar.

## Como estender

### Nova feature
1. Crie `src/features/<nome>/` com a tela (`<Nome>Screen.tsx`) e hooks.
2. Crie a rota em `app/(app)/(tabs)/<nome>/index.tsx` reexportando a tela.
3. Adicione a `Tabs.Screen` em `app/(app)/(tabs)/_layout.tsx`.

### Nova entity
1. Crie `src/entities/<nome>/` com `<nome>.service.ts`, `<nome>.mapper.ts`,
   `<nome>.types.ts` e `index.ts`.
2. Consuma via React Query num hook da feature (ver `src/features/list/hooks/usePosts.ts`).

### Plugar um backend real
1. Defina `EXPO_PUBLIC_API_MOCKED=false` no `.env`.
2. Ajuste `EXPO_PUBLIC_API_BASE_URL`.
3. Confira `src/core/api/endpoints.ts` e os `*.service.ts` (troque as chamadas
   mockadas pelas reais — os interceptors de auth Bearer e refresh já estão prontos).

### Tema
- Tokens em `src/core/theme/base-theme.ts` (overrides dark em `dark-theme.ts`).
- Use `Box`, `Text` e `useTheme()` de `@/src/core/theme`.
- A preferência light/dark/sistema é persistida (MMKV) e alternada na tela de Ajustes.

## Qualidade

- **Testes:** Jest + React Native Testing Library configurados (sem testes de
  exemplo ainda). `pnpm test`.
- **Pre-commit:** Husky roda o Biome (via lint-staged) nos arquivos alterados.
- **CI:** GitHub Actions roda `typecheck`, `lint` e `test` em cada push/PR.

## Scripts

| Script | Ação |
|---|---|
| `pnpm start` | Expo dev server |
| `pnpm ios` / `pnpm android` / `pnpm web` | Rodar por plataforma |
| `pnpm lint` | Biome check |
| `pnpm format` | Biome check --write |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm test` | Jest |
