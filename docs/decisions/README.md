# Registro de decisões (ADRs)

Cada decisão importante do projeto fica em um arquivo próprio, no formato ADR (Architecture Decision Record). Decisões não são apagadas: quando uma muda, a antiga recebe o status "Substituída por NNNN" e uma nova é criada.

## Índice

| Nº | Decisão | Status |
|----|---------|--------|
| [0001](0001-clean-architecture.md) | Clean Architecture | Aceita |
| [0002](0002-inside-out-build-order.md) | Ordem do projeto: de dentro para fora, UI por último | Aceita |
| [0003](0003-pnpm-workspaces-monorepo.md) | Monorepo com pnpm workspaces | Aceita |
| [0004](0004-typescript-everywhere.md) | TypeScript em todo o projeto | Aceita |
| [0005](0005-testing-pyramid.md) | Estratégia de testes (pirâmide) | Aceita |
| [0006](0006-code-and-ui-language.md) | Idioma do código, da documentação e da interface | Aceita |
| [0007](0007-core-returns-error-codes.md) | Core retorna códigos de erro, não frases | Aceita |
| [0008](0008-conventional-commits.md) | Conventional Commits | Aceita |
| [0009](0009-eslint-prettier-dependency-rule.md) | ESLint + Prettier com regra de dependência | Aceita |

## Modelo para novas decisões

Nome do arquivo: `NNNN-titulo-curto-em-ingles.md`, com o próximo número livre.

```markdown
# NNNN Título

- **Status:** Aceita
- **Data:** AAAA-MM-DD

## Decisão

## Por quê

## Alternativa descartada
```

Seções opcionais, quando fizer sentido: `## Cuidado` e `## Revisitar`.