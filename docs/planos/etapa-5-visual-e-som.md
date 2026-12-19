# Plano da etapa 5: visual e som

Escrito em 19/12/2026. **Aprovado pela Ana em 19/12/2026.** As regras do app estão em `docs/PRD.md`, que vale mais do que este plano se os dois divergirem.

## Contexto
O jogo já funciona inteiro: categorias, 150 perguntas, recordes e o personagem aprovado. Falta som, e três pontos do visual ainda parecem provisórios: o nome do jogo aparece pequeno na abertura, o número no botão não diz que é recorde e a tela do fim tem um vazio embaixo do sofá.

## Objetivo
O jogo responde com som e movimento a cada jogada, pode ser silenciado a qualquer momento e dá para jogar no celular com uma mão só.

## Decisões da Ana (19/12/2026)
1. **Som de videogame antigo**, com bipes curtos. Ela ouviu três estilos e escolheu este.
2. **O jogo já abre com som.**
3. **Acabamento aprovado em imagem:** `docs/planos/etapa-5-visual-aprovado.webp`. A Ana aprovou as telas de cima, do celular comum. As de baixo são a adaptação da IA para celular pequeno.
   - O botão de silenciar fica na TV, no lugar do botão giratório de cima.
   - Na abertura, o nome do jogo fica grande e "Escolhe a categoria" vem menor.
   - O botão da categoria diz "recorde 40", na linha de baixo. "Tudo misturado" cabe numa linha.
   - No fim, o título fica maior e o sofá encosta no painel.
   - Recorde novo tem chuva de pipoca.
   - Os pontos do fim sobem de 0 até o total. Quando o bônus sobe, a sequência pulsa.
4. **Nome definitivo: "Sem spoiler"**, no lugar de "Decifra rápido". Na imagem aprovada ainda aparece o nome antigo.

## Escolhas da IA (a Ana pode trocar)
- Os sons são criados por código, no próprio celular. Sem arquivo para baixar, sem licença e sem internet.
- Sem música de fundo: só efeitos.
- O primeiro som sai no primeiro toque. Os navegadores não deixam tocar antes disso.
- O som acompanha a jogada que valeu. Toque ignorado pela proteção do toque duplo não faz barulho.
- Silenciar corta na hora o que estiver tocando. Religar dá um bipe curto, para confirmar.
- Depois de ver todas as perguntas, a partida passa a sortear 10 entre as 20 vistas há mais tempo. Acaba a repetição na mesma ordem, e as 30 mais recentes da categoria continuam de fora.
- Quem pede menos movimento no celular não vê a pipoca, a contagem nem o pulso. O total aparece direto.

## Critérios de aceite
**Som**
1. Há som ao escolher a categoria, pedir pista, acertar, errar, subir o bônus, avançar, contar os pontos, terminar sem recorde e bater o recorde.
2. No acerto que sobe o bônus, o som do bônus vem depois do som do acerto, sem embolar.
3. O jogo abre com som na primeira vez.
4. O botão de silenciar aparece em todas as telas, na TV. O desenho mostra se o som está ligado ou desligado, sem depender só da cor.
5. Silenciar corta o som na hora, não muda a partida e não responde nem avança nada.
6. A escolha continua depois de fechar e abrir. Fica só no celular.
7. Se o celular não deixar tocar ou guardar, o jogo funciona igual, sem erro.
8. Depois de sair do jogo e voltar, o som continua funcionando.

**Visual**
9. A abertura, o fim sem recorde e o fim com recorde ficam como na imagem aprovada.
10. A tela da pergunta só muda no botão de silenciar e no pulso do bônus. TV, emojis e botões continuam do mesmo tamanho.
11. "Tudo misturado" cabe numa linha em 320 x 568, com recorde de dois algarismos.
12. Os cinco títulos aparecem inteiros nos cinco tamanhos de tela, sem a TV por cima.
13. A pipoca passa por trás da TV, não cobre os pontos nem impede toques, e para sozinha.
14. A contagem dura no máximo 1 segundo. Tocar em "Joga de novo" durante ela funciona e interrompe o som. Com 0 ponto, não há contagem.
15. O leitor de tela lê o total uma vez só, não cada número da contagem.

**Uma mão só**
16. Tudo que é preciso para jogar fica no painel de baixo. Só o silenciar fica fora.
17. A área de toque do silenciar tem pelo menos 44 pontos nas três poses da TV e não encosta nas opções.

**Regras**
18. Com todas as perguntas vistas, duas partidas seguidas não vêm na mesma ordem. Continua valendo: não repete pergunta enquanto houver nova, nem dentro da partida.
19. O nome "Sem spoiler" aparece na aba do navegador, na abertura e no fim.
20. Pontos, bônus, títulos e recordes guardados não mudam. Nada vai para a internet.

## Os sons
Os cinco primeiros são os que a Ana ouviu. Os outros são novos, no mesmo timbre, e ela ouve no teste. Onda quadrada, volume 0,11 a 0,12.

| Momento | Notas (Hz) | Ritmo |
|---|---|---|
| Pista | 330, 494 | 0,06 s cada, a última mais longa |
| Acertou | 587, 740, 880, 1175 | a cada 0,065 s, a última com 0,28 s |
| Errou | 311, 262, 208, 156 | a cada 0,1 s, a última com 0,3 s |
| Bônus subiu | 440, 554, 659, 880, 1109, 1319 | a cada 0,045 s, a última com 0,25 s |
| Novo recorde | 523, 523, 698, 587, 698, 880 | em 0, 0,12, 0,24, 0,46, 0,58 e 0,7 s, com a oitava de baixo em onda triangular |
| Escolher, avançar, religar o som | um bipe curto | até 0,06 s, mais baixo que os outros |
| Contagem dos pontos | bipes que sobem com o número | até 1 s, no máximo 15 bipes |
| Fim sem recorde | três notas curtas, sem tom de derrota | até 0,6 s |

Código dos testes, fora do repositório: `etapa5-sons-de-teste.js` (parte `game`), na pasta de notas indicada no `Comece aqui.md`.

## Como construir

| Arquivo | O que muda |
|---|---|
| `som.js` (novo) | Toca os efeitos e guarda ligado ou desligado em `decifra-rapido.som`. Recebe o armazém e o áudio por função, como o `recorde.js`, para poder ser testado. Retoma o áudio a cada toque. Qualquer erro vira silêncio. |
| `tela.js` | Chama os sons nas jogadas, liga o botão de silenciar, faz a contagem, a pipoca e o pulso. O botão da categoria passa a dizer "recorde 40". |
| `index.html` | Carrega o `som.js` e ganha o botão dentro de `#personagem`, fora de `#pistas`, que é lida em voz alta. |
| `estilo.css` | Botão de silenciar, abertura, botões de categoria, fim, pipoca e pulso. |
| `jogo.js` | `escolherPerguntas` sorteia entre as vistas há mais tempo. Nada mais muda nas regras. |
| `testes/jogo.test.js` | Testes do som (preferência, celular que não deixa tocar ou guardar) e do novo sorteio. |

Cuidados já medidos no rascunho:
- O botão fica em 73,2% da esquerda e 18,2% do alto de `#personagem`, com 11% de largura. Na reação a TV encolhe e o desenho chega a 40 pontos no celular pequeno: aumentar a área de toque sem aumentar o desenho.
- No fim, a TV precisa respeitar também a altura (`--lado: min(128cqw, 104cqh)`). Sem isso, ela cobre a segunda linha de "Coadjuvante carismático" em 320 x 568.
- O botão de silenciar herda o estilo geral de `button` (largura total e altura mínima): desfazer os dois.

Continuam valendo: scripts comuns, sem `import`; textos com `textContent`; abre com dois cliques; sem rede.

## Entregas
Uma por vez, na branch `etapa-5-visual-e-som`, com um PR só no fim. O jogo funciona depois de cada uma.
1. **Som:** `som.js`, o botão de silenciar, os efeitos nas jogadas e os testes. Este plano, a imagem e o `Comece aqui.md` entram neste primeiro commit.
2. **Abertura e fim:** nome grande, "recorde 40", título maior e sofá encostado.
3. **Movimento:** contagem dos pontos, pipoca e pulso do bônus, com os sons deles.
4. **Sorteio das já vistas**, com testes.
5. **Nome:** trocar para "Sem spoiler" em `index.html`, `perguntas.js` (comentário), `README.md`, `AGENTS.md`, `docs/PRD.md` (também sai dos pontos a definir), `docs/diagrama.md` e `Comece aqui.md`. O histórico e os planos antigos ficam como estão. Não trocar as chaves `decifra-rapido.*`, senão os recordes se perdem. A pasta e o repositório continuam com o nome de hoje.
6. **Conferência e PR.**

O PR 9 já está na versão principal. Esta pasta ainda está na branch `registro-etapa-4`, com o `Comece aqui.md`, este plano e a imagem sem commit. O conteúdo das duas é igual, então a branch nova pode nascer de `origin/main` levando esses arquivos. Conferir com `git status` antes.

## Verificação
1. `node --test`: hoje passam 40. Todos continuam passando, com os novos.
2. No Chrome, em 320 x 568, 375 x 548, 375 x 667, 375 x 812 e 832 x 780, e com dois cliques: jogar com e sem som, silenciar em cada tela e no meio de um efeito, recarregar, tocar em "Joga de novo" durante a contagem, os cinco títulos, menos movimento ligado, console sem erro. Usar como base o roteiro da etapa 4 (caminho no `Comece aqui.md`), que precisa de ajuste: ele espera o texto "· 40" nos botões.
3. Medir volume e duração dos sons sem caixa de som, com o áudio gravado pelo navegador. A IA não ouve: quem julga o som é a Ana.
4. `@agent-revisor` com este plano e os critérios. Corrigir o que apontar.
5. Atualizar o `Comece aqui.md`, enviar a branch e abrir o PR. A Ana testa e faz o merge.
6. Depois do merge, `@agent-registro`.

**Teste da Ana, no celular:** jogar uma partida inteira com uma mão só. Ouvir pista, acerto, erro e o fim. Silenciar no meio, fechar, abrir e ver que continua em silêncio. Bater um recorde e ver a pipoca. Se não sair som, conferir o volume e, no iPhone, a chave de silencioso ao lado da tela. No primeiro teste, usar porta nova: os recordes começam do zero nela.

## Fica fora desta etapa
Música de fundo, vibração, poses novas do personagem, mudança nas faixas de título, publicar num link (etapa 6) e tudo da lista "Fica pra depois".

## Próximo passo
Construir, pela entrega 1. É execução de visual e som já escolhidos: o Sonnet resolve, em sessão nova. Se a Ana não gostar de um som novo no teste, o ajuste volta para o Opus.
