# Lições

Só aprendizados reais. O mais novo fica no topo.

## Etapa 6 (24/12/2026)

**Guia escrito só pela documentação não basta: peça print a cada tela**
- Na Cloudflare, o botão "Create application" abre primeiro o Workers, que não tem campo para escolher a pasta.
- O Pages fica num link no fim da página.
- Ao guiar alguém por um painel, peça um print de cada tela antes do próximo passo.

**Separe o que vai para a internet e confira pelo link**
- Os arquivos do jogo ficam numa pasta própria, a `publico`. Só ela é publicada.
- Depois de publicar, tente abrir um documento do projeto pelo link, como `/docs/PRD.md`. Tem que aparecer "Esta página não existe".

**A sessão na nuvem não abre o site publicado**
- A rede dela não chega ao site. A conferência do link é da Ana.
- O resultado da publicação aparece nas checagens do commit, no GitHub.

## Etapa 5 (24/12/2026)

**O celular pode ampliar as letras, e o emoji cresce junto**
- No iPhone da Ana, os emojis saíram da TV. Emoji é letra, então a ampliação (`text-size-adjust`) vale para ele também.
- Os testes no Chrome não pegaram, porque não simulavam a ampliação.
- O que resolveu: travar o `text-size-adjust` em 100% e medir a ampliação na tela para desfazer (`corrigirEscala`, em `tela.js`).
- Mexeu no tamanho de letra ou de emoji? Teste também com a letra ampliada.

**Som marcado para depois precisa ser cortado**
- A revisão pediu correção nos sons entre uma tela e outra.
- Agora o jogo corta os sons ao avançar e ao sair dele.

**A trava confunde `git commit -F` com envio forçado**
- Acontece quando há `git push` na mesma linha. Ela lê o `-F` como `-f`.
- Ela também barra um comando que só escreve esse texto num documento.
- Fazer o commit e o envio em comandos separados. Para escrever sobre isso, usar o editor de arquivos.

## Etapa 4 (19/12/2026)

**Na prova cega, acertar não basta: peça que marque a dúvida**
- Um agente sem as respostas respondeu às 150 perguntas e acertou todas.
- Mesmo assim, marcou 11 como ambíguas. Só o placar não mostraria isso.

**A prova cega não pega erro de fato**
- O revisor achou a bola de vôlei nas pistas de "Top Gun: Maverick". Ela é do primeiro filme.
- Achou também nomes que não são os usados no Brasil.
- Banco de perguntas pede as duas conferências: prova cega e revisão dos fatos e nomes.

**O que o celular guarda: releia antes de gravar**
- O `vistas.js` guardava a lista na memória. Duas abas abertas apagavam as vistas uma da outra.
- Agora ele relê a cada vez.

**Teste com armazém falso: use o mesmo do começo ao fim**
- Um teste criava um armazém vazio a cada leitura e escondia o jeito real de guardar.

**A trava barra "rm -rf" mesmo em pasta temporária**

**O Python deste computador recusa `pip install`**
- Ele é do `uv`. Para gerar o QR code, funcionou `uv run --with segno python`.

## Etapa 3 (19/12/2026)

**Teste no celular: use uma porta nova e proíba guardar a tela**
- O celular mostrou a versão antiga. O servidor não recebeu nenhum pedido do aparelho.
- O endereço (porta) era o mesmo de um teste anterior, servido sem instrução sobre guardar a tela. É provável que a tela antiga fosse do teste da etapa 2, mas isso não foi comprovado.
- O que resolveu: porta nova e a instrução `Cache-Control: no-store`, que manda o navegador não guardar nada.
- Atenção: o recorde fica preso ao endereço. Em porta nova, ele começa do zero.

**Os testes das regras não leem a tela**
- `node --test` não abre o `tela.js`. Um nome repetido lá passou nos 26 testes e só o navegador pegou.
- Mexeu no `tela.js`? Abra o jogo no navegador antes de dar por pronto.

**A trava barra até comando que só lê**
- Qualquer comando com "git merge" no nome é barrado, como o `git merge-base`, que só consulta.

## Etapa 2 (19/12/2026)

**Para nada mudar de tamanho, ponha o novo por cima do que já existe**
- O placar fica por cima da linha do nome. A altura continua igual sem precisar de conta.
- O nome fica invisível, mas continua para o leitor de tela.

**A trava lê a linha de comando inteira**
- Um `rm -f` na mesma linha de um `git push` foi barrado como envio forçado.
- Rodar o envio num comando separado.

**Compare com a versão anterior pelo GitHub**
- A `main` do computador pode estar atrasada. Usar o commit que está no GitHub.

**Teste automático com toque: espere antes da foto**
- O realce do toque fica na tela por um instante e entra na comparação.

## Etapa 1 (18/12/2026)

**Visual recusado duas vezes: mostre direções, não uma aposta**
- O que resolveu: mostrar 3 direções bem diferentes, em imagem, com o jogo de verdade dentro, e deixar a Ana escolher antes de aplicar.
- Não repetir: refinar uma única direção que ela ainda não escolheu.

**Emoji tem sobra invisível em volta**
- A sobra muda de um emoji para outro. Centralizar a caixa não centraliza o desenho.
- Solução: medir o desenho e ajustar a posição. É a função `centralizar` em `tela.js`.

**Página aberta com dois cliques bloqueia módulos**
- O navegador não deixa carregar módulos (`import` e `export`) nesse caso.
- Por isso os scripts são comuns, com `<script src>`.
