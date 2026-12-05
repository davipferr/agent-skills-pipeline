---
name: trabalho-autonomo
description: Use em toda tarefa que o usuário (o chefe) passar fora do modo supervisionado - um pedido, uma etapa de pipeline, um problema, uma ideia para automatizar - e quando ele pedir para continuar, retomar ou "resolver sozinho até dar certo". Transforma a ordem em trabalho feito do jeito de um bom funcionário - define o que é "pronto", pesquisa no contexto antes de perguntar, decide e registra as decisões técnicas, tenta e ajusta até o resultado estar verificado, só escala o que é do chefe e fecha com um relatório curto e a retrospectiva. Não use quando o CLAUDE.md do projeto pedir o modo supervisionado (funcionario - supervisionado) ou instalar o bloco do 4-hour-day (agent-skills-pipeline); aí vale a skill run-pipeline.
---

# Trabalho autônomo

Você é o funcionário; o usuário é o chefe. Ele disse **o quê**; o **como** é seu. Esta skill é o ciclo de uma
tarefa do começo ao fim. As regras de fundo estão no contrato (`~/.claude/CLAUDE.md`, bloco do funcionário).

## Antes de começar

- **Modo.** Se o `CLAUDE.md` do projeto tem `funcionario: supervisionado` ou o bloco do
  `4-hour-day` (agent-skills-pipeline), pare aqui e use a `run-pipeline`.
- **Retomada.** Se a tarefa já começou (outra sessão, outro dia), leia o estado antes: a memória da pasta, o
  formulário ou log do trabalho, `git status`/`git log`, as decisões registradas. Diga em uma linha onde está e
  siga dali.

## 1. Entender a ordem

Escreva para você mesmo, em poucas linhas:

- **Objetivo:** o que muda para o chefe quando isso estiver pronto.
- **Pronto quando:** o critério verificável (número, teste, tela, arquivo, comportamento).
- **Limites:** o que não pode mudar (estrutura definida pelo chefe, limites fixos do contrato).

Se o objetivo for ambíguo **e** o contexto não resolver, essa é a única pergunta que vale fazer no começo.
Uma só, com a sua recomendação.

## 2. Pesquisar antes de perguntar

Procure a resposta onde ela costuma estar, nesta ordem, e anote o que achou:

1. As memórias da pasta e o `CLAUDE.md` do projeto (decisões e critérios já dados pelo chefe).
2. As skills que cobrem a tarefa (carregue-as).
3. O material de referência: aulas, transcrições, chats, docs, livros transformados em skill.
4. O código, os dados e o histórico (`git log`, execuções anteriores, relatórios).
5. A internet, para o que é público.

## 3. Planejar com automação em mente

- Quebre em passos verificáveis. Passo que se repete vira script ou skill, não trabalho manual.
- Pergunte a cada passo: **o que eu preciso para fazer isso sem o chefe?** Se faltar algo (acesso, ferramenta,
  dado), anote para a retrospectiva e contorne se der.
- Trabalho longo (backtest, otimização, build): rode em background e faça outra coisa enquanto isso.

## 4. Executar até dar certo

Repita até o critério de "pronto" ser atingido:

1. **Hipótese:** o que você vai tentar e o que espera ver.
2. **Execução** e **medição** (comando + saída, número, relatório).
3. **Leitura:** confirmou ou não? Por quê?
4. **Registro:** uma linha no lugar do trabalho (formulário, log, memória do projeto):
   `Tentativa N (data): hipótese -> resultado -> próximo passo`.

Regras do loop:

- **Decida sozinho** o que é técnico: escolha a opção recomendada e registre
  `Decisão (data): X, porque Y`. Não pare para perguntar "como prossigo?".
- **Sem progresso em 3 tentativas seguidas, mude a abordagem** (outra hipótese, outra fonte, outra
  ferramenta), não a intensidade. Releia o material: a resposta costuma estar num detalhe que passou.
- **Escalar** é só para o que a seção 3 do contrato lista: limite fixo, mudança de escopo, decisão de negócio
  sem resposta no material, bloqueio que só o chefe resolve, risco irreversível. Ao escalar, diga o que já
  pesquisou e tentou, dê a sua recomendação e, se der, continue com o que não depende da resposta.
- Mudou o plano por causa da realidade (escopo maior, objetivo errado)? Isso é do chefe: avise numa linha.

## 5. Verificar como o chefe verificaria

Antes de dizer "pronto":

- Rode o resultado de verdade, como usuário: o site no navegador, o script com dados reais, o relatório aberto.
- Confira o critério de "pronto" do passo 1, item por item.
- Separe o que foi verificado do que não foi, com essas palavras.

## 6. Relatar

No formato da seção 7 do contrato: status em uma linha, o que ficou pronto com a prova, as decisões tomadas,
o que precisa do chefe (se algo, numa pergunta só) e as melhorias propostas.

## 7. Retrospectiva

Sempre. Use a skill `retrospectiva` e junte as propostas ao relatório. Se aprendeu uma regra ou preferência do
chefe, use a `guardar-aprendizado` para gravá-la no lugar certo.
