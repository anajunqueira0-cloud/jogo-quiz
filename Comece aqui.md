# Decifra rápido: jogo quiz (Hangar Dev)

## Objetivo
Projeto do curso Hangar Dev. Quiz de decifrar emojis de filmes, jogos e séries, para meninos de 18 a 23 anos jogarem sozinhos no celular. As regras completas estão em `docs/PRD.md`.

## Decisões da Ana
- 18/12/2026: o projeto fica nesta pasta, fora do Google Drive.
- 18/12/2026: o app é um quiz de decifrar emojis, para meninos de 18 a 23 anos, com filmes, jogos e séries que eles possam conhecer.
- 18/12/2026: nome provisório do app: "Decifra rápido".
- 18/12/2026: mecânica aprovada: pistas que se revelam (cada nova pista vale menos pontos), sequência de acertos que multiplica os pontos e título engraçado no fim. Pontos, bônus e títulos estão no dicionário do PRD.
- 18/12/2026: sem etapa de conferência das perguntas pela Ana. A IA cria e responde por elas.

## Situação atual
- 18/12/2026, Claude (Opus), concluído: kit do curso copiado do Drive, 19 arquivos idênticos ao original. Trava testada com pedidos simulados: bloqueia `git merge` e libera `git status` e `npm run dev`.
- 18/12/2026, Claude (Opus): as 5 partes do PRD foram confirmadas pela Ana e estão em `docs/PRD.md`. Estrutura criada: `AGENTS.md`, `CLAUDE.md` (com as regras da tripulação), `README.md`, `.gitignore` e `.env.example`.
- 18/12/2026, Claude (Opus): Git criado nesta pasta e repositório privado `anajunqueira0-cloud/jogo-quiz` criado no GitHub. O primeiro envio é da Ana, porque a trava não deixa a IA enviar para a versão principal.
- Ainda não existe código do app.

## Trabalho em andamento
Nada reservado.

## Materiais
- Código no GitHub, privado: https://github.com/anajunqueira0-cloud/jogo-quiz
- PRD, a fonte da verdade: `docs/PRD.md`
- Regras para as IAs: `AGENTS.md` e `CLAUDE.md`
- Original do curso: `C:\Users\Ana Junqueira\Meu Drive\05 RECURSOS\Cursos\Hangar Dev\JOGO-QUIZ`
- Skill do PRD: `.claude/skills/criar-prd` (Claude) e `.agents/skills/criar-prd` (Codex)
- Exemplo de PRD preenchido: `PRD-exemplo-jogo.md`
- Regras da tripulação: `kit-tripulacao-claude-code/CLAUDE-tripulacao.md`

## Pendências [A DEFINIR]
- Nome definitivo do app.
- Tamanho do banco de perguntas (sugestão da IA: 50 por categoria, 150 no total).
- Faixas de pontuação dos títulos: conferir no primeiro teste com jogador.

## Próxima ação
1. Conferir se o primeiro envio chegou ao GitHub (a página do repositório deve mostrar os arquivos).
2. Desenhar o diagrama do app a partir de `docs/PRD.md`, para a Ana conferir.
3. Construir a etapa 1 do plano: uma pergunta funcionando.
