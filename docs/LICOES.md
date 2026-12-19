# Lições

Só aprendizados reais. O mais novo fica no topo.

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
