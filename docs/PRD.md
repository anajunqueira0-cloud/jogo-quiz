# PRD: Decifra rápido

> **PRD = Documento de Requisitos do Produto.** É a ficha do app, com as regras escritas antes do código.
> A IA lê este arquivo antes de qualquer tarefa. O que não estiver decidido está marcado como **[A DEFINIR]**: não inventar.
>
> As 5 partes foram confirmadas pela Ana em 18/12/2026.

---

## 1. Ficha do app

**Frase da tarefa principal:**
O **jogador** entra para **decifrar os emojis** e sai com **a pontuação, um título engraçado e o recorde dele para superar**.

| Campo | Resposta |
|---|---|
| Problema | Ele gosta de se desafiar sozinho e quer um jogo rápido para isso. |
| Quem usa | Só o jogador, um por vez: meninos de 18 a 23 anos. |
| Tarefa principal | A frase de cima. |
| Deu certo quando | Ele começa outra partida logo em seguida, sem ninguém sugerir. |

---

## 2. O que fica pra depois

**Entra agora**

- Banco de perguntas criado por IA antes, já dentro do app. A Ana não cadastra nem confere nada.
- Filmes, jogos e séries que meninos de 18 a 23 anos possam conhecer.
- Pistas que se revelam, cada uma valendo menos pontos.
- Sequência de acertos que multiplica os pontos.
- Título engraçado no fim.
- Recorde guardado no celular.
- Som, com botão de silenciar.
- Escolha de categoria: filmes, jogos, séries ou tudo misturado.
- Botão "Joga de novo" no fim da partida, que volta para a escolha da categoria.

**Fica pra depois.** A IA não deve construir nada desta lista.

- IA criando perguntas na hora, a cada partida.
- Duelo entre dois amigos.
- Fase final mais difícil.
- Cronômetro.
- Níveis de dificuldade.

---

## 3. Dicionário do app

| Palavra | O que significa neste app |
|---|---|
| Partida | 10 perguntas seguidas, terminando com pontuação, título e recorde. |
| Categoria | O tipo de pergunta da partida: filmes, jogos, séries ou tudo misturado. O jogador escolhe antes de começar. |
| Pergunta | Um conjunto de emojis com 5 opções, e só uma está certa. Aceita uma tentativa só: se errar, vale 0, o app mostra a resposta certa e segue para a próxima. |
| Resposta | O nome do filme, jogo ou série que o jogador precisa adivinhar. |
| Pista | Cada emoji revelado, do mais difícil ao mais óbvio. São 4 por pergunta. A pergunta começa com 1, e o jogador pode pedir mais. |
| Sequência | Acertos seguidos. Pedir pista não quebra a sequência, errar zera. Os pontos já feitos ficam. |
| Pontuação | A soma dos pontos da partida, de 0 a 92. |
| Título | O apelido engraçado do fim, conforme a pontuação. Nunca é o nome do filme, jogo ou série. |
| Recorde | A melhor pontuação do jogador em cada categoria. São quatro, guardados no celular. |

**Pontos por acerto**

| Pistas na tela | Pontos |
|---|---|
| 1 | 4 |
| 2 | 3 |
| 3 | 2 |
| 4 | 1 |

**Bônus da sequência**

| Acertos seguidos | Os pontos valem |
|---|---|
| 1º e 2º | Normal |
| Do 3º ao 5º | O dobro |
| Do 6º em diante | O triplo |

**Títulos**

| Pontuação | Título |
|---|---|
| 0 a 9 | Dormiu no trailer |
| 10 a 24 | Figurante sem fala |
| 25 a 44 | Coadjuvante carismático |
| 45 a 69 | Roubou a cena |
| 70 a 92 | Oscar de viciado em tela |

---

## 4. Mapa de dados

| Dado | Quem cria | Quem vê | Quem edita | Sensível? |
|---|---|---|---|---|
| Banco de perguntas e respostas | A IA, antes | O jogador, uma pergunta por vez | Claude, a pedido da Ana | Não |
| Andamento da partida (pontos, sequência, pergunta atual) | O jogo | O jogador | Só o jogo. Some ao fechar | Não |
| Recordes, um por categoria | O jogo, no fim da partida | O jogador | Só o jogo, quando o jogador se supera | Não |
| Perguntas já vistas | O jogo | Ninguém, uso interno | Só o jogo | Não |
| Som ligado ou desligado | O jogador | O jogador | O jogador | Não |

Nenhum dado pessoal é guardado: nem nome, nem idade, nem e-mail, nem foto. Recordes, perguntas já vistas e som ficam no próprio celular; nada vai para servidor. Se o jogador trocar de celular ou limpar os dados do navegador, isso se perde.

O jogo não repete pergunta enquanto houver pergunta nova na categoria.

Não há senha nem chave de API nesta versão. As respostas vão dentro do app, então alguém com conhecimento técnico consegue encontrá-las. Aceito, porque o jogador compete só com o próprio recorde.

---

## 5. Plano em etapas

1. **Uma pergunta funcionando.** O jogador vê o primeiro emoji, pede mais pistas, escolhe entre 5 opções e descobre se acertou.
   Teste: responder certo, responder errado e pedir as 4 pistas.
2. **A partida completa.** São 10 perguntas seguidas, com pontos e bônus da sequência.
   Teste: errar no meio e ver o bônus zerar.
3. **O final.** Aparecem a pontuação, o título, o recorde e o botão para jogar de novo. Aqui a tarefa principal já funciona.
   Teste: fechar o app, abrir de novo e o recorde continuar lá.
4. **Categorias e banco de perguntas.** Entram a escolha de categoria (o "Joga de novo" passa a voltar para ela), os quatro recordes e as perguntas criadas por IA.
   Teste: jogar duas partidas na mesma categoria sem repetir pergunta.
5. **Visual e som.** O jogo ganha cara própria, efeitos sonoros e botão de silenciar.
   Teste: jogar no celular com uma mão só.
6. **No celular de um jogador de verdade.** O jogo vai para um link, o jogador joga e a Ana só observa.
   Teste: ele começa outra partida sem ninguém sugerir.

As etapas 1 a 3 usam poucas perguntas de teste. O banco inteiro só é criado na etapa 4.

---

## Pontos [A DEFINIR]

- Nome definitivo do app ("Decifra rápido" é provisório).
- Quantas perguntas terá o banco? Sugestão da IA: 50 por categoria, 150 no total.
- As faixas de pontuação dos títulos são estimativa: conferir no primeiro teste com jogador.
