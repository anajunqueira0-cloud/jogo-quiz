// Mostra o jogo e recebe os toques. As regras ficam em jogo.js.
(function () {
  const CHAMADAS = {
    filmes: "Que filme é esse?",
    jogos: "Que jogo é esse?",
    series: "Que série é essa?",
  };

  const jogo = document.getElementById("jogo");
  const chamada = document.getElementById("chamada");
  const pistas = document.getElementById("pistas");
  const situacao = document.getElementById("situacao");
  const medidor = document.getElementById("medidor");
  const opcoes = document.getElementById("opcoes");
  const pedirPista = document.getElementById("pedir-pista");
  const tentarOutra = document.getElementById("tentar-outra");

  let indice = 0;
  let estado;

  function pontosEmTexto(pontos) {
    return pontos === 1 ? "1 ponto" : pontos + " pontos";
  }

  function mensagem() {
    if (!Jogo.respondida(estado)) return "Vale " + pontosEmTexto(Jogo.pontosPossiveis(estado));
    if (estado.acertou) return "Acertou! Valeu " + pontosEmTexto(estado.pontos) + ".";
    return "Errou. 0 ponto. A resposta certa é " + estado.pergunta.resposta + ".";
  }

  // Cada emoji tem uma sobra diferente em volta, que muda também entre celulares.
  // Mede o desenho e devolve quanto falta, em "em", para ele ficar no centro.
  const regua = document.createElement("canvas").getContext("2d");
  function centralizar(pista) {
    regua.font = "100px " + getComputedStyle(pistas).fontFamily;
    const m = regua.measureText(pista.textContent);
    const x = (m.width + m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2;
    const y =
      (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2 -
      (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
    if (!Number.isFinite(x + y)) return; // navegador antigo: fica sem o ajuste
    pista.style.left = x / 100 + "em";
    pista.style.top = y / 100 + "em";
  }

  function marcar(botao, sinal) {
    const marca = document.createElement("span");
    marca.className = "marca";
    marca.textContent = sinal + " ";
    botao.prepend(marca);
  }

  function mostrarPergunta() {
    estado = Jogo.novaPergunta(PERGUNTAS[indice]);
    chamada.textContent = CHAMADAS[estado.pergunta.categoria];
    pistas.textContent = "";
    opcoes.textContent = "";
    for (const opcao of estado.opcoes) {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "opcao";
      botao.textContent = opcao;
      botao.dataset.opcao = opcao;
      botao.addEventListener("click", () => {
        estado = Jogo.responder(estado, opcao);
        atualizar();
      });
      opcoes.append(botao);
    }
    atualizar();
  }

  function atualizar() {
    const acabou = Jogo.respondida(estado);

    // Só entram as pistas que faltam, para a animação tocar apenas na nova.
    const visiveis = Jogo.pistasVisiveis(estado);
    for (const emoji of visiveis.slice(pistas.children.length)) {
      const pista = document.createElement("span");
      pista.textContent = emoji;
      centralizar(pista);
      pistas.append(pista);
    }
    pistas.dataset.total = visiveis.length;

    // O medidor esvazia a cada pista e dá lugar ao resultado.
    medidor.hidden = acabou;
    [...medidor.children].forEach((barra, i) => {
      barra.classList.toggle("cheio", i < Jogo.pontosPossiveis(estado));
    });

    situacao.textContent = mensagem();
    // Muda a pose do personagem e a cor da etiqueta.
    jogo.dataset.reacao = !acabou ? "nenhuma" : estado.acertou ? "acerto" : "erro";

    for (const botao of opcoes.children) {
      const opcao = botao.dataset.opcao;
      botao.disabled = acabou;
      // Marca em texto, para acerto e erro não dependerem só da cor.
      if (acabou && opcao === estado.pergunta.resposta) {
        marcar(botao, "✓");
        botao.classList.add("certa");
      } else if (acabou && opcao === estado.escolha) {
        marcar(botao, "✗");
        botao.classList.add("errada");
      }
    }

    pedirPista.hidden = !Jogo.podePedirPista(estado);
    tentarOutra.hidden = !acabou;
  }

  pedirPista.addEventListener("click", () => {
    estado = Jogo.pedirPista(estado);
    atualizar();
  });

  // Provisório: sai na etapa 2.
  tentarOutra.addEventListener("click", () => {
    indice = (indice + 1) % PERGUNTAS.length;
    mostrarPergunta();
  });

  mostrarPergunta();
})();
