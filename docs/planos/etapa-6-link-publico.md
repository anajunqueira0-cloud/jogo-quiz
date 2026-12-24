# Plano da etapa 6: no celular de um jogador de verdade

Escrito e **aprovado pela Ana em 24/12/2026.** As regras do app estão em `docs/PRD.md`, que vale mais do que este plano se os dois divergirem.

## Objetivo
O jogador abre um link e joga, sem instalar nada. A Ana observa e vê se ele começa outra partida sem ninguém sugerir.

## Decisões da Ana (24/12/2026)
- Endereço definitivo: `semspoiler.anajunqueiradigital.com.br`. Precisa valer desde o primeiro jogador, porque os recordes ficam presos ao endereço.
- Publicação no Cloudflare Pages: o DNS do domínio já está na Cloudflare e o repositório continua privado.
- Mudança durante a publicação, em 24/12/2026: a tela da Cloudflare abriu o Workers, formato que ela indica para sites novos. O jogo vai por ele, com a pasta definida no `wrangler.jsonc`. Endereço e repositório privado continuam como planejado.

## Quando começa
Depois do merge do PR 10 e do registro da etapa 5.

## Entregas
Uma por vez, com um PR só no fim.
1. **Pasta pública:** os arquivos do jogo vão para uma pasta só deles. Só ela é publicada. Documentos, testes e regras ficam fora. Ajustar os testes e o `README.md` ao novo caminho. O jogo continua abrindo com dois cliques.
2. **Cara do link:** ícone do jogo, descrição e imagem que aparece ao mandar o link no WhatsApp, feitos com o personagem que já existe.
3. **Passo a passo da publicação** para a Ana, conferido na documentação atual da Cloudflare.
4. **Roteiro de observação** para o teste com o jogador, com espaço para anotar a pontuação e conferir as faixas dos títulos.

A publicação e o endereço são configurados pela Ana. A IA não faz deploy.

## Critérios de aceite
1. O link abre no iPhone e no Android.
2. Recordes, perguntas vistas e a escolha do som continuam depois de fechar e abrir.
3. O WhatsApp mostra o nome e a imagem do jogo.
4. Documentos, testes e regras do projeto não abrem pelo link.
5. Nenhum dado do jogador vai para servidor: sem contador de visitas nem ferramenta de análise.
6. Pontos, bônus, títulos, perguntas e telas não mudam.
7. O jogador começa outra partida sem ninguém sugerir.

## Cuidados
- As respostas ficam dentro do jogo e podem ser encontradas por quem entende do assunto. Já aceito no PRD.
- O iPhone pode apagar o que o jogo guardou se a pessoa ficar muitos dias sem abrir o link. Conferir a regra atual na construção e avisar a Ana.
- Se a Cloudflare for ligada ao GitHub, cada merge na versão principal publica o jogo sozinho. Deixar isso claro no passo a passo.

## Verificação
1. `node --test` com todos os testes passando.
2. Partidas completas no Chrome, em 5 tamanhos de tela, servindo só a pasta pública.
3. `@agent-revisor` com este plano e os critérios.
4. Depois da publicação: abrir o link, conferir os critérios 1 a 5 e só então chamar o jogador.

## Fica fora desta etapa
Mudar as faixas dos títulos (depende do teste e da aprovação da Ana) e tudo da lista "Fica pra depois".
