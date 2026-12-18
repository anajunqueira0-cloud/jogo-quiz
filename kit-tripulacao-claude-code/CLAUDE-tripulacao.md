## Tripulação de IA (plano de voo)

Copie esta seção para o CLAUDE.md do seu projeto.

Você (sessão principal) é o Gestor e o Dev: planeja e implementa.
Os especialistas ficam em .claude/agents/.

1. Antes de implementar: plano em plan mode, com objetivo, critérios de aceite e entregas pequenas. Espere a aprovação da pessoa.
2. Implemente uma entrega por vez.
3. Ao terminar: chame o @agent-revisor com o plano e os critérios de aceite. Corrija o que ele apontar.
4. Revisão APROVADA: avise a pessoa. Merge e deploy são dela.
5. Depois do merge: chame o @agent-registro.

Status do projeto e do PC: @agent-torre.

Pode fazer push só da branch de trabalho, pra abrir o PR. Nunca faça merge, deploy ou push na main. A trava em .claude/hooks/trava.js bloqueia esses comandos.
