# Diagrama do Decifra rápido

Desenhado a partir de `docs/PRD.md`. Se os dois discordarem, vale o PRD.

## Caminho do jogador

Roxo é o que o jogador faz. Verde é o que o jogo faz.

```mermaid
flowchart TD
    CAT["Escolhe a categoria<br/>filmes, jogos, séries ou tudo misturado"]:::jogador
    CAT --> MOSTRA

    subgraph PERGUNTA["Pergunta: repete 10 vezes por partida"]
        MOSTRA["Mostra 1 emoji e 5 opções<br/>acerto vale 4 pontos"]:::jogo
        PISTA["Pede mais uma pista<br/>até 4 na tela, cada uma tira 1 ponto"]:::jogador
        RESPONDE["Responde<br/>uma tentativa só"]:::jogador
        ACERTOU["Acertou<br/>soma os pontos e aumenta a sequência"]:::jogo
        ERROU["Errou<br/>vale 0, zera a sequência e mostra a resposta"]:::jogo

        MOSTRA --> RESPONDE
        MOSTRA --> PISTA
        PISTA --> RESPONDE
        RESPONDE --> ACERTOU
        RESPONDE --> ERROU
    end

    ACERTOU --> FIM["Depois da 10ª pergunta<br/>mostra a pontuação e o título"]:::jogo
    ERROU --> FIM
    FIM --> RECORDE["Compara com o recorde da categoria<br/>só muda se ele superar"]:::jogo
    RECORDE --> DENOVO["Joga de novo<br/>volta para a escolha da categoria"]:::jogador

    style PERGUNTA fill:transparent,stroke:#878787,stroke-dasharray:5 4
    classDef jogador fill:#EEEDFE,stroke:#534AB7,color:#26215C
    classDef jogo fill:#E1F5EE,stroke:#0F6E56,color:#04342C
```

## O que fica guardado

| Só durante a partida | No celular, depois de fechar | Nunca é guardado |
|---|---|---|
| Pontos | Recorde de cada categoria | Nome, idade, e-mail, foto |
| Sequência | Perguntas já vistas | |
| Pergunta atual | Som ligado ou desligado | |

Nada vai para servidor.

## Regra do "Joga de novo"

Volta para a escolha da categoria. Decisão da Ana em 18/12/2026.
