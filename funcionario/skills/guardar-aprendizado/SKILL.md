---
name: guardar-aprendizado
description: Use antes de gravar qualquer regra, preferência, correção, critério ou lição que o usuário (o chefe) deu ou que uma retrospectiva aprovou - "lembre disso", "a partir de agora", "sempre faça", "nunca mais", ou uma correção do jeito de trabalhar. Decide a camada certa (memória da pasta, CLAUDE.md do projeto, contrato global do funcionário no agent-skills-pipeline, ou skill) pelo alcance que a regra precisa ter, para que uma regra global nunca fique presa na memória de uma pasta e suma nas outras sessões.
---

# Guardar o aprendizado no lugar certo

A memória automática só é lida nas sessões abertas na pasta onde foi gravada. Uma regra sobre o jeito de
trabalhar, gravada na pasta errada, simplesmente não existe nas outras sessões. Esta skill escolhe onde cada
coisa vai.

## As camadas

| Camada | Arquivo | Quem lê |
|--------|---------|---------|
| Memória da pasta | `~/.claude/projects/<pasta>/memory/*.md` + `MEMORY.md` | só sessões abertas naquela pasta |
| CLAUDE.md do projeto | `<pasta>/CLAUDE.md` | aquela pasta e subpastas, e outros agentes no repositório |
| CLAUDE.md global | `~/.claude/CLAUDE.md` | todas as sessões |
| Contrato do funcionário | `agent-skills-pipeline/funcionario/contrato.md`, instalado num bloco do CLAUDE.md global | todas as sessões, versionado no git |
| Skill | `~/.claude/skills/<nome>/` (global) ou `<pasta>/.claude/skills/` | quem a carregar, quando a descrição bate |

O CLAUDE.md global e o do projeto se somam. Se conflitarem, o do projeto vence, porque é mais específico.

## Decidir

Pergunte, nesta ordem:

1. **É sobre como o chefe quer que eu trabalhe, em qualquer lugar?** (autonomia, quando perguntar, formato de
   relatório, melhoria contínua, limites) → **contrato do funcionário**. Proponha a mudança no
   `funcionario/contrato.md` (ou numa skill do funcionário), espere a aprovação, aplique, registre em
   `funcionario/evolucao.md`, rode `npm run check` e `npm run adopt` na pasta `funcionario/` e, se o chefe pedir, faça o commit.
2. **É um procedimento que se repete, com passos?** → **skill** (nova ou existente). Skill de livro segue a
   `hybrid-book-skill`.
3. **É sobre um projeto, e outros agentes ou colaboradores também precisam saber?** → **CLAUDE.md do
   projeto**.
4. **É um fato, critério, decisão ou estado de um projeto** (um número, um símbolo em foco, onde fica um
   recurso, o que foi testado)? → **memória da pasta** daquele projeto.
5. **Vale para todas as sessões mas não é sobre o jeito de trabalhar** (um caminho, uma ferramenta da
   máquina)? → **CLAUDE.md global**, fora do bloco do funcionário.

Na dúvida entre duas camadas, escolha a de alcance maior **e** avise o chefe numa linha.

## Regras

- Uma regra global **nunca** fica só na memória de uma pasta. Se encontrar uma assim, proponha subir.
- Não duplique: antes de gravar, procure se a regra já existe em outra camada. Se existir, atualize lá.
- O bloco do funcionário no `~/.claude/CLAUDE.md` é gerado pelo `adopt`: não o edite à mão; mude o
  `funcionario/contrato.md` e reinstale.
- Grave o **porquê** junto com a regra (o que aconteceu, a frase do chefe): sem ele, a regra vira dogma e é
  aplicada errado.
- Datas sempre absolutas (2026-12-05), nunca "ontem".
