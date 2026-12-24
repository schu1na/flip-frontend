# Contexto Atual — Flip Backend

## Decisões Arquiteturais

- Banco de dados local roda em PostgreSQL via `podman compose up -d`.
- Criação de tabelas via Hibernate (`ddl-auto: update`) na fase v0.1 (sem Flyway por enquanto).
- Valores monetários devem usar `BigDecimal` e Enums devem usar `EnumType.STRING`.

## Estado Atual

- [x] Issue #1: Setup local com Podman Compose, Spring Profiles (`dev`) e dependências base no `pom.xml`.
- [ ] Issue #2: Modelar entidades JPA, Enums e repositórios base.
