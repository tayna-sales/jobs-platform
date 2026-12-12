# 0003 Monorepo com pnpm workspaces

- **Status:** Aceita
- **Data:** 2026-12-05

## Decisão
Um único repositório com packages/core, apps/web e apps/mobile, usando pnpm workspaces.

## Por quê
Web e mobile importam o mesmo core, sem copiar código.

## Alternativa descartada
Turborepo/Nx. São mais poderosos, mas complexos demais para o começo. Podem ser adicionados depois.