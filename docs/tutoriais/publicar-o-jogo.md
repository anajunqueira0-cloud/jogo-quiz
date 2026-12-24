# Publicar o jogo

Passo a passo para a Ana, no computador. Conferido na documentação da Cloudflare em 24/12/2026. Os nomes dos botões podem aparecer em português ou mudar um pouco.

**Antes:** o arquivo `wrangler.jsonc` precisa estar na versão principal. É ele que diz à Cloudflare para publicar só a pasta `publico`. Sem ele, não toque em **Deploy**.

## 1. Criar o projeto na Cloudflare
1. Entre em https://dash.cloudflare.com, na conta do domínio `anajunqueiradigital.com.br`.
2. No menu, abra **Workers & Pages** e toque em **Create application**.
3. Escolha importar um repositório do GitHub. Quando ele perguntar quais repositórios liberar, marque só `jogo-quiz`.
4. Selecione `jogo-quiz`. Aparece a tela **Set up your application**.

## 2. Publicar

| Campo | O que fazer |
|---|---|
| Project name | Deixar `jogo-quiz`. Precisa ser igual ao nome no `wrangler.jsonc`. O jogador não vê |
| Build command | Deixar vazio |
| Deploy command | Deixar como vem: `npx wrangler deploy` |
| Builds para outras branches, se aparecer | Desligar |

Toque em **Deploy** e espere terminar. A Cloudflare mostra um endereço que termina em `workers.dev`. Abra e veja se o jogo aparece.

## 3. Colocar o endereço definitivo
1. No projeto, abra **Domains** (ou **Settings** > **Domains & Routes**).
2. Toque em **Add** e escolha **Custom Domain**.
3. Digite `semspoiler.anajunqueiradigital.com.br` e confirme. A Cloudflare cria o registro no DNS sozinha: não crie à mão.
4. Espere o endereço ficar ativo.

## 4. Conferir antes de mandar para alguém
- [ ] https://semspoiler.anajunqueiradigital.com.br abre o jogo no iPhone e num Android.
- [ ] Jogue uma partida, feche, abra de novo: o recorde continua no botão.
- [ ] Silencie, feche, abra de novo: continua em silêncio.
- [ ] Mande o link para você mesma no WhatsApp: aparecem o nome e a imagem.
- [ ] https://semspoiler.anajunqueiradigital.com.br/docs/PRD.md mostra "Esta página não existe".

## Bom saber
- **Merge passa a ser publicação.** Depois disso, tudo que entrar na versão principal vai para o ar sozinho.
- **Mande só o endereço definitivo.** O jogo também abre no endereço que termina em `workers.dev`, mas os recordes de um não aparecem no outro.
- **Não ligue o Web Analytics** da Cloudflare. A regra do projeto é não coletar nada do jogador.
- **Recordes no iPhone:** o Safari pode apagar o que o jogo guardou depois de 7 dias de uso do navegador sem a pessoa entrar no jogo. Segundo a equipe do Safari, essa regra não vale para o site salvo na tela de início. Se for sugerir o atalho, sugira antes da primeira partida: ele pode não mostrar os recordes já feitos no Safari.
