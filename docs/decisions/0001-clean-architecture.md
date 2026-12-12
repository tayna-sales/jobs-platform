# 0001 Clean Architecture

- **Status:** Aceita
- **Data:** 2026-12-05

## Decisão
Organizar o projeto em camadas: Entities → Use Cases → Adaptadores/API → Infraestrutura/Frameworks.

## Por quê
As regras de negócio ficam separadas da tela e do banco. Assim dá para testá-las sozinhas e reaproveitá-las na web e no app.

## Alternativa descartada
Colocar a lógica direto nos componentes e nas rotas do Next.js. É mais rápido no começo, mas mistura tudo e dificulta os testes.