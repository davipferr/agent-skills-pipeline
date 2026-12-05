# Claude funcionário

Eu sou o chefe, o Claude é o meu funcionário. Eu digo **o quê** e **por quê**; ele decide o **como**, executa
tudo, prova que funciona, só me chama quando faz sentido, e **melhora a cada execução**. Ele tem o computador
dele (uma VPS Windows ligada 24 horas, que eu acesso pelo celular), então tempo e repetição não faltam.

Esta pasta é a estrutura que faz isso funcionar em **todas as sessões**, em qualquer pasta.

## De onde veio

- **Confiar no output da IA** (curva de confiança de Lauren Tan): o agente verifica o próprio trabalho, o que
  importa vira regra dura, e cada vez que eu preciso fazer algo à mão isso vira uma regra nova. Foi assim que o
  `position-size` passou a ser feito 100% pela IA, sem eu conhecer o código.
- **O pipeline de trabalho** (a raiz deste repositório): o mesmo método, mas supervisionado, porque no trabalho
  eu preciso aprovar cada passo. Cortou o meu dia de 8 para 4 horas.
- **A pipeline do curso** rodando sozinha na VPS: o Claude pergunta "como prossigo?" quando tem todo o material
  para decidir. A resposta certa é ele decidir e continuar até dar certo.
- **10.000 horas com evolução**: repetir não basta; tem que repetir melhorando. A instrução "toda execução,
  me diga o que melhoraria a próxima" deu mais resultado que a própria filosofia.
- **Onde a memória vale**: a memória automática só vale na pasta onde foi gravada. A filosofia "Como o Claude
  pode fazer isso por mim?" falhou no notebook porque estava gravada na memória de uma pasta. Por isso o
  contrato agora fica no git e é instalado no `CLAUDE.md` global.

## Arquitetura

```
                 ~/.claude/CLAUDE.md  (todas as sessões)
                 └─ bloco "funcionario"  ◄── contrato.md (este repositório, no git)
                          │
     ┌────────────────────┼──────────────────────────┬──────────────────────────┐
     ▼                    ▼                          ▼                          ▼
 trabalho-autonomo    retrospectiva           guardar-aprendizado      livro-para-funcionario
 ordem → "pronto" →   2 lentes: fluxo e       escolhe a camada:        PDF → skill híbrida →
 pesquisa → decide →  autonomia → propostas   memória da pasta,        propostas no contrato
 tenta até dar certo  na regra mais forte     CLAUDE.md do projeto,    e nas skills
 → verifica → relata  → chefe aprova          contrato global, skill
     │                    │                          │                          │
     └──────── cada execução alimenta a próxima ─────┴──── evolucao.md, livros.md
```

| Camada | O que é | Arquivo |
|--------|---------|---------|
| Contrato | Papéis, autonomia, quando escalar, trabalhar até dar certo, melhoria contínua, memória, relatório, limites | [`contrato.md`](contrato.md) |
| Skills | Os procedimentos que o contrato chama | [`skills/`](skills/) |
| Registro | O que mudou na estrutura e por quê | [`evolucao.md`](evolucao.md) |
| Livros | Os livros aplicados e o que cada um mudou | [`livros.md`](livros.md) |
| Projetos | O que é de um projeto só (critérios, foco, estado) | memória da pasta e `CLAUDE.md` de cada projeto |

| Skill | Para quê |
|-------|----------|
| [`trabalho-autonomo`](skills/trabalho-autonomo/SKILL.md) | O ciclo de uma tarefa, da ordem ao relatório, sem parar para perguntar o que o contexto responde |
| [`retrospectiva`](skills/retrospectiva/SKILL.md) | Ao fim de cada execução: o que melhorar no fluxo e o que falta para o Claude fazer 100% sozinho |
| [`guardar-aprendizado`](skills/guardar-aprendizado/SKILL.md) | Grava cada regra na camada certa, para nenhuma regra global ficar presa numa pasta |
| [`livro-para-funcionario`](skills/livro-para-funcionario/SKILL.md) | Um livro comprado vira skill e vira melhoria no contrato |

## Dois modos

- **Autônomo** (padrão, projetos pessoais): o Claude decide e continua até dar certo.
- **Supervisionado** (trabalho): no `CLAUDE.md` do projeto, a linha `funcionario: supervisionado`, ou o bloco do
  `agent-skills-pipeline`, faz valer a `run-pipeline`: ele para antes de implementar e na entrega, e nunca faz
  commit nem PR.

## Instalar e atualizar

Na pasta deste repositório:

```bash
npm run adopt:funcionario
```

Copia as quatro skills para `~/.claude/skills/` e grava o `contrato.md` num bloco marcado do
`~/.claude/CLAUDE.md`. O resto do arquivo não muda; rodar de novo troca só o bloco. Uma skill que já existe
com outro conteúdo só é trocada com `--force`. Para ver o que seria feito sem gravar: `--dry-run`.

Em outra máquina (notebook, nova VPS): `git clone`, `npm install`, `npm run adopt:funcionario`.

## Como a estrutura evolui

1. O Claude trabalha e, ao fim de cada execução, a `retrospectiva` propõe melhorias.
2. Eu aprovo por número. O que muda o jeito de trabalhar vem para esta pasta; o resto vai para o projeto.
3. Um livro novo passa pela `livro-para-funcionario`.
4. Toda mudança aqui entra em [`evolucao.md`](evolucao.md), roda `npm run check` e `npm run adopt:funcionario`.
