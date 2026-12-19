# Histórico

Uma entrada por entrega. A mais nova fica no topo.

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
