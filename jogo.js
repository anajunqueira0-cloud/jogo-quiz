// Regras da pergunta e da partida. Este arquivo não mexe na tela.
// Cada jogada devolve um estado novo, sem alterar o anterior.
const Jogo = (function () {
  // Posição 0 = 1 pista na tela, posição 3 = 4 pistas (tabela do PRD).
  const PONTOS = [4, 3, 2, 1];
  const PERGUNTAS_POR_PARTIDA = 10;
  // Sem perguntas novas, o sorteio é entre as vistas há mais tempo.
  const SORTEAR_ENTRE = 20;
  // 10 acertos sem pista, com o bônus da sequência.
  const PONTUACAO_MAXIMA = 92;
  // Faixas do PRD, da mais alta para a mais baixa: pontuação mínima e título.
  const TITULOS = [
    [70, "Oscar de viciado em tela"],
    [45, "Roubou a cena"],
    [25, "Coadjuvante carismático"],
    [10, "Figurante sem fala"],
    [0, "Dormiu no trailer"],
  ];

  // Embaralha uma cópia (Fisher-Yates). A lista original fica como está.
  function embaralhar(lista, sortear = Math.random) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(sortear() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  function novaPergunta(pergunta, sortear) {
    return {
      pergunta,
      opcoes: embaralhar([pergunta.resposta, ...pergunta.outras], sortear),
      pistasNaTela: 1,
      escolha: null,
      acertou: null,
      pontos: 0,
    };
  }

  function respondida(estado) {
    return estado.escolha !== null;
  }

  // Quanto vale acertar agora.
  function pontosPossiveis(estado) {
    return PONTOS[estado.pistasNaTela - 1];
  }

  function pistasVisiveis(estado) {
    return estado.pergunta.pistas.slice(0, estado.pistasNaTela);
  }

  function podePedirPista(estado) {
    return !respondida(estado) && estado.pistasNaTela < estado.pergunta.pistas.length;
  }

  function pedirPista(estado) {
    if (!podePedirPista(estado)) return estado;
    return { ...estado, pistasNaTela: estado.pistasNaTela + 1 };
  }

  // Uma tentativa só: depois da primeira resposta, nada muda.
  function responder(estado, opcao) {
    if (respondida(estado) || !estado.opcoes.includes(opcao)) return estado;
    const acertou = opcao === estado.pergunta.resposta;
    return { ...estado, escolha: opcao, acertou, pontos: acertou ? pontosPossiveis(estado) : 0 };
  }

  // Bônus da sequência (tabela do PRD). Recebe os acertos seguidos já com o atual.
  function multiplicador(acertosSeguidos) {
    if (acertosSeguidos >= 6) return 3;
    if (acertosSeguidos >= 3) return 2;
    return 1;
  }

  // As 10 da partida. As novas vêm na frente, sorteadas. Se faltarem, completa
  // com as vistas há mais tempo. Sem nenhuma nova, sorteia 10 entre as 20 vistas
  // há mais tempo, para as partidas não voltarem na mesma ordem. "vistas" são
  // respostas, da mais antiga para a mais recente. Na categoria "tudo" entra o
  // banco inteiro.
  function escolherPerguntas(banco, categoria = "tudo", vistas = [], sortear) {
    const daCategoria = categoria === "tudo" ? banco : banco.filter((p) => p.categoria === categoria);
    const quando = new Map(vistas.map((resposta, i) => [resposta, i]));
    const novas = daCategoria.filter((p) => !quando.has(p.resposta));
    const repetidas = daCategoria
      .filter((p) => quando.has(p.resposta))
      .sort((a, b) => quando.get(a.resposta) - quando.get(b.resposta));
    const fila = novas.length
      ? [...embaralhar(novas, sortear), ...repetidas]
      : embaralhar(repetidas.slice(0, SORTEAR_ENTRE), sortear);
    return fila.slice(0, PERGUNTAS_POR_PARTIDA);
  }

  // A partida é um estado só: perguntas sorteadas, posição, pergunta atual,
  // sequência, pontos ganhos na pergunta e pontuação.
  function novaPartida(banco, sortear, categoria, vistas) {
    const perguntas = escolherPerguntas(banco, categoria, vistas, sortear);
    return {
      perguntas,
      posicao: 0,
      atual: novaPergunta(perguntas[0], sortear),
      sequencia: 0,
      ganhos: 0,
      pontuacao: 0,
      fim: false,
    };
  }

  // Quanto o próximo acerto multiplica os pontos.
  function bonus(partida) {
    return multiplicador(partida.sequencia + 1);
  }

  // Quanto vale acertar agora, já com o bônus.
  function valendo(partida) {
    return pontosPossiveis(partida.atual) * bonus(partida);
  }

  // Cada pista tira 1 ponto, que o bônus também multiplica.
  function custoDaPista(partida) {
    return bonus(partida);
  }

  function pedirPistaNaPartida(partida) {
    const atual = pedirPista(partida.atual);
    return atual === partida.atual ? partida : { ...partida, atual };
  }

  function responderNaPartida(partida, opcao) {
    const atual = responder(partida.atual, opcao);
    if (atual === partida.atual) return partida;
    const sequencia = atual.acertou ? partida.sequencia + 1 : 0;
    const ganhos = atual.pontos * multiplicador(sequencia);
    return { ...partida, atual, sequencia, ganhos, pontuacao: partida.pontuacao + ganhos };
  }

  function ultimaPergunta(partida) {
    return partida.posicao === partida.perguntas.length - 1;
  }

  // Só avança com a pergunta respondida. Depois da última, a partida acaba.
  function avancar(partida, sortear) {
    if (partida.fim || !respondida(partida.atual)) return partida;
    if (ultimaPergunta(partida)) return { ...partida, fim: true };
    const posicao = partida.posicao + 1;
    const atual = novaPergunta(partida.perguntas[posicao], sortear);
    return { ...partida, posicao, atual, ganhos: 0 };
  }

  // O apelido do fim, conforme a pontuação.
  function titulo(pontos) {
    return TITULOS.find(([minimo]) => pontos >= minimo)[1];
  }

  // O recorde só muda quando a pontuação é maior. Sem recorde, o anterior é 0.
  function compararRecorde(anterior, pontos) {
    const superou = pontos > anterior;
    return { recorde: superou ? pontos : anterior, superou };
  }

  return {
    PONTUACAO_MAXIMA,
    titulo,
    compararRecorde,
    embaralhar,
    novaPergunta,
    respondida,
    pontosPossiveis,
    pistasVisiveis,
    podePedirPista,
    pedirPista,
    responder,
    escolherPerguntas,
    novaPartida,
    bonus,
    valendo,
    custoDaPista,
    pedirPistaNaPartida,
    responderNaPartida,
    ultimaPergunta,
    avancar,
  };
})();

if (typeof module !== "undefined" && module.exports) module.exports = Jogo;
