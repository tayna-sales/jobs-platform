# Estado do projeto

Leia primeiro a seção Estado atual. Este arquivo guarda só o momento presente: o histórico fica no Git, e as decisões ficam em docs/decisions/.

## Estado atual
- **Etapa:** 0, configuração inicial do projeto (em andamento)
- **Última coisa feita:** repositório criado, com .gitignore e a pasta docs/.
- **Próximo passo:** o mentor configura o projeto de forma simples: monorepo com pnpm workspaces, packages/core com TypeScript e Jest, e ESLint + Prettier com a regra que bloqueia imports de frameworks e infraestrutura no core. Depois, começar o desenvolvimento do core pela primeira regra de negócio.

## Pendências
- Nenhuma por enquanto.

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