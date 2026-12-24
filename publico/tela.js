// Mostra o jogo e recebe os toques. As regras ficam em jogo.js.
(function () {
  const CHAMADAS = {
    filmes: "Que filme é esse?",
    jogos: "Que jogo é esse?",
    series: "Que série é essa?",
  };

  // Desenhos na TV na tela de escolha: filmes, jogos, séries e tudo misturado.
  const EMOJIS_DA_ESCOLHA = ["🎬", "🎮", "📺", "🎲"];

  // Tempo em que o botão de baixo ignora toques, para o toque duplo não passar.
  const ESPERA_MS = 600;
  // No fim a espera é menor, para dar para tocar em "Joga de novo" no meio da
  // contagem. Ainda é mais longa do que um toque duplo.
  const ESPERA_NO_FIM_MS = 400;
  const CONTAGEM_MS = 900;

  // Cada pipoca: distância da esquerda (%), tamanho, giro, atraso e queda (s).
  const PIPOCAS = [
    [4, 34, -20, 0, 1.9], [84, 30, 25, 0.1, 2.1], [26, 26, 60, 0.25, 1.8], [64, 34, -35, 0.15, 2],
    [94, 26, 10, 0.45, 1.8], [1, 28, 40, 0.6, 2], [46, 24, 0, 0.35, 2.2], [12, 24, 15, 0.8, 1.9],
    [76, 22, 50, 0.7, 1.8], [36, 30, -10, 0.9, 2], [56, 22, 30, 0.55, 2.1], [18, 32, -45, 0.4, 1.7],
    [70, 26, 70, 0.95, 1.9], [90, 32, -60, 0.85, 2.2],
  ];

  const jogo = document.getElementById("jogo");
  const numero = document.getElementById("numero");
  const sequencia = document.getElementById("sequencia");
  const pontuacao = document.getElementById("pontuacao");
  const chamada = document.getElementById("chamada");
  const pistas = document.getElementById("pistas");
  const situacao = document.getElementById("situacao");
  const medidor = document.getElementById("medidor");
  const opcoes = document.getElementById("opcoes");
  const pedirPista = document.getElementById("pedir-pista");
  const custo = pedirPista.querySelector("small");
  const proxima = document.getElementById("proxima");
  const categorias = document.querySelectorAll("#categorias button");
  const botaoSom = document.getElementById("som");
  const chuva = document.getElementById("chuva");
  // Quem pede menos movimento não vê a contagem nem a pipoca (o pulso sai no CSS).
  const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");

  const som = Som.criar(
    () => localStorage,
    () => new (window.AudioContext || window.webkitAudioContext)()
  );
  const vistas = Vistas.criar(() => localStorage);
  // Um recorde por categoria. Cada um é criado uma vez só, para lembrar o valor
  // até fechar quando o navegador não deixa guardar.
  const recordes = {};
  for (const { dataset } of categorias) {
    recordes[dataset.categoria] = Recorde.criar(() => localStorage, Jogo.PONTUACAO_MAXIMA, dataset.categoria);
  }

  let partida; // vazia na tela de escolha
  let categoria;
  let botaoDeBaixo; // o que o botão de baixo está mostrando
  let livreEm = 0;
  let opcoesLivresEm = 0;
  let quadro; // a contagem dos pontos em andamento

  function pontosEmTexto(pontos) {
    return pontos === 1 ? "1 ponto" : pontos + " pontos";
  }

  function mensagem() {
    const estado = partida.atual;
    if (!Jogo.respondida(estado)) return "Vale " + pontosEmTexto(Jogo.valendo(partida));
    if (estado.acertou) return "Acertou! Valeu " + pontosEmTexto(partida.ganhos) + ".";
    return "Errou. 0 ponto. A resposta certa é " + estado.pergunta.resposta + ".";
  }

  // Alguns celulares ampliam as letras da página, e o emoji, que é letra, sairia
  // da TV. Mede quanto uma letra de 100 pontos ocupa e guarda a correção.
  function corrigirEscala() {
    const prova = document.createElement("div");
    prova.style.cssText = "position:absolute;visibility:hidden;font-size:100px;line-height:1";
    prova.textContent = "A";
    jogo.append(prova);
    const altura = prova.getBoundingClientRect().height;
    prova.remove();
    if (altura > 0) jogo.style.setProperty("--escala", 100 / altura);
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
    const estado = partida.atual;
    // Conta como vista quando aparece: sair no meio não gasta as outras.
    vistas.marcar(estado.pergunta.resposta);
    chamada.textContent = CHAMADAS[estado.pergunta.categoria];
    sequencia.classList.remove("pulsa");
    pistas.textContent = "";
    opcoes.textContent = "";
    for (const opcao of estado.opcoes) {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "opcao";
      botao.textContent = opcao;
      botao.dataset.opcao = opcao;
      botao.addEventListener("click", () => {
        // Toque duplo na categoria não responde a primeira pergunta.
        if (performance.now() < opcoesLivresEm) return;
        const antes = partida;
        partida = Jogo.responderNaPartida(partida, opcao);
        if (partida === antes) return;
        atualizar();
        som.tocar(partida.atual.acertou ? "acerto" : "erro");
        // O bônus subiu: som depois do acerto e a sequência pulsa junto.
        if (Jogo.bonus(partida) > Jogo.bonus(antes)) {
          som.tocar("bonus", Som.DEPOIS_DO_ACERTO);
          sequencia.classList.add("pulsa");
        }
      });
      opcoes.append(botao);
    }
    atualizar();
  }

  function mostrarPlacar() {
    const bonus = Jogo.bonus(partida);
    numero.textContent = partida.posicao + 1 + " de " + partida.perguntas.length;
    sequencia.textContent = "Sequência " + partida.sequencia + (bonus > 1 ? " ×" + bonus : "");
    sequencia.classList.toggle("ativo", bonus > 1);
    pontuacao.textContent = pontosEmTexto(partida.pontuacao);
  }

  // Sempre que o botão de baixo muda de função ou mostra uma pista, ele espera.
  // Não usa "disabled", para não piscar nem mudar de cor.
  function esperarSeMudou(espera = ESPERA_MS) {
    const agora = partida
      ? [partida.fim, partida.posicao, partida.atual.pistasNaTela, Jogo.respondida(partida.atual)].join()
      : "escolha";
    if (botaoDeBaixo !== undefined && agora !== botaoDeBaixo) livreEm = performance.now() + espera;
    botaoDeBaixo = agora;
  }

  function aoTocarEmbaixo(botao, fazer) {
    botao.addEventListener("click", () => {
      if (performance.now() >= livreEm) fazer();
    });
  }

  function atualizar() {
    const estado = partida.atual;
    const acabou = Jogo.respondida(estado);
    jogo.dataset.tela = "partida";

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

    mostrarPlacar();
    pedirPista.hidden = !Jogo.podePedirPista(estado);
    custo.textContent = "custa " + pontosEmTexto(Jogo.custoDaPista(partida));
    proxima.textContent = Jogo.ultimaPergunta(partida) ? "Ver pontuação" : "Próxima";
    proxima.hidden = !acabou;
    esperarSeMudou();
  }

  // Compara com o recorde e guarda se superou. Chamar uma vez por partida.
  function fecharRecorde() {
    const recorde = recordes[categoria];
    const resultado = Jogo.compararRecorde(recorde.ler(), partida.pontuacao);
    if (resultado.superou) recorde.guardar(resultado.recorde);
    return resultado;
  }

  function fraseDoRecorde({ recorde, superou }) {
    if (recorde === Jogo.PONTUACAO_MAXIMA) return "Recorde máximo: " + recorde;
    return superou ? "Novo recorde!" : "Recorde para superar: " + recorde;
  }

  // Os pontos sobem de 0 até o total.
  function contar(numeroNaTV, pontos) {
    const inicio = performance.now();
    function passo() {
      const parte = Math.min(1, (performance.now() - inicio) / CONTAGEM_MS);
      numeroNaTV.textContent = Math.round(pontos * parte);
      if (parte < 1) quadro = requestAnimationFrame(passo);
    }
    passo();
  }

  // A pipoca cai uma vez e some por baixo, sem repetir.
  function chover(atraso) {
    for (const [esquerda, tamanho, giro, espera, queda] of PIPOCAS) {
      const pipoca = document.createElement("i");
      pipoca.style.left = esquerda + "%";
      pipoca.style.width = tamanho + "px";
      pipoca.style.setProperty("--giro", giro + "deg");
      pipoca.style.animationDelay = atraso + espera + "s";
      pipoca.style.animationDuration = queda + "s";
      chuva.append(pipoca);
    }
  }

  // Fim da partida: título no alto, pontos na TV e o recorde na etiqueta.
  function mostrarFim() {
    const recorde = fecharRecorde();
    jogo.dataset.tela = "fim";
    chamada.textContent = Jogo.titulo(partida.pontuacao);
    situacao.textContent = fraseDoRecorde(recorde);
    // Desliga a reação da última pergunta antes, para a comemoração tocar de novo.
    jogo.dataset.reacao = "nenhuma";
    if (recorde.superou) {
      void jogo.offsetWidth;
      jogo.dataset.reacao = "acerto";
    }

    const pontos = partida.pontuacao;
    const total = document.createElement("strong");
    total.textContent = pontos;
    const palavra = document.createElement("small");
    palavra.textContent = pontos === 1 ? "ponto" : "pontos";
    // O leitor de tela lê só o total pronto, não cada número da contagem.
    total.setAttribute("aria-hidden", "true");
    palavra.setAttribute("aria-hidden", "true");
    const lido = document.createElement("b");
    lido.className = "so-leitor";
    lido.textContent = pontosEmTexto(pontos);
    const resultado = document.createElement("span");
    resultado.append(total, " ", palavra, lido);

    delete pistas.dataset.total;
    pistas.textContent = "";
    pistas.append(resultado);

    proxima.textContent = "Joga de novo";
    esperarSeMudou(ESPERA_NO_FIM_MS);

    // Primeiro a contagem (no máximo 1 s). Depois o som do fim e, no recorde, a pipoca.
    const duracao = pontos > 0 && !menosMovimento.matches ? CONTAGEM_MS : 0;
    if (duracao) {
      contar(total, pontos);
      som.tocar("contagem", 0, pontos, duracao / 1000);
    }
    const depois = duracao ? duracao / 1000 + 0.1 : 0;
    som.tocar(recorde.superou ? "recorde" : "fim", depois);
    if (recorde.superou && !menosMovimento.matches) chover(duracao / 1000);
  }

  // Escolha da categoria: a TV mostra os quatro desenhos e cada botão, o recorde.
  function mostrarEscolha() {
    cancelAnimationFrame(quadro);
    chuva.textContent = "";
    sequencia.classList.remove("pulsa");
    partida = undefined;
    jogo.dataset.tela = "escolha";
    jogo.dataset.reacao = "nenhuma";
    chamada.textContent = "Escolha a categoria";

    pistas.textContent = "";
    pistas.dataset.total = EMOJIS_DA_ESCOLHA.length;
    for (const emoji of EMOJIS_DA_ESCOLHA) {
      const desenho = document.createElement("span");
      desenho.setAttribute("aria-hidden", "true");
      desenho.textContent = emoji;
      centralizar(desenho);
      pistas.append(desenho);
    }

    for (const botao of categorias) {
      const recorde = recordes[botao.dataset.categoria].ler();
      botao.querySelector("small").textContent = recorde ? "recorde " + recorde : "";
      botao.setAttribute("aria-label", botao.firstChild.textContent.trim() + (recorde ? ", recorde " + recorde : ""));
    }
    esperarSeMudou();
  }

  function comecar(escolhida) {
    categoria = escolhida;
    partida = Jogo.novaPartida(PERGUNTAS, Math.random, categoria, vistas.ler());
    mostrarPergunta();
    opcoesLivresEm = livreEm;
    som.tocar("toque");
  }

  for (const botao of categorias) {
    aoTocarEmbaixo(botao, () => comecar(botao.dataset.categoria));
  }

  aoTocarEmbaixo(pedirPista, () => {
    partida = Jogo.pedirPistaNaPartida(partida);
    atualizar();
    som.tocar("pista");
  });

  aoTocarEmbaixo(proxima, () => {
    som.calar(); // o bônus ou a comemoração não passam para a tela seguinte
    if (partida.fim) {
      mostrarEscolha();
      som.tocar("toque");
      return;
    }
    partida = Jogo.avancar(partida);
    if (partida.fim) return mostrarFim(); // o fim tem os sons dele
    mostrarPergunta();
    som.tocar("toque");
  });

  // O desenho do botão e o nome dele para o leitor de tela.
  function mostrarSom() {
    botaoSom.dataset.ligado = som.ligado() ? "sim" : "nao";
    botaoSom.setAttribute("aria-label", som.ligado() ? "Silenciar" : "Ligar o som");
  }
  botaoSom.addEventListener("click", () => {
    som.alternar();
    mostrarSom();
  });
  // Cada toque retoma o áudio, caso o celular o tenha pausado. Ao sair do jogo,
  // o que estava tocando é descartado, para não voltar depois.
  document.addEventListener("click", som.acordar, true);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) som.calar();
  });

  corrigirEscala();
  // O celular pode mudar o tamanho da letra com o jogo aberto.
  window.addEventListener("resize", corrigirEscala);
  document.addEventListener("visibilitychange", corrigirEscala);
  mostrarSom();
  mostrarEscolha();
})();
