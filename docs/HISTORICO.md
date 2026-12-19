# Histórico

Uma entrada por entrega. A mais nova fica no topo.

## 19/12/2026 · Etapa 4: categorias e banco de perguntas

PR 8, na versão principal em 19/12/2026 (merge b3ddd92). A Ana testou no celular antes do merge: "deu tudo certo".

**O que mudou**
- São 150 perguntas: 50 de filmes, 50 de jogos e 50 de séries. Antes eram 10.
- O jogo abre numa tela de escolha: "Filmes", "Jogos", "Séries" e "Tudo misturado".
- Cada botão mostra o recorde da categoria. Sem recorde, só o nome.
- São quatro recordes. O que já estava no celular vale para "Tudo misturado".
- "Joga de novo" volta para a escolha.
- A pergunta não se repete enquanto houver nova. Ela conta como vista quando aparece.
- A lista de vistas é uma só para as quatro opções e fica no celular.
- Logo depois de escolher a categoria, as opções ignoram toques por 0,6 segundo.
- Arquivo novo: `vistas.js`, que lê e guarda a lista de vistas.
- Os testes passaram de 26 para 40.

**Por quê**
- Com 10 perguntas, toda partida era igual. Pergunta nova e um recorde por categoria dão motivo para voltar.

**Conferido**
- 40 testes, 1854 checagens no Chrome e revisor aprovou.
- Prova cega: um agente sem as respostas acertou tudo, mas marcou 11 perguntas ambíguas. Elas foram reescritas e testadas de novo.
- A revisão achou erros de fato e de nome, e uma falha com duas abas abertas. Tudo corrigido antes do PR.

**Sobras conhecidas**
- Em celular estreito, "Tudo misturado" ocupa duas linhas no botão.
- Depois de ver todas as perguntas de uma categoria, as partidas voltam na mesma ordem.

## 19/12/2026 · Etapa 3: o final da partida

PR 6, na versão principal em 19/12/2026 (merge f34048a). A Ana testou no celular: título, pontos, "Novo recorde!" e a comemoração apareceram.

**O que mudou**
- O fim mostra o título no alto, os pontos na TV, o recorde na etiqueta e "Joga de novo".
- O título depende dos pontos: de "Dormiu no trailer" a "Oscar de viciado em tela".
- O recorde só muda quando a pontuação é maior. Empate não conta.
- Recorde novo: aparece "Novo recorde!", a TV comemora e a etiqueta fica verde.
- Sem recorde novo: aparece "Recorde para superar" com o número.
- Ao chegar em 92, o máximo, a etiqueta já diz "Recorde máximo: 92".
- O recorde fica guardado no celular. Só o número, e nada vai para a internet.
- Se o navegador não deixar guardar, o jogo funciona igual e o recorde vale até fechar.
- Arquivo novo: `recorde.js`, que lê e guarda o recorde.
- Os testes passaram de 20 para 26.

**Por quê**
- O título engraçado e o recorde para superar fazem o jogador voltar.
- A tela do fim usa só peças que já existiam, para o visual aprovado não mudar.

**Conferido**
- 26 testes, 963 checagens no Chrome e revisor aprovou.

**Ainda não feito**
- A Ana ainda não relatou o teste de fechar o jogo no celular, abrir de novo e ver o recorde.
- O recorde é um só, o de tudo misturado. A escolha de categoria fica para a etapa 4.

## 19/12/2026 · Etapa 2: a partida completa

PR 4, na versão principal em 19/12/2026 (merge d3b184a). A Ana testou e conferiu no celular: "tudo ok".

**O que mudou**
- A partida tem 10 perguntas sorteadas, sem repetir.
- O topo mostra a pergunta atual ("4 de 10"), a sequência de acertos e a pontuação. O nome do jogo aparece no fim.
- Bônus: do 3º ao 5º acerto seguido vale o dobro, do 6º em diante vale o triplo. O "×2" aparece logo depois do 2º acerto, porque avisa quanto vale o próximo.
- O aviso "Vale X pontos" e o botão de pista já mostram o valor com o bônus.
- Errar zera a sequência. Os pontos já feitos continuam. Pedir pista não quebra a sequência.
- Depois de responder aparece "Próxima". Na 10ª, "Ver pontuação". No fim, a TV mostra os pontos e "Joga de novo" começa do zero.
- O botão de baixo ignora toques por 0,6 segundo quando muda, para um toque duplo não pedir pista nem pular o fim.
- Entraram 7 perguntas novas. São 10 no total: 4 filmes, 3 jogos e 3 séries.
- "Tentar outra" saiu.
- Os testes das regras passaram a cobrir a partida (20 testes).

**Por quê**
- O bônus da sequência dá vontade de não errar.
- O placar entrou na linha do nome para a TV e os emojis ficarem do mesmo tamanho.
- O fim é provisório. A etapa 3 completa essa tela.

**Ainda não feito**
- Título e recorde (etapa 3). Fechar o jogo perde a partida.
- Só existem 10 perguntas, então toda partida usa as mesmas, em outra ordem.
- O emoji da lua sozinho fica um pouco fora do centro da TV. Vem da etapa 1 e quase não se nota.

## 18/12/2026 · Etapa 1: uma pergunta funcionando

PR 2, na versão principal em 18/12/2026 (merge 9f677e3).

**O que mudou**
- O jogo abre com dois cliques no `index.html`, sem instalar nada.
- A pergunta começa com 1 emoji, 5 opções e o aviso "vale 4 pontos".
- Cada pista mostra mais um emoji e tira 1 ponto. Na 4ª, o botão de pista some.
- Acertou: aparece o acerto e quantos pontos valeu. Errou: aparecem 0 ponto e a resposta certa.
- Depois de responder, não dá para tocar em outra opção nem pedir pista.
- Há 3 perguntas de teste (Homem-Aranha, Minecraft, La Casa de Papel). Um botão provisório, "Tentar outra", passa para a próxima. Ele sai na etapa 2.
- Visual novo: um personagem com cabeça de TV mostra os emojis e reage ao acerto e ao erro (3 poses em `visual/`). A letra do jogo é a Caprasimo, gratuita, com a licença junto.
- Arquivos novos: `index.html`, `estilo.css`, `jogo.js` (regras), `perguntas.js`, `tela.js` (tela e toques) e `testes/jogo.test.js` (testes das regras).
- `README.md` e `Comece aqui.md` atualizados.

**Por quê**
- A etapa 1 prova o centro do jogo: decifrar os emojis e saber a pontuação. O resto (10 perguntas seguidas, soma, sequência, título, recorde, categorias, som) fica para as próximas etapas.
- Regras separadas da tela em `jogo.js` para poder testar as regras sozinhas.
- Scripts comuns, sem módulos, para o jogo abrir com dois cliques.

**Como foi o caminho**
- A primeira tela era simples de propósito. O visual foi recusado duas vezes antes de ser aprovado. Detalhes em `docs/LICOES.md`.

**Ainda não feito**
- Ninguém testou num celular de verdade. Esse teste continua pendente.
