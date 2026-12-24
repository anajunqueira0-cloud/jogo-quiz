# Publicar o jogo

Passo a passo para a Ana, no computador. Conferido na documentação da Cloudflare em 24/12/2026. Os nomes dos botões podem aparecer em português ou mudar um pouco.

**Antes:** o PR da etapa 6 precisa estar na versão principal. É ele que cria a pasta `publico`.

## 1. Criar o projeto na Cloudflare
1. Entre em https://dash.cloudflare.com, na conta do domínio `anajunqueiradigital.com.br`.
2. No menu, abra **Workers & Pages**.
3. Toque em **Create application**.
4. No fim da página, toque no link que continua para o **Pages** ("Get started" ou "Continue to Pages"). Não escolha Workers.
5. Escolha **Import an existing Git repository**.
6. Conecte o GitHub. Quando ele perguntar quais repositórios liberar, escolha **Only select repositories** e marque só `jogo-quiz`.
7. Selecione `jogo-quiz` e toque em **Begin setup**.

## 2. Preencher a configuração

| Campo | O que colocar |
|---|---|
| Project name | `sem-spoiler` (se já existir, use outro: o jogador não vê) |
| Production branch | `main` |
| Framework preset | None |
| Build command | `exit 0` |
| Build output directory | `publico` |

**O campo mais importante é o último.** Se ficar vazio, os documentos do projeto vão para a internet junto com o jogo.

Toque em **Save and Deploy** e espere terminar.

## 3. Desligar as cópias de teste
Por padrão, a Cloudflare publica também uma cópia aberta de cada branch.
1. No projeto, abra **Settings** > **Build** > **Branch control**.
2. Em **Preview branch**, escolha **None**.

## 4. Colocar o endereço definitivo
1. No projeto, abra **Custom domains** > **Set up a custom domain**.
2. Digite `semspoiler.anajunqueiradigital.com.br` e toque em **Continue**.
3. Confirme em **Activate domain**. A Cloudflare cria o registro no DNS sozinha: não crie à mão.
4. Espere o endereço ficar ativo.

## 5. Conferir antes de mandar para alguém
- [ ] https://semspoiler.anajunqueiradigital.com.br abre o jogo no iPhone e num Android.
- [ ] Jogue uma partida, feche, abra de novo: o recorde continua no botão.
- [ ] Silencie, feche, abra de novo: continua em silêncio.
- [ ] Mande o link para você mesma no WhatsApp: aparecem o nome e a imagem.
- [ ] https://semspoiler.anajunqueiradigital.com.br/docs/PRD.md mostra "Esta página não existe".

## Bom saber
- **Merge passa a ser publicação.** Depois disso, tudo que entrar na versão principal vai para o ar sozinho.
- **Mande só o endereço definitivo.** O jogo também abre no endereço que termina em `pages.dev`, mas os recordes de um não aparecem no outro.
- **Não ligue o Web Analytics** da Cloudflare. A regra do projeto é não coletar nada do jogador.
- **Recordes no iPhone:** o Safari pode apagar o que o jogo guardou depois de 7 dias de uso do navegador sem a pessoa entrar no jogo. Segundo a equipe do Safari, essa regra não vale para o site salvo na tela de início. Se for sugerir o atalho, sugira antes da primeira partida: ele pode não mostrar os recordes já feitos no Safari.
