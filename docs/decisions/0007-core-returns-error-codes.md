# 0007 Core retorna códigos de erro, não frases

- **Status:** Aceita
- **Data:** 2026-12-05

## Decisão
O core retorna códigos como JOB_CLOSED. O texto exibido para o usuário, em português, é responsabilidade da camada de apresentação.

## Por quê
Separa regra de negócio do texto da tela. Permite mudar uma mensagem, ou adicionar outros idiomas no futuro, sem mexer no core.

## Alternativa descartada
O core retornar mensagens prontas em português. Prenderia as regras a um idioma e a um texto de tela.