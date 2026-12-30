# Contexto Atual — Flip Frontend

## Decisões Arquiteturais

### Stack e Estilização

- **Stack:** Angular 22.2, TypeScript 6, Vitest 5 e Prettier.
- **UI e Ícones:** **Bootstrap 5.3 com SCSS** (permitindo customização de tema via variáveis do Bootstrap) + **Bootstrap Icons** (`bootstrap-icons`).
- **Responsividade:** foco em funcionar bem tanto em desktop quanto em dispositivos móveis.

### Padrões Angular e Estrutura de Pastas

- **Angular moderno desde o dia 1:** componentes `standalone`, `Signals` para estado reativo, nova sintaxe de template (`@if`, `@for`), injeção via `inject()`, `HttpClient` com `provideHttpClient()` e interceptors funcionais.
- **Estrutura de pastas:**
  - `core/`: recursos globais e únicos da aplicação (layout navbar/sidebar, interceptors HTTP, guards/auth na v0.2, serviços globais).
  - `shared/`: componentes reutilizáveis sem regra de negócio, pipes, diretivas e modelos compartilhados.
  - `features/`: funcionalidades isoladas por domínio (`contas/`, `transacoes/`, `tags/`, `dashboard/`), agrupando componentes, services e interfaces/DTOs próprios.
- **Integração com o backend:** consome a API REST do `flip-backend` (`http://localhost:8080` em `dev`), trabalhando com IDs `UUID` (`string` no TS), datas ISO 8601 (`OffsetDateTime` -> exibidas no fuso local do navegador) e respostas de erro padronizadas (`ProblemDetail`).

### Escopo da v0.1

- Sem tela de login na v0.1 (backend opera com usuário padrão em `dev`; autenticação JWT entra na v0.2).
- Cartão de crédito exibido como conta simples na v0.1; fatura detalhada e recorrências entram em versões seguintes.
- Padrão de issues no GitHub: prefixo no título (`[Feat]`, `[Fix]`, `[Chore]`) e labels combinando tipo (`feat`, `fix`, `chore`) + contexto (`frontend`, `infra`, `docs`).

## Estado Atual

- [x] Repositório inicializado com Angular CLI.
- [x] Issue #1: Configurar estrutura inicial (`core/shared/features`), SCSS, Bootstrap Icons, `HttpClient` e layout base.
- [ ] Issue #2: Criar tela de listagem e cadastro de Contas.
- [ ] Issue #3: Criar tela de lançamento e listagem de Transações com filtros.
