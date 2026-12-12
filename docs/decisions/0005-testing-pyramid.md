# 0005 Estratégia de testes (pirâmide)

- **Status:** Aceita
- **Data:** 2026-12-05

## Decisão
Muitos testes unitários, alguns de componente e poucos E2E.
- core: unitários com Jest, usando implementações falsas dos contratos (sem Supabase, sem internet).
- Infraestrutura e API: integração com Jest.
- UI web: componente com Jest + React Testing Library; E2E com Cypress só nos fluxos do MVP.

## Por quê
Testes unitários são rápidos e mostram exatamente onde está o erro. E2E é lento e frágil, então fica só para o essencial. O Jest já vem configurado no Expo, então é a mesma ferramenta em todo o projeto.

## Alternativa descartada
- Vitest: mais rápido, mas o mobile usaria Jest de qualquer jeito.
- Playwright: forte, mas a diferença não importa aqui.
- Teste visual agora: alarme falso enquanto o layout muda.