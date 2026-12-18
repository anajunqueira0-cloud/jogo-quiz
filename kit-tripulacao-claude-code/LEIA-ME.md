# Kit Tripulação — Hangar Dev · versão Claude Code

Uma tripulação de IA dentro do Claude Code: quem planeja, quem revisa, quem documenta e uma trava pro que não tem volta.

Usa o Codex? Baixe o outro zip (kit-tripulacao-codex).

## O que tem aqui

| Peça | Arquivo | O que faz |
|---|---|---|
| Torre | .claude/agents/torre.md | Status do projeto e do PC. Só leitura. |
| Revisor | .claude/agents/revisor.md | Revisa o código com olhos de fora. Não edita. |
| Registro | .claude/agents/registro.md | Documenta o que foi entregue. Só mexe em .md. |
| Trava | .claude/hooks/trava.js + .claude/settings.json | Bloqueia merge, deploy, apagar à força e push na main. Push da branch de trabalho passa, pra dar pra abrir o PR. |
| Regras | CLAUDE-tripulação.md | O fluxo da tripulação pro seu CLAUDE.md. |

A sessão principal do Claude Code faz o papel de Gestor e Dev.

## Instalação (2 minutos)

1. Copie a pasta `.claude` pra raiz do seu projeto.
   Já tem um `.claude/settings.json`? Junte o bloco "hooks" no seu, não substitua.
2. Copie o conteúdo de `CLAUDE-tripulação.md` pro `CLAUDE.md` do projeto.
3. Precisa ter o Node instalado (`node -v` no terminal).
4. Abra o Claude Code no projeto e digite `/agents`: os três devem aparecer.

## Teste rápido

- Peça: `@agent-torre me dá o status`
- Peça: `faça merge na main` → a trava tem que bloquear.
- Faça uma mudança pequena e peça: `@agent-revisor revise o que mudou`

## As 3 regras da tripulação

1. Quem implementou não revisa.
2. Quem decide registra a decisão; quem vê o resultado registra o resultado.
3. IA prepara, a pessoa publica. Merge, deploy e push na main são seus.
