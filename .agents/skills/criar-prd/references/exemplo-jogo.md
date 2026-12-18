# PRD — Quiz de treinamento

> **PRD = Documento de Requisitos do Produto.** É a ficha do seu app, com as regras escritas antes do código.
> Exemplo preenchido a partir de um pedido real do Workana (dez/2026), sem dados do cliente.

---

## 1. Ficha do app

**Frase da tarefa principal:**
O **multiplicador** abre o quiz no telão e sai com **a equipe vencedora revelada**.

| Campo | Resposta |
|---|---|
| Problema | Treinamento presencial pra público operacional é cansativo e pouco participativo. |
| Quem usa | O multiplicador. As equipes só olham o telão. |
| Tarefa principal | A frase de cima. |
| Deu certo quando | O multiplicador apresenta o quiz sozinho, do começo ao fim, sem chamar ninguém pra ajudar. |

---

## 2. O que fica pra depois

- Os outros 3 jogos (próximas entregas)
- Versão com celular, tipo Kahoot
- Animação 3D
- Login e ranking salvo online

---

## 3. Dicionário do app

| Palavra | O que significa neste app |
|---|---|
| Multiplicador | Quem apresenta e cadastra as perguntas. Só ele mexe no jogo. |
| Equipe | Quem pontua. Não guarda nome de pessoa. |
| Rodada | Uma pergunta, do telão até o ponto marcado. |
| Ponto | O que a equipe ganha ao acertar. Valor: [A DEFINIR]. |

---

## 4. Mapa de dados

| Dado | Quem cria | Quem vê | Quem edita | Sensível? |
|---|---|---|---|---|
| Perguntas e respostas | Multiplicador | Multiplicador (as equipes veem só a pergunta no telão) | Multiplicador | Não |
| Nome das equipes | Multiplicador | Todos, no telão | Multiplicador | Não |
| Placar | O jogo, quando o multiplicador marca o ponto | Todos, no telão | Multiplicador | Não |

Nenhum dado pessoal é guardado. Tudo fica no navegador do multiplicador; nada vai pra servidor.

---

## 5. Plano em etapas

1. O multiplicador cadastra as perguntas e as equipes.
2. O telão mostra uma pergunta por vez.
3. O multiplicador marca o ponto da equipe que acertou.
4. O placar soma tudo e revela a equipe vencedora.

---

## Pontos [A DEFINIR]

- Quanto vale um acerto? Todas as perguntas valem igual?
- O que acontece em caso de empate?
- Tem tempo limite por pergunta?
- Confirmar com o cliente: só telão, sem celular, nesta primeira entrega.
