# Escopo do MVP

O mapa da primeira versão. Cada regra de negócio vira um teste no core, e cada caso de uso vira um Use Case. Regra nova entra aqui antes de virar código.

## Casos de uso
1. Empresa cria uma vaga.
2. Candidato se candidata a uma vaga.
3. Empresa vê as candidaturas de uma vaga.

## Regras de negócio
- Uma vaga precisa de título.
- Só vagas abertas aceitam candidaturas.
- Um candidato não pode se candidatar duas vezes à mesma vaga.
- Uma empresa só vê as candidaturas das próprias vagas.

## Entidades
Os nomes seguem o glossário (docs/glossary.md).
- Vaga (Job)
- Empresa (Company)
- Candidato (Candidate)
- Candidatura (Application)