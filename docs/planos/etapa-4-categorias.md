# Plano da etapa 4: categorias e banco de perguntas

Aprovado pela Ana em 19/12/2026. As regras do app estão em `docs/PRD.md`, que vale mais do que este plano se os dois divergirem.

## Contexto
Hoje o jogo tem 10 perguntas de teste e sempre mistura tudo. Quem joga de novo vê as mesmas perguntas. Falta o que dá motivo para voltar: escolher a categoria, ter um recorde em cada uma e encontrar pergunta nova.

## Objetivo
Escolher filmes, jogos, séries ou tudo misturado, jogar, e o "Joga de novo" voltar para a escolha. Duas partidas seguidas na mesma categoria sem repetir pergunta.

## Decisões da Ana (19/12/2026)
1. **Banco com 150 perguntas**, 50 por categoria. São 5 partidas sem repetir em cada categoria e 15 em tudo misturado.
2. **Tela de escolha com o recorde no botão**, feita só com as peças que já existem.

```
      Decifra rápido
   Escolhe a categoria
  ┌──────────────────┐
  │  TV: 🎬 🎮 📺 🎲  │
  └──────────────────┘
 [ Filmes         · 40 ]
 [ Jogos          · 56 ]
 [ Séries              ]    <- sem recorde, só o nome
 [ Tudo misturado · 70 ]
```

## Escolhas da IA (a Ana pode trocar)
- O jogo abre direto na tela de escolha.
- A pergunta conta como vista quando aparece na tela. Sair no meio não gasta as outras.
- A lista de vistas é uma só: vista em "filmes" também é vista em "tudo misturado".
- Acabaram as novas: completa a partida com as vistas há mais tempo.
- "Tudo misturado" sorteia entre todas as novas, sem cota por categoria.
- A tela do fim fica igual. O recorde mostrado é o da categoria jogada.
- O recorde de "tudo misturado" que já está no celular continua valendo.

## Critérios de aceite
1. O jogo abre na tela de escolha, com as quatro categorias.
2. A partida de uma categoria só tem perguntas dela, com a chamada certa ("Que filme é esse?", "Que jogo é esse?", "Que série é essa?").
3. "Joga de novo" volta para a escolha.
4. Cada categoria tem o seu recorde. Bater um não muda os outros.
5. O botão mostra o recorde da categoria. Sem recorde, só o nome.
6. Recordes e perguntas vistas continuam depois de fechar e abrir.
7. Não repete pergunta enquanto houver nova na categoria, também depois de fechar e abrir.
8. Sem perguntas novas, a partida continua com 10, sem repetir dentro dela.
9. O banco tem 50 perguntas por categoria, cada uma com 4 pistas e 5 opções diferentes. Nenhuma resposta se repete no banco inteiro.
10. Toque duplo em "Joga de novo" não escolhe categoria sem querer.
11. Se o navegador não deixar guardar (aba anônima), o jogo funciona igual e lembra até fechar.
12. No celular ficam só os quatro recordes e a lista de vistas. Nada vai para a internet.
13. Em 320 x 568, a tela de escolha e o nome mais comprido do banco cabem sem cortar e sem rolar.
14. A tela da pergunta e a do fim continuam com o visual de hoje.

## Como escrever as perguntas
- Filmes, jogos e séries que alguém de 18 a 23 anos conheça, com o nome usado no Brasil.
- Pistas da mais difícil à mais óbvia.
- Opções erradas da mesma categoria, convincentes, mas que não sirvam para as mesmas pistas.
- Emojis simples e antigos. Sem bandeiras (no Windows viram letras) e sem emojis compostos ou muito novos (em celular antigo viram quadrado).
- As 10 perguntas de teste entram na conta, depois de revistas.
- **Prova cega:** um agente sem acesso às respostas recebe os emojis e as opções. Pergunta que ele errar ou achar ambígua é reescrita.

## Como construir

| Arquivo | O que muda |
|---|---|
| `perguntas.js` | O banco com as 150. |
| `jogo.js` | Função nova que escolhe as perguntas da partida: filtra a categoria, põe as novas na frente e completa com as vistas há mais tempo. `novaPartida`, `embaralhar` e o resto das regras são reaproveitados. |
| `vistas.js` (novo) | Ler e guardar a lista de vistas (`decifra-rapido.vistas`), com a mesma proteção de erro do `recorde.js`. |
| `recorde.js` | Um recorde por categoria: `decifra-rapido.recorde.filmes`, `.jogos`, `.series` e `.tudo` (o atual). |
| `tela.js` | Tela de escolha, marcar a pergunta como vista, "Joga de novo" volta. Reaproveita `centralizar`, `esperarSeMudou` e `aoTocarEmbaixo`. |
| `index.html` | Carrega o `vistas.js`. |
| `estilo.css` | Regras da tela de escolha. Em tela baixa, os botões ficam 2 e 2. |
| `testes/jogo.test.js` | Testes novos. O teste das "4 filmes, 3 jogos e 3 séries" vira o teste do banco. |

Continuam valendo: scripts comuns, sem `import`; textos com `textContent`; abre com dois cliques; sem rede.

## Entregas
Uma por vez, na branch `etapa-4-categorias`, com um PR só no fim. O jogo funciona depois de cada uma.
1. **Banco:** as 150 perguntas, os testes do banco e a prova cega. O jogo segue misturando tudo. Este plano e o `Comece aqui.md` entram neste primeiro commit.
2. **Regras:** sorteio por categoria sem repetir, lista de vistas e quatro recordes, com testes.
3. **Telas:** escolha de categoria e "Joga de novo" voltando para ela.
4. **Conferência e PR.**

A branch nasce da versão principal se o registro da etapa 3 já estiver lá. Se não, nasce de `registro-etapa-3`, e o registro vai junto no PR.

## Verificação
1. `node --test`: hoje passam 26. Os novos cobrem o banco (contagem, opções, resposta repetida, bandeira e emoji composto), sorteio por categoria, duas e cinco partidas sem repetir, fim das novas, quatro recordes separados, recorde antigo mantido e navegador que não deixa guardar.
2. No Chrome, em 320 x 568, 375 x 548, 375 x 667, 375 x 812 e 832 x 780: escolher cada categoria, jogar até o fim, voltar, recarregar, toque duplo e console sem erro. Repetir abrindo com dois cliques. Os roteiros das etapas 2 e 3 (caminho no `Comece aqui.md`) servem de base.
3. `@agent-revisor` com este plano e os critérios. Corrigir o que apontar.
4. Atualizar o `Comece aqui.md`, enviar a branch e abrir o PR. A Ana testa e faz o merge.
5. Depois do merge, `@agent-registro`.

**Teste da Ana:** jogar duas partidas de filmes e não ver pergunta repetida. Ver o recorde no botão. Jogar outra categoria e ver que o de filmes não mudou. Fechar, abrir e conferir os recordes. No celular, usar porta nova no primeiro teste e depois sempre o mesmo link: o recorde fica preso ao endereço.

## Fica fora desta etapa
Som, acabamento, nome definitivo, mudança nas faixas de título e tudo da lista "Fica pra depois".

## Próximo passo
Construir, começando pelo banco. A entrega 1 é criação: pede Opus. As entregas 2 a 4 são execução: o Sonnet resolve.
