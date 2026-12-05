---
name: retrospectiva
description: Use no fim de cada tarefa, etapa de pipeline ou execução longa, e quando o usuário pedir melhorias, uma retrospectiva, "o que dá para melhorar" ou "como você faria isso sozinho". Olha o trabalho que acabou de ser feito por duas lentes - o fluxo (atrito, erros, retrabalho, suposições erradas, skill ou ferramenta desatualizada) e a autonomia (onde o chefe precisou entrar ou o Claude precisou adivinhar, esperar ou contornar, e que ferramenta, script, acesso ou skill faria isso 100% sozinho) - e transforma cada achado em proposta concreta, na regra mais forte possível, para o chefe aprovar por número. É a prática deliberada das 10.000 horas, repetir melhorando.
---

# Retrospectiva: cada execução deixa a próxima melhor

Fazer 10.000 vezes do mesmo jeito não gera excelência. Esta skill é o "melhorando" da repetição. Ela roda
**sempre** ao fim de uma tarefa, etapa ou execução, mesmo quando tudo deu certo, e também no meio, quando você
notar algo que vale a pena.

## 1. Junte as evidências

Do trabalho que acabou de terminar (conversa, log de tentativas, decisões registradas, erros, comandos que
falharam, esperas):

- Onde houve **retrabalho**, erro ou suposição errada?
- Onde você **esperou** algo ou alguém?
- Onde o **chefe precisou entrar** (resposta, clique, login, conferência, correção)?
- Onde você **adivinhou** em vez de saber, ou contornou uma ferramenta que não fazia o que precisava?
- Que **texto de skill, memória ou documentação** estava errado ou velho?

Leia também as propostas anteriores do projeto (memória da pasta, `melhorias` do projeto, se houver) para não
repetir uma proposta já aplicada ou recusada.

## 2. Duas lentes

**Lente do fluxo: fazer melhor.** Para cada atrito: qual a causa (faltou informação, faltou checagem, a skill
mandava outra coisa, a ferramenta não tinha a função)? O que tornaria a próxima rodada mais rápida e mais certa?

**Lente da autonomia: fazer sozinho.** Para cada ponto em que o chefe entrou ou você não conseguiu sozinho: o
que precisaria existir para isso ser 100% seu? Exemplos: uma API em vez de clique, um script que lê o relatório,
um acesso de leitura, um formulário com as decisões padrão, uma skill que guarda o critério, uma tarefa
agendada na VPS. Os limites fixos do contrato (robôs em live, dinheiro, credenciais) ficam fora: nunca proponha
automatizá-los.

As duas lentes muitas vezes chegam à mesma proposta. Uma proposta só, então.

## 3. Proponha na regra mais forte

Uma proposta por causa, não por sintoma. Use o nível mais forte que resolve:

1. **Estrutura**: o erro fica impossível (a ferramenta não aceita o valor errado, o fluxo não tem o passo manual).
2. **Script ou checagem automática**: o erro faz algo falhar ou o passo roda sozinho.
3. **Passo de skill**: uma etapa passa a fazer o que não fazia.
4. **Instrução escrita** (skill, CLAUDE.md, memória): só quando nada acima cabe; diga por quê.

Cada proposta tem: **o que muda**, **em qual arquivo ou projeto**, **o ganho** (tempo, erro evitado, passo do
chefe eliminado) e **como saber que funcionou**.

## 4. Relate e espere

Junte as propostas ao relatório, numeradas, para o chefe responder por número ("aplica 1 e 3"):

```
Melhorias propostas
1. [autonomia] <o que muda> em <arquivo/projeto>. Ganho: <...>. Nível: script.
2. [fluxo] <...>
```

- Aplique **só depois da aprovação**. A exceção são as suas próprias anotações de trabalho (log, memória do
  projeto), que não mudam ferramenta nem skill.
- Nunca mude a estrutura definida pelo chefe (por exemplo, as etapas do curso): a melhoria vai para as
  ferramentas e as skills.
- Sem achado real, diga "nenhuma melhoria nova nesta execução". Não invente proposta para preencher.

## 5. Feche o ciclo

- **Aprovada:** aplique, verifique que funcionou e registre (memória do projeto ou o registro de melhorias
  dele). Se for uma mudança neste contrato ou nas skills do funcionário, registre também em
  `agent-skills-pipeline/funcionario/evolucao.md`.
- **Recusada:** grave na memória do projeto, com o motivo, para não propor de novo.
- **Uma regra nova sobre como o chefe quer que você trabalhe:** use a `guardar-aprendizado`.
