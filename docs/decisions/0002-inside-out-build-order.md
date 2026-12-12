# 0002 Ordem do projeto: de dentro para fora, UI por último

- **Status:** Aceita
- **Data:** 2026-12-05

## Decisão
Construir o projeto nesta ordem: 1) core → 2) infraestrutura → 3) API → 4) UI web → 5) UI mobile.

## Por quê
Quando chegar na tela, as regras, o banco e a API já estarão funcionando e testados.

## Alternativa descartada
Começar pela UI. Faria a lógica nascer dentro dos componentes.