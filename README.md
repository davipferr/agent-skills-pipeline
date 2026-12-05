# agent-skills-pipeline

O meu jeito de trabalhar com agentes de IA, em duas pipelines independentes. Cada uma tem a própria pasta,
as próprias instruções (`AGENTS.md` e `CLAUDE.md`), o próprio instalador e os próprios testes.

| Pasta | Para quê | Quem decide | Instalar |
|-------|----------|-------------|----------|
| [`4-hour-day/`](4-hour-day/README.md) | O trabalho na empresa: fazer em 4 horas o que levava 8, entregando tarefas sem quebrar o código e sem regressão | Eu supervisiono cada passo; o agente para antes de implementar e na entrega e nunca faz commit | `cd 4-hour-day && npm install && npm run adopt` |
| [`funcionario/`](funcionario/README.md) | Os projetos pessoais: eu sou o chefe e o Claude é o meu funcionário, trabalhando sozinho até dar certo e melhorando a cada execução | O Claude decide o como; eu aprovo escopo, o que é irreversível e as mudanças na estrutura | `cd funcionario && npm install && npm run adopt` |

As duas convivem na mesma máquina: o `CLAUDE.md` de um projeto de trabalho com a linha
`funcionario: supervisionado` (ou com o bloco do `4-hour-day`) faz valer a pipeline supervisionada ali.

Abra o agente dentro da pasta da pipeline que vai mudar. A raiz não tem `AGENTS.md` nem `CLAUDE.md` de
propósito: instruções da raiz seriam carregadas nas duas pastas e misturariam as pipelines.
