# Plano da etapa 2: a partida completa

Aprovado pela Ana em 19/12/2026. As regras do app estão em `docs/PRD.md`, que vale mais do que este plano se os dois divergirem.

## Contexto
Hoje o jogo tem 3 perguntas soltas, sem soma. A etapa 2 junta 10 perguntas numa partida, soma os pontos e liga o bônus da sequência. É o bônus que dá vontade de não errar.

## Objetivo
Jogar 10 perguntas seguidas, ver a pontuação crescer e sentir o bônus zerar ao errar.

## Decisões aprovadas pela Ana
1. **Placar no topo.** Número da pergunta, sequência e pontuação entram na linha onde hoje está o nome "Decifra rápido". O nome passa a aparecer no fim da partida. Assim a TV e os emojis ficam do mesmo tamanho.
2. **Fim provisório.** Depois da 10ª pergunta, a TV mostra os pontos e o botão "Joga de novo" começa outra partida. A etapa 3 completa essa tela com título e recorde, sem jogar nada fora.
3. **As 7 perguntas novas** da tabela abaixo.

## Critérios de aceite
1. A partida tem 10 perguntas, sem repetir nenhuma, em ordem sorteada.
2. O topo mostra sempre a pergunta atual ("4 de 10"), a sequência e a pontuação.
3. O 1º e o 2º acertos seguidos valem normal, do 3º ao 5º valem o dobro e do 6º em diante o triplo.
4. Com bônus ativo, a sequência ganha destaque com "×2" ou "×3". "Vale X pontos" já mostra o valor com o bônus, e o botão de pista mostra o custo real (1, 2 ou 3 pontos).
5. Pedir pista não quebra a sequência.
6. Errar zera a sequência e tira o bônus. A pontuação já feita continua.
7. Um toque duplo em "Próxima" não pede pista na pergunta seguinte. Um toque duplo em "Pedir pista" mostra uma pista só. Um toque duplo em "Ver pontuação" não pula o fim.
8. Na 10ª pergunta respondida, o botão vira "Ver pontuação" e leva ao fim da partida. "Joga de novo" começa do zero.
9. "Tentar outra" não existe mais.
10. Em 320 x 568 tudo cabe sem rolar para o lado, com a TV e os emojis do mesmo tamanho de hoje.

## Fica fora desta etapa
Título, recorde, categorias, banco de perguntas grande, som, e guardar qualquer coisa no celular. Fechar o jogo perde a partida, como o PRD prevê.

## Perguntas de teste
Entram 7, e com as 3 atuais são 10: 4 filmes, 3 jogos e 3 séries. Pistas da mais difícil à mais óbvia, sem bandeira e sem emoji recente demais, que falha em celular antigo.

| Categoria | Pistas | Resposta | Outras opções |
|---|---|---|---|
| Filmes | 🍻 👪 🌃 🏎️ | Velozes e Furiosos | Mad Max, Transformers, Top Gun, Missão Impossível |
| Filmes | 🧬 🏝️ 🚙 🦖 | Jurassic World | King Kong, Godzilla, Avatar, Indiana Jones |
| Filmes | 🚇 🕺 🤡 🃏 | Coringa | Batman, It: A Coisa, Clube da Luta, O Máskara |
| Jogos | 🔌 🚀 🗳️ 🔪 | Among Us | Fall Guys, Dead by Daylight, Roblox, Free Fire |
| Jogos | 🌴 💰 🚁 🚔 | GTA V | Watch Dogs, Call of Duty, Fortnite, Cyberpunk 2077 |
| Séries | 🎲 💡 🚲 🙃 | Stranger Things | Wandinha, Round 6, The Boys, Supernatural |
| Séries | 🐷 ☂️ 🚦 🦑 | Round 6 | Black Mirror, Dark, Breaking Bad, Peaky Blinders |

Como só existem 10, toda partida usa as mesmas, em outra ordem. Isso muda na etapa 4.

## Como construir

| Arquivo | O que muda |
|---|---|
| `perguntas.js` | As 7 perguntas novas. |
| `jogo.js` | As regras da partida: ordem, sequência, bônus, soma e fim. As regras de uma pergunta continuam e são reaproveitadas (`embaralhar`, `novaPergunta`, `pedirPista`, `responder`). |
| `index.html` | A linha do placar e o botão "Próxima" no lugar de "Tentar outra". |
| `tela.js` | Mostra o placar, avança as perguntas, mostra o fim e ignora o toque duplo. |
| `estilo.css` | O placar, o destaque do bônus e a tela do fim. O resto do visual não muda. |
| `testes/jogo.test.js` | Os testes novos. Os 9 atuais continuam. |

Cuidados técnicos:
- A partida é um estado só, e cada jogada devolve um estado novo, como já é hoje: perguntas sorteadas, posição, pergunta atual, sequência, pontos ganhos na pergunta e pontuação.
- O bônus usa a sequência já com o acerto atual: o 3º acerto vale o dobro. No placar, o "×2" aparece logo depois do 2º acerto, porque avisa quanto vale o próximo.
- Resposta repetida não soma de novo. "Próxima" só funciona com a pergunta respondida.
- Toque duplo: o botão de baixo ignora toques por 0,6 segundo sempre que muda de função ou mostra uma pista. As opções não esperam nada. O botão não pisca nem muda de cor nesse tempo.
- O placar ocupa exatamente a altura da linha do nome. O nome continua na página para leitor de tela.
- Continuam valendo: scripts comuns, sem `import` e `export`; textos com `textContent`; botões de pelo menos 48 px; nada guardado no celular; nenhuma parte nova usa rede.

O rascunho já foi medido em 5 tamanhos de tela: no menor, o placar mais cheio ocupa 265 dos 288 px, e todas as opções novas cabem nos botões.

## Entregas
Uma por vez, todas na branch `etapa-2-partida-completa`, com um PR só no fim.
1. **Regras e perguntas:** `jogo.js`, `perguntas.js` e os testes.
2. **A partida na tela:** placar, "Próxima", custo real da pista e proteção do toque duplo.
3. **O fim da partida:** pontos na TV e "Joga de novo".
4. **Conferência e PR.**

## Verificação
1. Testes automáticos, com `node --test`:
   - 10 perguntas diferentes por partida;
   - 10 acertos sem pista somam 92;
   - errar só a 5ª, sem pistas, soma 56 e o bônus recomeça do normal;
   - pista não quebra a sequência; com bônus, 2 pistas na tela no 3º acerto valem 6;
   - resposta repetida não soma; não avança sem responder; a 10ª encerra; partida nova começa do zero.
2. No Chrome, em 320 x 568, 375 x 548, 375 x 667, 375 x 812 e 832 x 780: jogar a partida inteira errando no meio, testar os 3 toques duplos, comparar o tamanho da TV com o de hoje e conferir que não há erro no console. Repetir abrindo com dois cliques.
3. `@agent-revisor` com este plano e os critérios. Corrigir o que ele apontar.
4. Atualizar o `Comece aqui.md`, enviar a branch e abrir o PR. A Ana testa e faz o merge.
5. Depois do merge, `@agent-registro`.

**Teste da Ana:** acertar 3 seguidas e ver o "×2", errar a próxima e ver a sequência voltar a 0 com os pontos mantidos.

## Próximo passo
Construir, começando pela entrega 1. Com o plano salvo, é execução: o Sonnet resolve, em conversa nova.
