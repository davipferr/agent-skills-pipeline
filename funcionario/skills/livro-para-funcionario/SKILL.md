---
name: livro-para-funcionario
description: Use quando o usuário (o chefe) passar um livro, PDF ou artigo para melhorar o jeito de o Claude trabalhar como funcionário - gestão, delegação, autonomia, tomada de decisão, prática deliberada, hábitos, qualidade, produtividade, sistemas - ou pedir para "aplicar o livro na estrutura do funcionário". Faz a skill do livro no formato hybrid-book-skill e depois transforma o que o livro ensina em propostas concretas de mudança no contrato e nas skills do funcionário (agent-skills-pipeline/funcionario), para o chefe aprovar. Não para livros de domínio (trading, programação) que não mudam o jeito de trabalhar - esses só viram skill com a hybrid-book-skill.
---

# Livro para o funcionário

O chefe compra o livro e passa o PDF. O livro melhora a estrutura de duas formas: vira uma skill consultável
e muda o jeito de trabalhar.

## 1. A skill do livro

Use a skill `hybrid-book-skill` e siga o formato dela até o fim (SKILL.md destilado, script `_calc.py`,
`references/` e `references/source/` com o fallback). Instale a skill na pasta global
(`~/.claude/skills/<nome>/`), para valer em todas as sessões.

## 2. Ler o livro pelas lentes do funcionário

Procure o que o livro diz sobre cada parte do contrato (`funcionario/contrato.md`):

| Parte do contrato | Pergunta ao livro |
|-------------------|-------------------|
| Papéis e autonomia (1, 2) | O que o chefe deve delegar? Como um bom funcionário assume o "como"? |
| Quando falar com o chefe (3) | O que deve subir, e o que o funcionário resolve sozinho? |
| Trabalhar até dar certo (4) | Como definir "pronto", iterar, lidar com bloqueio, verificar? |
| Melhoria contínua (5) | Como praticar deliberadamente, aprender com o erro, medir progresso? |
| Memória (6) | Como registrar decisões e conhecimento para não se perder? |
| Relatório (7) | O que um bom relatório de status tem? |

Anote cada ideia com a página do PDF. Ideia que não muda nada no comportamento fica de fora.

## 3. Propor

Para cada ideia que muda o comportamento, uma proposta:

- **O que o livro diz** (com página).
- **O que muda**: o arquivo (`contrato.md` ou uma skill do funcionário) e o texto novo.
- **Por que é melhor** que o atual, com um exemplo de uma tarefa real que teria ido diferente.
- **Conflito**: se contradiz o contrato atual ou outro livro já aplicado, diga qual e recomende um lado.

Prefira mudar uma skill ou acrescentar um passo a acrescentar frases ao contrato: o contrato é carregado em
toda sessão e deve ficar enxuto no tamanho, não na estrutura. Mostre as propostas numeradas e **espere a
aprovação**.

## 4. Aplicar e registrar

1. Aplique o que foi aprovado em `funcionario/`.
2. Registre o livro em `funcionario/livros.md` e cada mudança em `funcionario/evolucao.md`.
3. Rode `npm run check` e `npm run adopt:funcionario` no `agent-skills-pipeline`.
4. Commit e push só se o chefe pedir.
