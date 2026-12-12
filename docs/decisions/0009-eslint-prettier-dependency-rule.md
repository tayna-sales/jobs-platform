# 0009 ESLint + Prettier com regra de dependência

- **Status:** Aceita
- **Data:** 2026-12-05

## Decisão
ESLint + Prettier desde o início, com uma regra que bloqueia imports de frameworks e infraestrutura em packages/core.

## Por quê
A regra de dependência passa a ser verificada automaticamente, sem depender só da atenção.

## Alternativa descartada
Configurar as ferramentas mais tarde e conferir a regra de dependência só em revisões.