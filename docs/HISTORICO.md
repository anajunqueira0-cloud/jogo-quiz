# Histórico

Uma entrada por entrega. A mais nova fica no topo.

## 24/12/2026 · Etapa 6: o jogo no ar

PR 11 (merge 0bc77da) e PR 12 (merge 646e3dc), na versão principal em 24/12/2026. O jogo está publicado na Cloudflare Pages, em https://semspoiler.anajunqueiradigital.com.br. **Etapa encerrada:** um jogador começou outra partida sem ninguém sugerir, que é o sinal de sucesso do PRD.

**O que mudou**
- O jogo agora abre por um link, sem instalar nada.
- Os arquivos do jogo foram para a pasta `publico`, a única que vai para a internet. Documentos, testes e regras ficam fora dela.
- Para abrir no computador, os dois cliques agora são em `publico/index.html`.
- A página ganhou ícone, além de imagem e texto para quando o link é enviado.
- Um endereço errado mostra "Esta página não existe", com um link para o jogo.
- Há dois guias novos: publicar o jogo e observar o primeiro jogador.
- O PR 12 criou o `wrangler.jsonc`, para publicar pelo Workers, outro serviço da Cloudflare. Esse caminho não foi usado e o arquivo foi removido em seguida.
- Os testes passaram de 50 para 51.
- Telas, pontos e perguntas não mudaram.

**Por quê**
- Para um jogador de verdade testar no celular dele.
- O endereço definitivo vale desde o primeiro jogador, porque os recordes ficam presos ao endereço.

**Conferido**
- Antes de publicar: 51 testes, partidas completas no Chrome em 5 tamanhos de tela e revisor aprovou a construção, com dois ajustes pequenos já feitos.
- No link publicado, pela Ana: o jogo abre, e `/docs/PRD.md` mostra "Esta página não existe". Depois ela testou de novo e disse que deu tudo certo.
- Com um jogador: ele jogou de novo sozinho, segundo a Ana. As faixas dos títulos ficam como estão.

**Sem detalhe registrado**
- A Ana não informou item por item o Android, a prévia no WhatsApp, e o recorde e o som depois de fechar e abrir.
- Não há anotações de pontuação nem de títulos. Foi um jogador só.

## 24/12/2026 · Etapa 5: visual e som (Sem spoiler)

PR 10, na versão principal em 24/12/2026 (merge 4ca04ff). A Ana testou num iPhone antes do merge, por um link privado, e reclamou dos emojis grandes demais, saindo da TV. Os ajustes entraram antes do merge. **Não confirmado:** se ela testou de novo no iPhone depois dos ajustes e se ouviu os sons.

**O que mudou**
- O jogo passa a se chamar "Sem spoiler". Antes era "Decifra rápido".
- Há sons de videogame antigo, criados pelo próprio celular: escolher, pista, acerto, erro, bônus, avançar, contagem, fim e recorde novo. Não há música de fundo.
- O jogo abre com som. Um botão na TV silencia, e a escolha fica guardada no celular.
- A abertura tem o nome grande e a frase "Escolha a categoria".
- O botão da categoria diz "recorde 40", na linha de baixo.
- No fim, o título é maior e o sofá encosta no painel.
- Os pontos do fim sobem de 0 até o total. No recorde novo cai uma chuva de pipoca. Quando o bônus sobe, a sequência pulsa.
- Quem pede menos movimento no celular não vê a contagem, a pipoca nem o pulso.
- Sem perguntas novas, o jogo sorteia 10 entre as 20 vistas há mais tempo. Antes elas voltavam na mesma ordem.
- "Joga de novo" passa a ignorar toques por 0,4 segundo (antes 0,6), para funcionar durante a contagem.
- Depois do teste no iPhone: TV maior, botões mais baixos e com letra menor. O jogo desfaz nos emojis e nos títulos a ampliação de letra do celular.
- Arquivo novo: `som.js`, que toca os efeitos e guarda se o som está ligado.
- Os recordes guardados continuam valendo, mesmo com o nome novo.
- Os testes passaram de 40 para 50.

**Por quê**
- Faltava o jogo responder com som e movimento a cada jogada.
- O nome pequeno, o número sem explicação no botão e o vazio na tela do fim pareciam provisórios.

**Conferido**
- Antes do teste no iPhone: 50 testes, 3242 checagens no Chrome e revisor aprovou, depois de pedir correções.
- Depois dos ajustes: 50 testes e partidas completas no Chrome em 5 tamanhos de tela, com letra normal e ampliada. O revisor achou a faixa de erro cobrindo os emojis em tela pequena. Foi corrigido e medido de novo.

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
