// Efeitos de videogame antigo, criados pelo próprio celular (sem arquivo e sem
// internet), e a escolha de som ligado ou desligado.
const Som = (function () {
  const CHAVE = "decifra-rapido.som";
  // Quando o bônus sobe, o som dele espera o do acerto acabar.
  const DEPOIS_DO_ACERTO = 0.5;

  // Cada nota: [frequência em Hz, início em s, duração em s].
  function notas(lista, volume, onda = "square") {
    return lista.map(([frequencia, inicio, duracao]) => ({ frequencia, inicio, duracao, volume, onda }));
  }

  // Notas em intervalos iguais, com a última mais longa.
  function emFila(frequencias, passo, curta, ultima) {
    return frequencias.map((f, i) => [f, i * passo, i === frequencias.length - 1 ? ultima : curta]);
  }

  const EFEITOS = {
    pista: () => notas([[330, 0, 0.06], [494, 0.06, 0.09]], 0.12),
    acerto: () => notas(emFila([587, 740, 880, 1175], 0.065, 0.07, 0.28), 0.12),
    erro: () => notas(emFila([311, 262, 208, 156], 0.1, 0.1, 0.3), 0.12),
    bonus: () => notas(emFila([440, 554, 659, 880, 1109, 1319], 0.045, 0.05, 0.25), 0.11),
    // Novo recorde: a melodia e, junto, a oitava de baixo em onda triangular.
    recorde: () => {
      const melodia = [[523, 0, 0.1], [523, 0.12, 0.1], [698, 0.24, 0.2], [587, 0.46, 0.1], [698, 0.58, 0.1], [880, 0.7, 0.6]];
      const baixo = melodia.map(([f, inicio, duracao]) => [f / 2, inicio, duracao]);
      return [...notas(melodia, 0.11), ...notas(baixo, 0.14, "triangle")];
    },
    // Escolher, avançar e religar o som.
    toque: () => notas([[660, 0, 0.05]], 0.06),
    // Fim sem recorde: três notas, sem tom de derrota.
    fim: () => notas([[523, 0, 0.1], [659, 0.13, 0.1], [587, 0.26, 0.22]], 0.11),
    // Contagem dos pontos: até 15 bipes que sobem, dentro do tempo dela.
    contagem: (pontos, segundos) => {
      const total = Math.min(15, pontos);
      const passo = segundos / total;
      const bipes = Array.from({ length: total }, (_, i) => [
        Math.round(392 + (655 * i) / Math.max(1, total - 1)),
        i * passo,
        Math.min(0.045, passo * 0.8),
      ]);
      return notas(bipes, 0.08);
    },
  };

  // Recebe o armazém e o áudio por função, como o recorde.js. Qualquer erro
  // vira silêncio: o jogo segue igual.
  function criar(pegarArmazem, criarAudio) {
    let ligado = true; // o jogo abre com som
    try {
      ligado = pegarArmazem().getItem(CHAVE) !== "desligado";
    } catch {}
    let audio;
    let saida; // todos os sons passam por aqui, para dar para cortar de uma vez

    // Os navegadores só deixam tocar depois de um toque: o áudio nasce no
    // primeiro e é retomado se o celular o pausou, por exemplo ao sair do jogo.
    function retomar() {
      if (!ligado) return;
      try {
        if (!audio || audio.state === "closed") {
          audio = criarAudio();
          saida = undefined;
        }
        if (audio.state !== "running") {
          const pedido = audio.resume();
          if (pedido) pedido.catch(() => {});
        }
      } catch {}
    }

    // Chamado a cada toque. Com o áudio parado, o que ficou marcado nos toques
    // anteriores é descartado, para não sair tudo junto quando ele voltar.
    function acordar() {
      if (audio && audio.state !== "running") calar();
      retomar();
    }

    // "dados" são os que o efeito pede: a contagem leva os pontos e o tempo.
    function tocar(efeito, atraso = 0, ...dados) {
      if (!ligado) return;
      retomar();
      try {
        if (!saida) {
          saida = audio.createGain();
          saida.connect(audio.destination);
        }
        const agora = audio.currentTime + 0.03 + atraso;
        for (const nota of EFEITOS[efeito](...dados)) {
          const inicio = agora + nota.inicio;
          const fim = inicio + nota.duracao;
          const oscilador = audio.createOscillator();
          const envelope = audio.createGain();
          oscilador.type = nota.onda;
          oscilador.frequency.setValueAtTime(nota.frequencia, inicio);
          envelope.gain.setValueAtTime(0.0001, inicio);
          envelope.gain.exponentialRampToValueAtTime(nota.volume, inicio + 0.008);
          envelope.gain.setValueAtTime(nota.volume, inicio + nota.duracao * 0.7);
          envelope.gain.exponentialRampToValueAtTime(0.0001, fim);
          oscilador.connect(envelope);
          envelope.connect(saida);
          oscilador.start(inicio);
          oscilador.stop(fim + 0.02);
        }
      } catch {}
    }

    // Corta o que estiver tocando ou marcado para tocar.
    function calar() {
      try {
        if (saida) saida.disconnect();
      } catch {}
      saida = undefined;
    }

    // Liga ou desliga, guarda a escolha e devolve como ficou.
    function alternar() {
      ligado = !ligado;
      try {
        pegarArmazem().setItem(CHAVE, ligado ? "ligado" : "desligado");
      } catch {}
      if (ligado) tocar("toque"); // confirma que o som voltou
      else calar();
      return ligado;
    }

    return { ligado: () => ligado, alternar, acordar, tocar, calar };
  }

  return { criar, DEPOIS_DO_ACERTO };
})();

if (typeof module !== "undefined" && module.exports) module.exports = Som;
