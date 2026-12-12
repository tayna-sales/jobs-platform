# Estado do projeto

Leia primeiro a seção Estado atual. Este arquivo guarda só o momento presente: o histórico fica no Git, e as decisões ficam em docs/decisions/.

## Estado atual
- **Etapa:** 1, desenvolvimento do core
- **Última coisa feita:** configuração inicial concluída: monorepo com pnpm workspaces, packages/core com TypeScript 6 e Jest, ESLint + Prettier com a regra de dependência no core, e fim de linha LF.
- **Próximo passo:** primeira regra de negócio do MVP: Uma vaga precisa de título. Apagar o teste temporário packages/core/src/setup.test.ts quando o primeiro teste real existir.

## Pendências
- TypeScript fica na 6.x até o ts-jest aceitar a 7.
- ESLint ficou na 10.16.0 por causa da idade mínima de publicação do pnpm. Atualizar quando for conveniente.

## Dúvidas em aberto
- Nenhuma por enquanto.

## Ideias para depois (fora do MVP)
- Multilinguagem (interface e conteúdo das vagas)
- Teste visual (Storybook + Chromatic)
- GitHub Actions rodando os testes a cada push
- README com diagrama das camadas para portfólio
- Ferramenta de testes do app mobile (Maestro ou Detox)
- Vários logins por empresa (ex.: RH), com permissões diferentes
- Planos de assinatura com limites (ex.: quantidade de vagas abertas por plano)
- Personalização por empresa: logo e cores próprias