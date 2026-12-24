# Publicar o jogo

O jogo está no ar desde 24/12/2026, em https://semspoiler.anajunqueiradigital.com.br, pelo Cloudflare Pages. Este guia registra como foi feito, para o caso de precisar refazer.

## Como atualizar o jogo
Fazer o merge de um PR na versão principal. A Cloudflare publica sozinha em um ou dois minutos.

## 1. Criar o projeto na Cloudflare
1. Entre em https://dash.cloudflare.com, na conta do domínio `anajunqueiradigital.com.br`.
2. No menu, abra **Workers & Pages** e toque em **Create application**.
3. A primeira tela é do **Workers**, e não serve: ela não tem o campo da pasta. No fim da página, toque no link que leva ao **Pages**.
4. Escolha importar um repositório do GitHub, libere só `jogo-quiz` e selecione-o. Aparece a tela **Set up builds and deployments**.

## 2. Publicar

| Campo | O que colocar |
|---|---|
| Project name | `jogo-quiz` |
| Production branch | `main` |
| Framework preset | `None` |
| Build command | `exit 0` |
| Build output directory | `publico` |

**O campo mais importante é o último.** Sem ele, os documentos do projeto podem ir para a internet junto com o jogo.

Toque em **Save and Deploy** e espere terminar.

## 3. Endereço definitivo e cópias de teste
1. No projeto, abra **Custom domains** > **Set up a custom domain**.
2. Digite `semspoiler.anajunqueiradigital.com.br`, toque em **Continue** e confirme em **Activate domain**. O DNS é criado sozinho.
3. Em **Settings** > **Build** > **Branch control**, mude **Preview branch** para **None**. Sem isso, a Cloudflare publica uma cópia aberta de cada branch.

## 4. Conferir antes de mandar para alguém
- [ ] https://semspoiler.anajunqueiradigital.com.br abre o jogo no iPhone e num Android.
- [ ] Jogue uma partida, feche, abra de novo: o recorde continua no botão.
- [ ] Silencie, feche, abra de novo: continua em silêncio.
- [ ] Mande o link para você mesma no WhatsApp: aparecem o nome e a imagem.
- [ ] https://semspoiler.anajunqueiradigital.com.br/docs/PRD.md mostra "Esta página não existe".

## Bom saber
- **Merge é publicação.** Tudo que entrar na versão principal vai para o ar sozinho.
- **Mande só o endereço definitivo.** O jogo também abre no endereço que termina em `pages.dev`, mas os recordes de um não aparecem no outro.
- **Não ligue o Web Analytics** da Cloudflare. A regra do projeto é não coletar nada do jogador.
- **Recordes no iPhone:** o Safari pode apagar o que o jogo guardou depois de 7 dias de uso do navegador sem a pessoa entrar no jogo. Segundo a equipe do Safari, essa regra não vale para o site salvo na tela de início. Se for sugerir o atalho, sugira antes da primeira partida: ele pode não mostrar os recordes já feitos no Safari.
