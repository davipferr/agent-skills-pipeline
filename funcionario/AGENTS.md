# Claude funcionário

Esta pasta (`funcionario/`) guarda a estrutura em que o Claude é o funcionário do usuário (o chefe) nos projetos pessoais: ele decide o como, executa tudo, prova que funciona, só chama o chefe quando faz sentido e melhora a cada execução. Ela vale em todas as sessões porque é instalada no `~/.claude/` do usuário.

O repositório tem outra pipeline, `../4-hour-day/`, a do trabalho, supervisionada. Ela é independente desta: não leia nem mude seus arquivos numa tarefa daqui.

- `contrato.md`: o contrato de trabalho. O `adopt` o grava num bloco marcado do `~/.claude/CLAUDE.md`.
- `skills/`: as skills do funcionário (`trabalho-autonomo`, `retrospectiva`, `guardar-aprendizado`), copiadas para `~/.claude/skills/`.
- `evolucao.md`: uma linha por mudança no contrato ou nas skills, com a origem e o porquê.
- `scripts/adopt.ts`: o instalador. `test/`: os testes do contrato, das skills e do instalador.

## Mudar a estrutura

1. **Só com a aprovação do chefe.** O contrato é dele; o Claude propõe (pela `retrospectiva` ou pela `guardar-aprendizado`) e espera o "sim".
2. Registre a mudança em `evolucao.md`.
3. Rode `npm run check` e, se passar, `npm run adopt` para instalar a versão nova.
4. Commit e push só quando o chefe pedir.

## Regras

- **O contrato é carregado em toda sessão.** Cada frase nele custa contexto em todo lugar: prefira um passo numa skill a uma frase nova no contrato. Enxuto no tamanho, não na estrutura.
- **Sem dados privados.** O repositório é público: nada de IPs, chaves, contas, nomes de pessoas ou dados de corretora. O que é de um projeto fica na memória ou no `CLAUDE.md` daquele projeto.
- **Não edite o bloco no `~/.claude/CLAUDE.md` à mão.** Mude o `contrato.md` e rode o `adopt`.
- **Prova é comando + saída.**
