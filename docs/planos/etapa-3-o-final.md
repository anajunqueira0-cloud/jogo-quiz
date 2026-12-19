# Plano da etapa 3: o final da partida

Aprovado pela Ana em 19/12/2026. As regras do app estão em `docs/PRD.md`, que vale mais do que este plano se os dois divergirem.

## Contexto
Hoje a partida acaba com os pontos na TV e "Joga de novo". Falta o que faz o jogador voltar: o título engraçado e o recorde para superar. Com isso a tarefa principal do PRD passa a funcionar inteira.

**Atenção antes de construir:** o registro da etapa 2 ainda não está na versão principal. Ele está no [PR 5](https://github.com/anajunqueira0-cloud/jogo-quiz/pull/5), só de documentos, esperando o merge da Ana. O melhor é aprovar o PR 5 antes, para a branch da etapa 3 nascer limpa.

## Objetivo
Terminar a partida e ver pontos, título e recorde. Fechar o jogo, abrir de novo e o recorde continuar lá.

## Decisões aprovadas pela Ana
1. **A tela do fim usa só peças que já existem.** O visual aprovado não muda.

```
      Decifra rápido
     Roubou a cena          <- título, no lugar de "Fim da partida"
   ┌──────────────────┐
   │   TV:  56 pontos │
   └──────────────────┘
   [ Recorde para superar: 70 ]   <- etiqueta
   [      Joga de novo        ]
```

2. **Só duas mensagens de recorde**, para a etiqueta ficar clara de relance:
   - Passou do recorde: **"Novo recorde!"**
   - Não passou, ou empatou: **"Recorde para superar: 70"**
   - A primeira partida com 1 ponto ou mais já conta como novo recorde.
   - Exceção: com o recorde em 92, o máximo, a frase é **"Recorde máximo: 92"**, porque não há como superar.
3. **A TV comemora no novo recorde**, com a pose de acerto e a etiqueta verde. Nos outros casos fica neutra. Não precisa de desenho novo.
4. **O recorde desta etapa é o de "tudo misturado".** A partida já mistura filmes, jogos e séries. Na etapa 4 entram os outros três e este continua.

## Critérios de aceite
1. O fim mostra os pontos, o título e a linha do recorde, com o nome do jogo e "Joga de novo".
2. O título segue as faixas do PRD: 0 a 9 "Dormiu no trailer", 10 a 24 "Figurante sem fala", 25 a 44 "Coadjuvante carismático", 45 a 69 "Roubou a cena", 70 a 92 "Oscar de viciado em tela".
3. O recorde só muda quando a pontuação é maior que ele. Empate e pontuação menor não mexem.
4. As mensagens e a pose seguem as decisões 2 e 3.
5. Fechar o jogo e abrir de novo mantém o recorde. Sair no meio da partida não muda o recorde.
6. No celular fica guardado só o número do recorde. Nada de nome, data ou histórico, e nada vai para a internet.
7. Se o navegador não deixar guardar (aba anônima, por exemplo), o jogo funciona igual e o recorde vale até fechar.
8. "Joga de novo" começa do zero. A tela da pergunta continua como hoje. Toque duplo em "Ver pontuação" não pula o fim.
9. Em 320 x 568, o título mais comprido e o fim inteiro cabem sem cortar e sem rolar.

## Fica fora desta etapa
Escolha de categoria (o "Joga de novo" só passa a voltar para ela na etapa 4), banco de perguntas, som e tudo da lista "Fica pra depois".

## Como construir

| Arquivo | O que muda |
|---|---|
| `jogo.js` | `titulo(pontos)`, com a tabela de faixas, e `compararRecorde(anterior, pontos)`, que diz o recorde novo e se superou. Sem mexer na tela. |
| `recorde.js` (novo) | Só ler e guardar o número no celular (`localStorage`), com proteção de erro. Separado para dar para testar. |
| `tela.js` | `mostrarFim` passa a mostrar título e recorde, e guarda o recorde uma vez por partida. |
| `index.html` | Carrega o `recorde.js`. |
| `estilo.css` | No fim, a etiqueta volta a aparecer, sem o medidor. |
| `testes/jogo.test.js` | Testes novos. Os 20 atuais continuam. |

Cuidados:
- Reaproveitar a etiqueta (`#etiqueta`, `#situacao`), o `#chamada`, a pose `data-reacao="acerto"` e a proteção de toque (`esperarSeMudou`).
- Número guardado inválido (texto, negativo, acima de 92) vale como sem recorde.
- Continuam valendo: scripts comuns, sem `import`; textos com `textContent`; abre com dois cliques; sem rede.

## Entregas
Uma por vez, na branch `etapa-3-o-final`, com um PR só no fim.
1. **Título e recorde nas regras:** `jogo.js`, `recorde.js` e os testes. O plano e o `Comece aqui.md` entram neste primeiro commit.
2. **A tela do fim:** título, recorde, pose e ajuste no visual.
3. **Conferência e PR.**

A branch nasce da versão principal atualizada. Se o PR 5 ainda não tiver merge, nasce de `registro-etapa-2`.

## Verificação
1. `node --test`: hoje passam 20. Os novos cobrem as bordas das faixas (0, 9, 10, 24, 25, 44, 45, 69, 70, 92), superar, empatar, ficar abaixo, primeira partida, guardar e ler, número inválido e navegador que não deixa guardar.
2. No Chrome, em 320 x 568, 375 x 548, 375 x 667, 375 x 812 e 832 x 780: jogar até o fim, recarregar e conferir o recorde, ver os dois casos de mensagem, testar o título mais comprido, o toque duplo e o console sem erro. Repetir abrindo com dois cliques. O roteiro `conferir-etapa-2.cjs` (caminho no `Comece aqui.md`) serve de base, com as checagens do fim atualizadas.
3. `@agent-revisor` com este plano e os critérios. Corrigir o que ele apontar.
4. Atualizar o `Comece aqui.md`, enviar a branch e abrir o PR. A Ana testa e faz o merge.
5. Depois do merge, `@agent-registro` (o "Como jogar" ganha título e recorde).

**Teste da Ana:** jogar até o fim e ver o título e o "Novo recorde!". Fechar o navegador, abrir de novo, errar de propósito e ver "Recorde para superar". No celular, abrir sempre pelo mesmo link: o recorde fica preso ao endereço.

## Próximo passo
Construir, começando pela entrega 1. Com o plano salvo, é execução: o Sonnet resolve, em conversa nova.
