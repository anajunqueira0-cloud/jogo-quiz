# Plano da etapa 1: uma pergunta funcionando

Aprovado pela Ana em 18/12/2026. As regras do app estão em `docs/PRD.md`, que vale mais do que este plano se os dois divergirem.

## Objetivo
Abrir o jogo no navegador e responder uma pergunta, do primeiro emoji até saber se acertou.

## Critérios de aceite
1. A pergunta começa com 1 emoji, 5 opções e o aviso "vale 4 pontos".
2. Cada pista mostra mais um emoji e tira 1 ponto. Na 4ª, o botão de pista some.
3. Se acertar, aparece o acerto e quantos pontos valeu.
4. Se errar, aparecem 0 ponto e a resposta certa.
5. Depois de responder, não dá para tocar em outra opção nem pedir pista.
6. Cabe na tela do celular, sem rolar para o lado, e dá para jogar com uma mão.

## Fica fora desta etapa
As 10 perguntas seguidas, soma da partida, sequência, título, recorde, categorias, som, banco de perguntas e visual definitivo. A tela é simples de propósito.

## Como construir
HTML, CSS e JavaScript puros, sem instalar nada e sem servidor. O jogo abre com dois cliques no `index.html`.

| Arquivo | O que faz |
|---|---|
| `index.html` | A página. |
| `estilo.css` | O visual, na direção escolhida pela Ana. |
| `visual/` | As 3 poses do personagem, a letra do jogo e a licença dela. |
| `perguntas.js` | As 3 perguntas de teste. |
| `jogo.js` | As regras, sem mexer na tela. |
| `tela.js` | Mostra o jogo e recebe os toques. |
| `testes/jogo.test.js` | Testes das regras, com `node --test`. |

Cuidados técnicos:
- Não usar `import` e `export` nem `type="module"`: o navegador bloqueia módulos em página aberta com dois cliques. Usar `<script src>` comum e, em `jogo.js` e `perguntas.js`, expor também por `module.exports` quando existir, para os testes.
- Escrever textos na tela com `textContent`, nunca `innerHTML`.
- Embaralhar as opções a cada vez que a pergunta aparece, sem alterar a lista original.
- Não guardar nada no celular nesta etapa.
- Não usar emoji de bandeira: no Windows aparece como letras.
- Os botões precisam ter pelo menos 48 px de altura. Acerto e erro aparecem em texto, não só na cor.

## Perguntas de teste
Pistas na ordem em que aparecem, da mais difícil à mais óbvia.

| Categoria | Pistas | Resposta | Outras opções |
|---|---|---|---|
| Filmes | 🏙️ 📸 🧪 🕷️ | Homem-Aranha | Batman, Homem de Ferro, Deadpool, Superman |
| Jogos | 🌙 🐑 🧱 ⛏️ | Minecraft | GTA V, Free Fire, Among Us, Rocket League |
| Séries | ☎️ 🎭 🏦 💶 | La Casa de Papel | Breaking Bad, Stranger Things, Wandinha, The Walking Dead |

O botão provisório "Tentar outra" passa para a próxima pergunta de teste e volta à primeira depois da terceira. Ele sai na etapa 2.

## Verificação
1. Testes automáticos: pontos com 1, 2, 3 e 4 pistas; limite de 4 pistas; acerto; erro vale 0; segunda resposta ignorada; pista depois da resposta ignorada; 5 opções diferentes, com a certa entre elas.
2. Teste no navegador em 375 x 812 e em 320 x 568: responder certo, responder errado, pedir as 4 pistas e conferir que não há erro no console.
3. `@agent-revisor` com este plano e os critérios de aceite. Corrigir o que ele apontar.
4. Atualizar "Como abrir" no `README.md` e o `Comece aqui.md`.
5. Enviar a branch `etapa-1-uma-pergunta` e abrir um PR só. A Ana testa, aprova e faz o merge.
6. Depois do merge, `@agent-registro`.
