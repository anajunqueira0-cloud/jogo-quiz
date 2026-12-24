# Sem spoiler: jogo quiz (Hangar Dev)

## Objetivo
Projeto do curso Hangar Dev. Quiz de decifrar emojis de filmes, jogos e séries, para meninos de 18 a 23 anos jogarem sozinhos no celular. As regras completas estão em `docs/PRD.md`.

## Decisões da Ana
- 18/12/2026: o projeto fica nesta pasta, fora do Google Drive.
- 18/12/2026: o app é um quiz de decifrar emojis, para meninos de 18 a 23 anos, com filmes, jogos e séries que eles possam conhecer.
- 18/12/2026: nome provisório do app: "Decifra rápido".
- 18/12/2026: mecânica aprovada: pistas que se revelam (cada nova pista vale menos pontos), sequência de acertos que multiplica os pontos e título engraçado no fim. Pontos, bônus e títulos estão no dicionário do PRD.
- 18/12/2026: sem etapa de conferência das perguntas pela Ana. A IA cria e responde por elas.
- 18/12/2026: "Joga de novo" volta para a escolha da categoria.
- 18/12/2026: o emoji precisa ser grande e o design não pode ser fraco, já na etapa 1 (a etapa 5 continua para som e acabamento).
- 18/12/2026: visual escolhido entre 3 direções: "O viciado em tela", o personagem com cabeça de TV que mostra as pistas e reage à resposta. Letra Caprasimo, gratuita, com download autorizado.
- 18/12/2026: visual da etapa 1 aprovado pela Ana, com o jogo aberto.
- 19/12/2026: na partida, o placar (pergunta, sequência e pontuação) ocupa a linha do nome do jogo, que passa a aparecer no fim. Depois da 10ª pergunta, a TV mostra os pontos e o botão "Joga de novo", até a etapa 3 completar essa tela.
- 19/12/2026: banco da etapa 4 com 150 perguntas, 50 por categoria.
- 19/12/2026: a tela de escolha mostra o recorde no botão de cada categoria.
- 19/12/2026: som de videogame antigo, escolhido entre 3 estilos que a Ana ouviu. O jogo já abre com som.
- 19/12/2026: acabamento da etapa 5 aprovado em imagem (`docs/planos/etapa-5-visual-aprovado.webp`): silenciar na TV, nome grande na abertura, "recorde 40" no botão, título maior no fim e chuva de pipoca no recorde novo.
- 19/12/2026: nome definitivo do jogo: "Sem spoiler". A troca nos arquivos foi feita na etapa 5. As chaves guardadas no celular continuam `decifra-rapido.*`, para os recordes não se perderem.
- 24/12/2026: endereço definitivo do jogo: `semspoiler.anajunqueiradigital.com.br`. Publicado no Cloudflare Pages.
- 24/12/2026: o código será mostrado em um repositório público novo, só com o jogo, os testes e um README. Este repositório continua privado e é o que publica o site.

## Situação atual
- 18/12/2026, Claude (Opus), concluído: kit do curso copiado do Drive, 19 arquivos idênticos ao original. Trava testada com pedidos simulados: bloqueia `git merge` e libera `git status` e `npm run dev`.
- 18/12/2026, Claude (Opus): as 5 partes do PRD foram confirmadas pela Ana e estão em `docs/PRD.md`. Estrutura criada: `AGENTS.md`, `CLAUDE.md` (com as regras da tripulação), `README.md`, `.gitignore` e `.env.example`.
- 18/12/2026, Claude (Opus): Git criado nesta pasta e repositório privado `anajunqueira0-cloud/jogo-quiz` criado no GitHub. Primeiro envio feito pela Ana e conferido. A trava não deixa a IA enviar para a versão principal: cada entrega vai numa branch, com PR para a Ana aprovar.
- 18/12/2026, Claude (Opus): diagrama do caminho do jogador em `docs/diagrama.md`, aprovado pela Ana e já na versão principal.
- 18/12/2026, Claude (Opus): plano da etapa 1 aprovado pela Ana e salvo em `docs/planos/etapa-1-uma-pergunta.md`, na branch `etapa-1-uma-pergunta`.
- 18/12/2026, Claude (Sonnet): etapa 1 construída na branch `etapa-1-uma-pergunta` e aberta no [PR 2](https://github.com/anajunqueira0-cloud/jogo-quiz/pull/2). Conferido: 9 testes passando, navegador em 375 x 812 e 320 x 568 sem erro no console, revisor aprovou. Aguarda o teste e o merge da Ana. Falta ver num celular de verdade.
- Para a etapa 2: o botão de avançar fica no lugar de "Pedir pista", então um toque duplo pode pedir uma pista sem querer. Evitar isso.
- 18/12/2026, Claude (Sonnet): a Ana achou o emoji pequeno e o design fraco. Visual refeito no PR 2: fundo azul, emojis grandes num palco claro, medidor de pontos e botões de jogo. Conferido: 9 testes passando, sem vazamento nem rolagem lateral em tamanhos de celular e computador, revisor com 3 ajustes, todos feitos. Falta a opinião da Ana e o teste num celular de verdade. Se o design ainda não agradar, a próxima rodada vai para o Opus, em sessão nova.
- 18/12/2026: a Ana viu o visual novo, ainda achou fraco e pediu o Opus. O Claude (Sonnet) parou de editar e passou o redesenho para uma sessão nova.
- 18/12/2026, Claude (Opus): direção "O viciado em tela" aplicada no PR 2 (`index.html`, `estilo.css`, `tela.js` e a pasta `visual/`). As regras do jogo não mudaram. Conferido: 9 testes passando, partida jogada no Chrome em 5 tamanhos de tela e também com dois cliques, sem erro no console, revisor aprovou. Falta o teste num celular de verdade.
- 18/12/2026, Claude (Opus): a pedido da Ana, cada emoji agora fica no centro da TV. O jogo mede o desenho do emoji na hora, porque a sobra em volta muda de um para outro e de celular para celular. Conferido nos 5 tamanhos de tela.
- 18/12/2026: a Ana fez o merge do PR 2. A etapa 1 está na versão principal. O Claude registrou a entrega em `docs/HISTORICO.md`, `docs/LICOES.md` e `docs/tutoriais/como-jogar.md` (rascunho), que entram por um PR só de documentos.
- 19/12/2026: a Ana fez o merge do PR 3 (só documentos).
- 19/12/2026, Claude (Opus): plano da etapa 2 aprovado pela Ana e salvo em `docs/planos/etapa-2-partida-completa.md`, na branch `etapa-2-partida-completa`. Nada do jogo mudou ainda. O placar foi medido num rascunho em 5 tamanhos de tela e cabe.
- 19/12/2026, Claude (Opus), passagem: sessão do redesenho encerrada, sem nada solto. Branch igual à do GitHub, conferida. A construção da etapa 2 não começou.
- 19/12/2026, Claude (Sonnet): etapa 2 construída na branch `etapa-2-partida-completa`, com PR aberto. São 10 perguntas sorteadas, placar no topo, bônus da sequência, "Próxima", proteção do toque duplo e fim com os pontos na TV. Conferido: 20 testes passando; partida jogada no Chrome em 5 tamanhos de tela e com dois cliques, sem erro no console e com a TV do mesmo tamanho de antes; revisor aprovou. No fim da revisão, o placar ganhou folga em tela estreita. Sobra conhecida: a lua sozinha fica 3 pontos de tela fora do centro da TV. Aguarda o teste e o merge da Ana.
- 19/12/2026: a Ana testou a etapa 2, conferiu no celular ("tudo ok") e fez o merge do PR 4. A etapa 2 está na versão principal. Fica encerrada a pendência de testar num celular de verdade.
- 19/12/2026, Claude (Sonnet): etapa 2 registrada em `docs/HISTORICO.md`, `docs/LICOES.md` e `docs/tutoriais/como-jogar.md` (rascunho), que entram por um PR só de documentos.
- 19/12/2026, Claude (Sonnet): plano da etapa 3 aprovado pela Ana e salvo em `docs/planos/etapa-3-o-final.md`. Nada do jogo tinha mudado ainda.
- 19/12/2026: a Ana fez o merge do PR 5 (registro da etapa 2).
- 19/12/2026, Claude (Sonnet): etapa 3 construída na branch `etapa-3-o-final`, com PR aberto. O fim mostra pontos, título, recorde e "Joga de novo"; o recorde fica guardado no celular e a TV comemora quando é novo. Ao chegar em 92, a etiqueta já diz "Recorde máximo: 92". Conferido: 26 testes passando; partidas jogadas no Chrome em 5 tamanhos de tela e com dois cliques, também com o navegador sem deixar guardar, 963 checagens sem falha; revisor aprovou. Aguarda o teste e o merge da Ana. Falta ver num celular de verdade.
- 19/12/2026: a Ana fez o merge do PR 6 e testou no celular: título, pontos, "Novo recorde!" e a comemoração apareceram. A etapa 3 está na versão principal. Ainda não relatou o teste de fechar, abrir de novo e ver o recorde.
- 19/12/2026, Claude (Sonnet): etapa 3 registrada em `docs/HISTORICO.md`, `docs/LICOES.md` e `docs/tutoriais/como-jogar.md` (rascunho), que entram pelo [PR 7](https://github.com/anajunqueira0-cloud/jogo-quiz/pull/7), só de documentos.
- 19/12/2026, Claude (Sonnet): plano da etapa 4 aprovado pela Ana e salvo em `docs/planos/etapa-4-categorias.md`, na branch `etapa-4-categorias`, criada a partir de `registro-etapa-3` porque o PR 7 ainda não tinha merge. O plano está sem commit: entra no primeiro da construção. Nada do jogo mudou.
- 19/12/2026: a Ana fez o merge do PR 7 (registro da etapa 3). Não há PR aberto.
- 19/12/2026, Claude (Opus), passagem: encerrada a conversa que criou o PRD, o diagrama e o plano da etapa 1. Nenhum arquivo do jogo reservado por ela. A etapa 4 segue na conversa "Construir a etapa 4 do Decifra rápido".
- 19/12/2026, Claude (Sonnet, com o banco escrito por um ajudante no Opus): etapa 4 construída na branch `etapa-4-categorias` e aberta no [PR 8](https://github.com/anajunqueira0-cloud/jogo-quiz/pull/8). São 150 perguntas, 50 por categoria; tela de escolha com o recorde no botão; "Joga de novo" volta para a escolha; sem repetir pergunta enquanto houver nova. Conferido: 40 testes passando; prova cega das perguntas (um ajudante sem as respostas acertou tudo, e as ambíguas foram reescritas e testadas de novo); 1854 checagens no Chrome em 5 tamanhos de tela, com dois cliques e sem o navegador deixar guardar, sem falha; revisor aprovou. Aguarda o teste e o merge da Ana. Falta ver num celular de verdade.
- Sobra conhecida da etapa 4: em celular estreito, "Tudo misturado" ocupa duas linhas no botão. Depois de ver todas as perguntas de uma categoria, as partidas voltam na mesma ordem.
- 19/12/2026: a Ana testou a etapa 4 no celular, por um link na rede de casa: "deu tudo certo". Falta o merge do PR 8.
- 19/12/2026: a Ana fez o merge do PR 8. A etapa 4 está na versão principal.
- 19/12/2026, Claude (Sonnet): etapa 4 registrada em `docs/HISTORICO.md`, `docs/LICOES.md` e `docs/tutoriais/como-jogar.md` (rascunho), que entram pelo [PR 9](https://github.com/anajunqueira0-cloud/jogo-quiz/pull/9), só de documentos. O plano da etapa 5 foi aberto em conversa própria, que espera a troca para o Opus.
- 19/12/2026, Claude (Sonnet), passagem: cinco conversas antigas do jogo arquivadas a pedido da Ana (etapas 1 a 3). PR 9 aberto, aguardando o merge. Sem commit: esta nota no `Comece aqui.md`. O plano da etapa 5 não começou.
- 19/12/2026: a Ana fez o merge do PR 9 (registro da etapa 4). Não há PR aberto.
- 19/12/2026, Claude (Opus): plano da etapa 5 escrito em `docs/planos/etapa-5-visual-e-som.md`, aguardando a aprovação da Ana. O visual foi testado num rascunho fora do projeto, em 375 x 812 e 320 x 568. Nada do jogo mudou. Sem commit: o plano, a imagem aprovada e este arquivo, na branch `registro-etapa-4`.
- 19/12/2026, Claude (Opus), passagem: conversa do plano da etapa 5 encerrada. Nenhum arquivo do jogo reservado. Falta a Ana aprovar o plano. Sem commit: `Comece aqui.md`, `docs/planos/etapa-5-visual-e-som.md` e `docs/planos/etapa-5-visual-aprovado.webp`.
- 19/12/2026: a Ana aprovou o plano da etapa 5. A construção vai para uma conversa nova, no Sonnet.
- 19/12/2026, Claude (Sonnet): etapa 5 construída na branch `etapa-5-visual-e-som` e aberta no [PR 10](https://github.com/anajunqueira0-cloud/jogo-quiz/pull/10), a partir do plano aprovado. Som de videogame criado no próprio celular (`som.js`), silenciar na TV, abertura e fim como na imagem, contagem dos pontos, chuva de pipoca, pulso do bônus, sorteio das já vistas e nome "Sem spoiler". Conferido: 50 testes passando; 3242 checagens no Chrome em 5 tamanhos de tela e com dois cliques, sem erro no console; o revisor pediu correções, elas foram feitas e ele aprovou. Ninguém ouviu os sons e nada foi testado em celular de verdade.
- Escolhas feitas na construção, para a Ana saber: no fim, o "Joga de novo" ignora toques por 0,4 s (antes 0,6 s), para funcionar durante a contagem, que dura 0,9 s. O bônus que sobe na última pergunta ainda toca, porque o placar mostra o aumento.
- 24/12/2026: a Ana testou a etapa 5 no iPhone, por um link privado: emojis grandes demais, saindo da TV. Pediu TV maior, nomes das opções menores e "Escolha a categoria" na abertura.
- 24/12/2026, Claude (Opus): ajustes feitos na branch `claude/friendly-knuth-b1zc0h`, criada a partir da etapa 5. Causa: o iPhone dela amplia as letras da página, e o emoji, que é letra, crescia junto. O jogo agora mede essa ampliação e a desfaz nos emojis e nos títulos. Os botões ficaram mais baixos e com letra menor, e a altura que sobrou foi para a TV. Conferido no Chrome, com letra normal e ampliada: 50 testes passando e partidas completas em 5 tamanhos de tela. O revisor achou a faixa de erro cobrindo os emojis em tela pequena com letra ampliada; corrigido e medido de novo. Falta a Ana testar de novo no iPhone.
- 24/12/2026: a Ana autorizou, e os ajustes do iPhone entraram no PR 10.
- 24/12/2026: a Ana aprovou o plano da etapa 6, salvo em `docs/planos/etapa-6-link-publico.md`, na branch `claude/friendly-knuth-b1zc0h`. A construção começa depois do merge do PR 10. Nada do jogo mudou.
- 24/12/2026: a Ana fez o merge do PR 10. A etapa 5 está na versão principal e registrada em `docs/HISTORICO.md`, `docs/LICOES.md` e `docs/tutoriais/como-jogar.md` (rascunho). Ela não relatou se testou de novo no iPhone depois dos ajustes.
- 24/12/2026, Claude (Opus): etapa 6 construída na branch `claude/friendly-knuth-b1zc0h`. Os arquivos do jogo foram para a pasta `publico`, a única que vai para a internet. Entraram o ícone, a imagem e o texto do link no WhatsApp, a página de endereço errado, o passo a passo da publicação e o roteiro de observação. Telas, pontos e perguntas não mudaram. Conferido: 51 testes passando e partidas completas no Chrome em 5 tamanhos de tela, servindo só a pasta `publico`. O revisor aprovou, com dois ajustes pequenos, já feitos.
- 24/12/2026: a Ana fez o merge do PR 11 e começou a publicar. A Cloudflare abriu o Workers, que não tem campo para a pasta. O Claude (Opus) criou o `wrangler.jsonc`, que define a pasta `publico`. Conferido no servidor da Cloudflare rodando localmente: partidas completas em 5 tamanhos de tela e documentos fora do ar. O jogo ainda não está publicado.
- 24/12/2026: o jogo está no ar em https://semspoiler.anajunqueiradigital.com.br. A Ana fez o merge do PR 12 e publicou pelo Cloudflare Pages, como no plano original. Ela confirmou que o jogo abre e que os documentos do projeto não. O `wrangler.jsonc`, feito para o Workers, não foi usado e saiu do projeto. Falta conferir: Android, prévia no WhatsApp, e recorde e som depois de fechar e abrir.
- 24/12/2026: a Ana fez o merge do PR 13, testou o link e disse que deu tudo certo, sem detalhar item por item. Ela confirmou que um jogador começou outra partida sem ninguém sugerir. A etapa 6 está encerrada, e com ela o plano do PRD.
- 24/12/2026, Claude (Opus): conteúdo do repositório público preparado fora do projeto, sem o histórico, o kit do curso e os documentos internos. Só mudaram 3 comentários e o nome de um teste, que citavam o PRD. Conferido: 51 testes passando e uma partida completa no Chrome, sem erro. O repositório ainda não foi criado.
- 24/12/2026, Claude (Opus): a Ana criou o repositório público https://github.com/anajunqueira0-cloud/sem-spoiler e o Claude enviou os 20 arquivos, na branch `versao-publica`. Conferido no GitHub: arquivos iguais aos preparados e nenhum e-mail pessoal no histórico. Mudança no jogo precisa ser copiada para lá.
- Arte: as 3 poses do personagem foram criadas com IA, no conector GPT Imagens. Para uma pose nova, usar a `publico/visual/tv-neutra.webp` como referência.

## Trabalho em andamento
Nada em andamento. Nenhum arquivo reservado.

## Materiais
- Código no GitHub, privado: https://github.com/anajunqueira0-cloud/jogo-quiz
- Código público, só com o jogo: https://github.com/anajunqueira0-cloud/sem-spoiler
- PRD, a fonte da verdade: `docs/PRD.md`
- Diagrama: `docs/diagrama.md`
- Plano da etapa 1: `docs/planos/etapa-1-uma-pergunta.md`
- Plano da etapa 2: `docs/planos/etapa-2-partida-completa.md`
- Plano da etapa 3: `docs/planos/etapa-3-o-final.md`
- Plano da etapa 4: `docs/planos/etapa-4-categorias.md`
- Plano da etapa 5: `docs/planos/etapa-5-visual-e-som.md`, com a imagem aprovada em `docs/planos/etapa-5-visual-aprovado.webp`
- Rascunhos da etapa 5 (sons de teste, telas e nomes), fora do repositório: `C:\Users\Ana Junqueira\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_523c1371-902e-4fa6-b5b8-5a28d675845c`
- Roteiro da etapa 5, que confere som, telas e movimento no Chrome, fora do repositório: `C:\Users\Ana Junqueira\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_fd8d07de-a94e-4c98-924d-3cb0243e9c86\conferir-etapa-5.cjs`. Substitui o da etapa 4. Recebe em `ANTES` uma pasta com a versão anterior.
- Plano da etapa 6: `docs/planos/etapa-6-link-publico.md`
- Publicação: `docs/tutoriais/publicar-o-jogo.md`. Observação do jogador: `docs/tutoriais/observar-o-jogador.md`
- Histórico e lições: `docs/HISTORICO.md` e `docs/LICOES.md`
- Regras para as IAs: `AGENTS.md` e `CLAUDE.md`
- Roteiro que joga a partida e mede as telas no Chrome, fora do repositório: `C:\Users\Ana Junqueira\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_8ad8442f-809b-426f-aab9-719492d6bcff\conferir-etapa-2.cjs`. Para comparar o tamanho da TV, ele lê a versão anterior numa pasta `hoje` ao lado dele. As fotos saem na mesma pasta.
- Roteiro que confere o fim da partida e o recorde no Chrome, fora do repositório: `C:\Users\Ana Junqueira\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_4f14d67c-e70a-402a-9be3-1b22f68fda80\conferir-etapa-3.cjs`. Para comparar a tela da partida, recebe em `ANTES` uma pasta com a versão anterior.
- Roteiro que confere a escolha de categoria, os recordes e o que cabe na tela, no Chrome, fora do repositório: `C:\Users\Ana Junqueira\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_f063995a-c88d-43fc-8ffe-f52d0560f76c\conferir-etapa-4.cjs`. Substitui os das etapas 2 e 3, que esperam o jogo abrir direto na pergunta. Recebe em `ANTES` uma pasta com a versão anterior.
- Original do curso: `C:\Users\Ana Junqueira\Meu Drive\05 RECURSOS\Cursos\Hangar Dev\JOGO-QUIZ`
- Skill do PRD: `.claude/skills/criar-prd` (Claude) e `.agents/skills/criar-prd` (Codex)
- Exemplo de PRD preenchido: `PRD-exemplo-jogo.md`
- Regras da tripulação: `kit-tripulacao-claude-code/CLAUDE-tripulacao.md`

## Pendências [A DEFINIR]
Nenhuma. As faixas dos títulos ficam como estão. Se mais jogadores testarem, vale conferir se elas combinam com as pontuações.

## Próxima ação
Nenhuma obrigatória: o jogo está no ar em https://semspoiler.anajunqueiradigital.com.br. Ideias novas começam por um plano. As da lista "Fica pra depois" do PRD só entram se a Ana decidir. Todo merge na versão principal vai para o ar sozinho.
