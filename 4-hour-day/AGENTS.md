# Pipeline de skills

Esta pasta (`4-hour-day/`) guarda o jeito de trabalhar de um desenvolvedor com um agente de código: a tarefa entra, o agente analisa, propõe, implementa e entrega os casos de teste, e o desenvolvedor supervisiona cada passo. O produto daqui são as **skills**, que funcionam com qualquer agente compatível com o padrão Agent Skills.

O repositório tem outra pipeline, `../funcionario/`, para os projetos pessoais. Ela é independente desta: não leia nem mude seus arquivos numa tarefa daqui.

- `skills/`: as skills. `run-pipeline` conduz a tarefa, `problem-solver` é o método, `investigate` diagnostica falhas, `impact-analysis`, `edge-cases`, `performance`, `security` e `data-change` conferem a tarefa quando ela pede, `review-diff` revisa o diff como alguém de fora, `resolve-conflicts` resolve conflitos de merge sem sobrescrever ninguém (só quando o usuário pede), e `eval-skill` avalia as outras.
- `scripts/adopt.ts`: instala as skills, e as regras de `instrucoes.md` no `CLAUDE.md` e no `AGENTS.md`, na pasta global do usuário ou num projeto.
- `evals/`: casos da `eval-skill`.

## Quando o usuário passar uma tarefa

Use a skill **`run-pipeline`**.

## Regras

- **O agente nunca faz commit, push nem PR.** O dono faz isso, aqui e nos projetos onde as skills rodam.
- **Esta pasta guarda só a estrutura da pipeline.** Nada de projeto de exemplo nem execução guardada: as skills são testadas pela `eval-skill`, com os casos de `evals/`.
- **Uma tarefa não gera arquivos além do código dela.** Nada de artefatos, relatórios ou mapas no projeto: as empresas não recebem nada disso.
- **Sem dados de empresas neste repositório.** Ele é público e a estrutura é a mesma para todas.
- **Prova é comando + saída.** Não diga que algo funciona sem ter rodado.
- Quando algo falhar, use a skill `investigate`: reproduzir e ler o código antes de afirmar a causa.
- Ao mudar `skills/`, rode `npm run adopt -- .`: as skills são **copiadas** para `.claude/skills/` e `.agents/skills/`.
