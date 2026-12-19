// Regras de uma pergunta. Este arquivo não mexe na tela.
// Cada jogada devolve um estado novo, sem alterar o anterior.
const Jogo = (function () {
  // Posição 0 = 1 pista na tela, posição 3 = 4 pistas (tabela do PRD).
  const PONTOS = [4, 3, 2, 1];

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

  return {
    embaralhar,
    novaPergunta,
    respondida,
    pontosPossiveis,
    pistasVisiveis,
    podePedirPista,
    pedirPista,
    responder,
  };
})();

if (typeof module !== "undefined" && module.exports) module.exports = Jogo;
