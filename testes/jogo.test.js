const { test } = require("node:test");
const assert = require("node:assert/strict");
const Jogo = require("../publico/jogo.js");
const PERGUNTAS = require("../publico/perguntas.js");
const Recorde = require("../publico/recorde.js");
const Vistas = require("../publico/vistas.js");
const Som = require("../publico/som.js");

const pergunta = PERGUNTAS[0];
const errada = pergunta.outras[0];

function comPistas(total) {
  let estado = Jogo.novaPergunta(pergunta);
  for (let i = 1; i < total; i++) estado = Jogo.pedirPista(estado);
  return estado;
}

test("a pergunta começa com 1 pista e vale 4 pontos", () => {
  const estado = Jogo.novaPergunta(pergunta);
  assert.deepEqual(Jogo.pistasVisiveis(estado), [pergunta.pistas[0]]);
  assert.equal(Jogo.pontosPossiveis(estado), 4);
});

test("acertar vale 4, 3, 2 e 1 ponto conforme as pistas na tela", () => {
  for (const [pistas, pontos] of [[1, 4], [2, 3], [3, 2], [4, 1]]) {
    const estado = Jogo.responder(comPistas(pistas), pergunta.resposta);
    assert.equal(Jogo.pistasVisiveis(estado).length, pistas);
    assert.equal(estado.acertou, true);
    assert.equal(estado.pontos, pontos);
  }
});

test("o limite é de 4 pistas", () => {
  const estado = comPistas(4);
  assert.equal(Jogo.podePedirPista(estado), false);
  assert.equal(Jogo.pedirPista(estado).pistasNaTela, 4);
  assert.equal(Jogo.pontosPossiveis(estado), 1);
});

test("errar vale 0 ponto", () => {
  const estado = Jogo.responder(Jogo.novaPergunta(pergunta), errada);
  assert.equal(estado.acertou, false);
  assert.equal(estado.pontos, 0);
});

test("a segunda resposta é ignorada", () => {
  const primeira = Jogo.responder(Jogo.novaPergunta(pergunta), errada);
  const segunda = Jogo.responder(primeira, pergunta.resposta);
  assert.equal(segunda.escolha, errada);
  assert.equal(segunda.acertou, false);
  assert.equal(segunda.pontos, 0);
});

test("pista depois da resposta é ignorada", () => {
  const respondida = Jogo.responder(Jogo.novaPergunta(pergunta), pergunta.resposta);
  assert.equal(Jogo.podePedirPista(respondida), false);
  assert.equal(Jogo.pedirPista(respondida).pistasNaTela, 1);
});

test("uma opção que não existe é ignorada", () => {
  const estado = Jogo.responder(Jogo.novaPergunta(pergunta), "Opção inventada");
  assert.equal(Jogo.respondida(estado), false);
});

test("cada pergunta tem 4 pistas e 5 opções diferentes, com a certa entre elas", () => {
  for (const p of PERGUNTAS) {
    const estado = Jogo.novaPergunta(p);
    assert.equal(p.pistas.length, 4);
    assert.equal(estado.opcoes.length, 5);
    assert.equal(new Set(estado.opcoes).size, 5);
    assert.ok(estado.opcoes.includes(p.resposta));
  }
});

test("embaralhar muda a ordem sem alterar a lista original", () => {
  const original = ["a", "b", "c", "d", "e"];
  const embaralhada = Jogo.embaralhar(original, () => 0);
  assert.deepEqual(original, ["a", "b", "c", "d", "e"]);
  assert.notDeepEqual(embaralhada, original);
  assert.deepEqual([...embaralhada].sort(), original);
});

// Partida completa

// Responde a pergunta atual, certo ou errado, pedindo as pistas antes.
function jogar(partida, acertar = true, pistas = 1) {
  for (let i = 1; i < pistas; i++) partida = Jogo.pedirPistaNaPartida(partida);
  const { resposta, outras } = partida.atual.pergunta;
  return Jogo.responderNaPartida(partida, acertar ? resposta : outras[0]);
}

function jogarEAvancar(partida, vezes) {
  for (let i = 0; i < vezes; i++) partida = Jogo.avancar(jogar(partida));
  return partida;
}

test("a partida tem 10 perguntas diferentes, em ordem sorteada", () => {
  const banco = [...PERGUNTAS];
  let partida = Jogo.novaPartida(PERGUNTAS, () => 0);
  const vistas = [];
  while (!partida.fim) {
    vistas.push(partida.atual.pergunta.resposta);
    partida = Jogo.avancar(jogar(partida));
  }
  assert.equal(vistas.length, 10);
  assert.equal(new Set(vistas).size, 10);
  assert.notDeepEqual(vistas, banco.map((p) => p.resposta));
  assert.deepEqual(PERGUNTAS, banco);
});

// Banco de perguntas

const nomes = (p) => [p.resposta, ...p.outras];

test("o banco tem 50 perguntas por categoria", () => {
  const total = (categoria) => PERGUNTAS.filter((p) => p.categoria === categoria).length;
  assert.deepEqual([total("filmes"), total("jogos"), total("series")], [50, 50, 50]);
  assert.equal(PERGUNTAS.length, 150);
});

test("nenhuma resposta se repete no banco inteiro", () => {
  const vistas = new Set();
  for (const { resposta } of PERGUNTAS) {
    assert.ok(!vistas.has(resposta.toLowerCase()), resposta);
    vistas.add(resposta.toLowerCase());
  }
});

test("os nomes são curtos o bastante para o botão do celular", () => {
  for (const nome of PERGUNTAS.flatMap(nomes)) {
    assert.ok(nome.length <= 28, nome);
    assert.ok(nome.split(" ").every((palavra) => palavra.length <= 13), nome);
  }
});

// Emojis criados de 2019 em diante: em celular antigo viram quadrado.
const EMOJI_NOVO =
  /[\u{1F6D5}-\u{1F6DF}\u{1F6FA}-\u{1F6FF}\u{1F7E0}-\u{1F7FF}\u{1F90D}-\u{1F90F}\u{1F93F}\u{1F971}\u{1F972}\u{1F977}-\u{1F979}\u{1F97B}\u{1F9A3}\u{1F9A4}\u{1F9A5}-\u{1F9AF}\u{1F9BA}-\u{1F9BF}\u{1F9C3}-\u{1F9CF}\u{1FA00}-\u{1FAFF}]/u;

// Um desenho só, sem bandeira, tom de pele, tecla ou emoji composto. Os que
// nascem como texto precisam do seletor de emoji (U+FE0F).
function emojiSimples(pista) {
  const [sinal, seletor, ...resto] = [...pista];
  if (resto.length || !/\p{Extended_Pictographic}/u.test(sinal) || EMOJI_NOVO.test(sinal)) return false;
  if (seletor !== undefined) return seletor === "\uFE0F";
  return /\p{Emoji_Presentation}/u.test(sinal);
}

test("as pistas são emojis simples e antigos, sem repetir na pergunta", () => {
  for (const { resposta, pistas } of PERGUNTAS) {
    assert.equal(new Set(pistas).size, 4, resposta);
    for (const pista of pistas) assert.ok(emojiSimples(pista), resposta + ": " + pista);
  }
});

test("a regra de emoji recusa bandeira, composto, novo e sem seletor", () => {
  for (const ruim of ["🇧🇷", "👨‍👩‍👧", "👍🏽", "1️⃣", "🪐", "🧋", "🕷", "🏴‍☠️", "a"]) {
    assert.equal(emojiSimples(ruim), false, ruim);
  }
  for (const bom of ["🕷️", "☂️", "⚡", "🦖", "👪"]) assert.equal(emojiSimples(bom), true, bom);
});

test("10 acertos sem pista somam 92", () => {
  const partida = jogarEAvancar(Jogo.novaPartida(PERGUNTAS), 10);
  assert.equal(partida.pontuacao, 92);
  assert.equal(partida.fim, true);
});

test("o 3º ao 5º acerto valem o dobro e do 6º em diante o triplo", () => {
  let partida = Jogo.novaPartida(PERGUNTAS);
  const ganhos = [];
  const vale = [];
  for (let i = 0; i < 10; i++) {
    vale.push(Jogo.valendo(partida));
    partida = jogar(partida);
    ganhos.push(partida.ganhos);
    partida = Jogo.avancar(partida);
  }
  assert.deepEqual(ganhos, [4, 4, 8, 8, 8, 12, 12, 12, 12, 12]);
  assert.deepEqual(vale, ganhos);
});

test("errar só a 5ª soma 56 e o bônus recomeça do normal", () => {
  let partida = jogarEAvancar(Jogo.novaPartida(PERGUNTAS), 4);
  partida = jogar(partida, false);
  assert.equal(partida.sequencia, 0);
  assert.equal(partida.ganhos, 0);
  assert.equal(partida.pontuacao, 24);
  assert.equal(Jogo.bonus(partida), 1);
  partida = Jogo.avancar(partida);
  assert.equal(Jogo.valendo(partida), 4);
  partida = jogarEAvancar(partida, 5);
  assert.equal(partida.pontuacao, 56);
});

test("pista não quebra a sequência, e no 3º acerto 2 pistas valem 6", () => {
  let partida = jogarEAvancar(Jogo.novaPartida(PERGUNTAS), 2);
  assert.equal(Jogo.custoDaPista(partida), 2);
  partida = Jogo.pedirPistaNaPartida(partida);
  assert.equal(partida.sequencia, 2);
  assert.equal(Jogo.valendo(partida), 6);
  partida = jogar(partida);
  assert.equal(partida.ganhos, 6);
  assert.equal(partida.sequencia, 3);
  assert.equal(partida.pontuacao, 14);
});

test("o custo da pista é 1, 2 ou 3 pontos conforme o bônus", () => {
  const inicio = Jogo.novaPartida(PERGUNTAS);
  assert.equal(Jogo.custoDaPista(inicio), 1);
  assert.equal(Jogo.custoDaPista(jogarEAvancar(inicio, 2)), 2);
  assert.equal(Jogo.custoDaPista(jogarEAvancar(inicio, 5)), 3);
});

test("resposta repetida não soma de novo", () => {
  const primeira = jogar(Jogo.novaPartida(PERGUNTAS));
  const segunda = Jogo.responderNaPartida(primeira, primeira.atual.pergunta.resposta);
  assert.equal(segunda.pontuacao, 4);
  assert.equal(segunda.sequencia, 1);
});

test("não avança sem responder", () => {
  const partida = Jogo.novaPartida(PERGUNTAS);
  assert.equal(Jogo.avancar(partida).posicao, 0);
});

test("a 10ª pergunta encerra a partida", () => {
  let partida = jogarEAvancar(Jogo.novaPartida(PERGUNTAS), 9);
  assert.equal(Jogo.ultimaPergunta(partida), true);
  assert.equal(partida.fim, false);
  partida = Jogo.avancar(jogar(partida));
  assert.equal(partida.fim, true);
  assert.equal(partida.posicao, 9);
  assert.equal(Jogo.avancar(partida), partida);
});

test("a partida nova começa do zero", () => {
  jogarEAvancar(Jogo.novaPartida(PERGUNTAS), 10);
  const nova = Jogo.novaPartida(PERGUNTAS);
  assert.deepEqual(
    [nova.posicao, nova.sequencia, nova.ganhos, nova.pontuacao, nova.fim],
    [0, 0, 0, 0, false]
  );
  assert.equal(nova.atual.pistasNaTela, 1);
  assert.equal(Jogo.respondida(nova.atual), false);
});

// Título e recorde

test("o título muda nas bordas das faixas do PRD", () => {
  const esperado = [
    [0, "Dormiu no trailer"],
    [9, "Dormiu no trailer"],
    [10, "Figurante sem fala"],
    [24, "Figurante sem fala"],
    [25, "Coadjuvante carismático"],
    [44, "Coadjuvante carismático"],
    [45, "Roubou a cena"],
    [69, "Roubou a cena"],
    [70, "Oscar de viciado em tela"],
    [92, "Oscar de viciado em tela"],
  ];
  for (const [pontos, titulo] of esperado) assert.equal(Jogo.titulo(pontos), titulo, `${pontos} pontos`);
});

test("o recorde só muda quando a pontuação é maior", () => {
  assert.deepEqual(Jogo.compararRecorde(56, 70), { recorde: 70, superou: true });
  assert.deepEqual(Jogo.compararRecorde(70, 70), { recorde: 70, superou: false });
  assert.deepEqual(Jogo.compararRecorde(70, 56), { recorde: 70, superou: false });
});

test("a primeira partida vira recorde a partir de 1 ponto", () => {
  assert.deepEqual(Jogo.compararRecorde(0, 1), { recorde: 1, superou: true });
  assert.deepEqual(Jogo.compararRecorde(0, 0), { recorde: 0, superou: false });
});

// Imita o localStorage do navegador.
function armazem(guardado = {}) {
  return {
    guardado,
    getItem: (chave) => (chave in guardado ? guardado[chave] : null),
    setItem: (chave, valor) => {
      guardado[chave] = String(valor);
    },
  };
}

const CHAVE = "decifra-rapido.recorde.tudo";
const novoRecorde = (celular) => Recorde.criar(() => celular, Jogo.PONTUACAO_MAXIMA);

test("guarda só o número, e ele continua lá ao abrir de novo", () => {
  const celular = armazem();
  assert.equal(novoRecorde(celular).ler(), 0);
  novoRecorde(celular).guardar(56);
  assert.deepEqual(celular.guardado, { [CHAVE]: "56" });
  assert.equal(novoRecorde(celular).ler(), 56);
});

test("número guardado inválido vale como sem recorde", () => {
  for (const valor of ["", "abc", "-3", "93", "12.5", "1e1"]) {
    assert.equal(novoRecorde(armazem({ [CHAVE]: valor })).ler(), 0, `"${valor}"`);
  }
  assert.equal(novoRecorde(armazem({ [CHAVE]: "92" })).ler(), 92);
});

test("se o navegador não deixar guardar, o recorde vale até fechar", () => {
  const recusar = () => {
    throw new Error("bloqueado");
  };
  const semAcesso = Recorde.criar(recusar, Jogo.PONTUACAO_MAXIMA);
  const semGravar = novoRecorde({ getItem: () => null, setItem: recusar });
  for (const recorde of [semAcesso, semGravar]) {
    assert.equal(recorde.ler(), 0);
    recorde.guardar(40);
    assert.equal(recorde.ler(), 40);
  }
});

// Sorteio por categoria, sem repetir

// Sorteio repetível, para o teste dar sempre o mesmo resultado.
function sorteio(semente = 1) {
  return () => (semente = (semente * 48271) % 2147483647) / 2147483647;
}

// Joga partidas seguidas, marcando como vista cada pergunta que apareceu.
function partidasSeguidas(categoria, quantas) {
  const celular = armazem();
  const vistas = Vistas.criar(() => celular);
  const sortear = sorteio();
  const partidas = [];
  for (let i = 0; i < quantas; i++) {
    const { perguntas } = Jogo.novaPartida(PERGUNTAS, sortear, categoria, vistas.ler());
    for (const p of perguntas) vistas.marcar(p.resposta);
    partidas.push(perguntas);
  }
  return partidas;
}

const respostas = (perguntas) => perguntas.map((p) => p.resposta);

test("a partida de uma categoria só tem perguntas dela", () => {
  for (const categoria of ["filmes", "jogos", "series"]) {
    for (const perguntas of partidasSeguidas(categoria, 5)) {
      assert.equal(perguntas.length, 10);
      assert.ok(perguntas.every((p) => p.categoria === categoria), categoria);
    }
  }
});

test("5 partidas por categoria e 15 em tudo misturado sem repetir", () => {
  for (const [categoria, quantas] of [["filmes", 5], ["jogos", 5], ["series", 5], ["tudo", 15]]) {
    const todas = partidasSeguidas(categoria, quantas).flatMap(respostas);
    assert.equal(new Set(todas).size, quantas * 10, categoria);
  }
});

test("sem perguntas novas, sorteia 10 entre as 20 vistas há mais tempo", () => {
  const filmes = respostas(PERGUNTAS.filter((p) => p.categoria === "filmes"));
  const sortear = sorteio();
  for (let i = 0; i < 20; i++) {
    const escolhidas = respostas(Jogo.escolherPerguntas(PERGUNTAS, "filmes", filmes, sortear));
    assert.equal(new Set(escolhidas).size, 10);
    assert.ok(escolhidas.every((nome) => filmes.slice(0, 20).includes(nome)), "as 30 recentes ficam de fora");
  }
});

test("com todas vistas, duas partidas seguidas não vêm na mesma ordem", () => {
  for (const [categoria, quantas] of [["filmes", 5], ["jogos", 5], ["series", 5], ["tudo", 15]]) {
    const partidas = partidasSeguidas(categoria, quantas * 4).map(respostas);
    for (let i = quantas; i < partidas.length; i++) {
      assert.equal(new Set(partidas[i]).size, 10, categoria);
      assert.notDeepEqual(partidas[i], partidas[i - 1], categoria);
      // A volta seguinte também não repete a ordem da volta anterior.
      assert.notDeepEqual(partidas[i], partidas[i - quantas], categoria);
      assert.ok(partidas[i].every((nome) => !partidas[i - 1].includes(nome)), categoria);
    }
  }
});

test("com poucas novas, elas vêm na frente e o resto é o mais antigo", () => {
  const filmes = respostas(PERGUNTAS.filter((p) => p.categoria === "filmes"));
  const vistas = filmes.slice(0, 46).reverse();
  const escolhidas = respostas(Jogo.escolherPerguntas(PERGUNTAS, "filmes", vistas, sorteio()));
  assert.deepEqual(escolhidas.slice(0, 4).sort(), filmes.slice(46).sort());
  assert.deepEqual(escolhidas.slice(4), vistas.slice(0, 6));
});

test("o que foi visto em filmes também conta em tudo misturado", () => {
  const [filmes] = partidasSeguidas("filmes", 1);
  const escolhidas = Jogo.escolherPerguntas(PERGUNTAS, "tudo", respostas(filmes), () => 0);
  assert.ok(escolhidas.every((p) => !respostas(filmes).includes(p.resposta)));
});

// Perguntas vistas

test("as vistas continuam ao abrir de novo, sem nome repetido e da antiga à recente", () => {
  const celular = armazem();
  const vistas = Vistas.criar(() => celular);
  assert.deepEqual(vistas.ler(), []);
  for (const resposta of ["Shrek", "Frozen", "Shrek"]) vistas.marcar(resposta);
  assert.deepEqual(celular.guardado, { "decifra-rapido.vistas": '["Frozen","Shrek"]' });
  assert.deepEqual(Vistas.criar(() => celular).ler(), ["Frozen", "Shrek"]);
});

test("duas abas abertas não apagam as vistas uma da outra", () => {
  const celular = armazem();
  const uma = Vistas.criar(() => celular);
  const outra = Vistas.criar(() => celular);
  uma.marcar("Shrek");
  outra.marcar("Frozen");
  uma.marcar("Duna");
  assert.deepEqual(outra.ler(), ["Shrek", "Frozen", "Duna"]);
});

test("lista de vistas estragada vale como vazia", () => {
  for (const valor of ["", "abc", "{}", "12", "null", '"Shrek"']) {
    const celular = armazem({ "decifra-rapido.vistas": valor });
    assert.deepEqual(Vistas.criar(() => celular).ler(), [], `"${valor}"`);
  }
  const celular = armazem({ "decifra-rapido.vistas": '[1,null,"Shrek"]' });
  assert.deepEqual(Vistas.criar(() => celular).ler(), ["Shrek"]);
});

test("se o navegador não deixar guardar, as vistas valem até fechar", () => {
  const recusar = () => {
    throw new Error("bloqueado");
  };
  const semAcesso = Vistas.criar(recusar);
  const semGravar = Vistas.criar(() => ({ getItem: () => null, setItem: recusar }));
  for (const vistas of [semAcesso, semGravar]) {
    vistas.marcar("Shrek");
    vistas.marcar("Frozen");
    assert.deepEqual(vistas.ler(), ["Shrek", "Frozen"]);
  }
});

// Um recorde por categoria

test("cada categoria tem o seu recorde, e o antigo continua valendo", () => {
  const celular = armazem({ [CHAVE]: "70" });
  const de = (categoria) => Recorde.criar(() => celular, Jogo.PONTUACAO_MAXIMA, categoria);
  assert.equal(de("tudo").ler(), 70);
  assert.equal(de("filmes").ler(), 0);
  de("filmes").guardar(40);
  de("jogos").guardar(56);
  de("series").guardar(12);
  assert.deepEqual(
    ["filmes", "jogos", "series", "tudo"].map((c) => de(c).ler()),
    [40, 56, 12, 70]
  );
  assert.deepEqual(Object.keys(celular.guardado).sort(), [
    "decifra-rapido.recorde.filmes",
    "decifra-rapido.recorde.jogos",
    "decifra-rapido.recorde.series",
    "decifra-rapido.recorde.tudo",
  ]);
});

// Som

// Imita o áudio do navegador e anota cada nota marcada para tocar.
function audioFalso(estado = "suspended") {
  const audio = {
    state: estado,
    currentTime: 0,
    destination: {},
    retomadas: 0,
    notas: [],
    saidas: [],
    resume() {
      audio.retomadas++;
      audio.state = "running";
      return Promise.resolve();
    },
    createGain() {
      const no = {
        cortado: false,
        gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
        connect(destino) {
          if (destino === audio.destination) audio.saidas.push(no);
        },
        disconnect() {
          no.cortado = true;
        },
      };
      return no;
    },
    createOscillator() {
      const nota = {
        frequency: {
          setValueAtTime(valor) {
            nota.hertz = valor;
          },
        },
        connect() {},
        start(quando) {
          nota.inicio = quando;
          audio.notas.push(nota);
        },
        stop(quando) {
          nota.fim = quando;
        },
      };
      return nota;
    },
  };
  return audio;
}

// Um som ligado a um celular e a um áudio de mentira.
function somDeTeste(celular = armazem()) {
  const audio = audioFalso();
  let criados = 0;
  const som = Som.criar(
    () => celular,
    () => {
      criados++;
      return audio;
    }
  );
  return { som, audio, celular, criados: () => criados };
}

const CHAVE_DO_SOM = "decifra-rapido.som";
const EFEITOS = ["pista", "acerto", "erro", "bonus", "recorde", "toque", "fim"];

test("o jogo abre com som, e a escolha continua depois de fechar", () => {
  const celular = armazem();
  const { som } = somDeTeste(celular);
  assert.equal(som.ligado(), true);
  assert.equal(som.alternar(), false);
  assert.deepEqual(celular.guardado, { [CHAVE_DO_SOM]: "desligado" });
  const reaberto = somDeTeste(celular).som;
  assert.equal(reaberto.ligado(), false);
  assert.equal(reaberto.alternar(), true);
  assert.equal(somDeTeste(celular).som.ligado(), true);
});

test("cada momento do jogo tem o seu som, curto", () => {
  for (const efeito of EFEITOS) {
    const { som, audio } = somDeTeste();
    som.tocar(efeito);
    assert.ok(audio.notas.length > 0, efeito);
    assert.ok(Math.max(...audio.notas.map((n) => n.fim)) <= 1.4, efeito);
  }
  const notas = {
    pista: [330, 494],
    acerto: [587, 740, 880, 1175],
    erro: [311, 262, 208, 156],
    bonus: [440, 554, 659, 880, 1109, 1319],
    recorde: [523, 523, 698, 587, 698, 880, 261.5, 261.5, 349, 293.5, 349, 440],
    toque: [660],
    fim: [523, 659, 587],
  };
  for (const efeito of EFEITOS) {
    const { som, audio } = somDeTeste();
    som.tocar(efeito);
    assert.deepEqual(audio.notas.map((n) => n.hertz), notas[efeito], efeito);
  }
});

test("com o áudio parado, um toque novo descarta o que ficou marcado", () => {
  const { som, audio } = somDeTeste();
  som.tocar("erro");
  audio.state = "interrupted";
  som.acordar();
  assert.equal(audio.saidas[0].cortado, true);
});

test("o som do bônus vem depois do som do acerto, sem embolar", () => {
  const { som, audio } = somDeTeste();
  som.tocar("acerto");
  const fimDoAcerto = Math.max(...audio.notas.map((n) => n.fim));
  const doAcerto = audio.notas.length;
  som.tocar("bonus", Som.DEPOIS_DO_ACERTO);
  assert.ok(audio.notas[doAcerto].inicio >= fimDoAcerto);
});

test("sem som, nada é criado nem toca", () => {
  const { som, audio, criados } = somDeTeste(armazem({ [CHAVE_DO_SOM]: "desligado" }));
  som.acordar();
  for (const efeito of EFEITOS) som.tocar(efeito);
  assert.equal(criados(), 0);
  assert.equal(audio.notas.length, 0);
});

test("silenciar corta na hora, e religar dá um bipe", () => {
  const { som, audio } = somDeTeste();
  som.tocar("recorde");
  const tocando = audio.notas.length;
  som.alternar();
  assert.equal(audio.saidas[0].cortado, true);
  assert.equal(audio.notas.length, tocando);
  som.alternar();
  assert.equal(audio.notas.length, tocando + 1);
  assert.equal(audio.saidas[1].cortado, false);
});

test("o áudio é retomado se o celular pausar, e refeito se fechar", () => {
  const { som, audio, criados } = somDeTeste();
  som.tocar("toque");
  assert.equal(audio.retomadas, 1);
  audio.state = "interrupted";
  som.acordar();
  assert.equal(audio.retomadas, 2);
  audio.state = "closed";
  som.tocar("toque");
  assert.equal(criados(), 2);
});

test("se o celular não deixar tocar ou guardar, não dá erro", async () => {
  const recusar = () => {
    throw new Error("bloqueado");
  };
  const semAudio = Som.criar(recusar, recusar);
  const semRetomar = Som.criar(recusar, () => ({ state: "suspended", resume: () => Promise.reject(new Error("não")) }));
  const semGravar = somDeTeste({ getItem: () => null, setItem: recusar }).som;
  for (const som of [semAudio, semRetomar, semGravar]) {
    assert.equal(som.ligado(), true);
    som.acordar();
    som.tocar("acerto");
    som.calar();
    assert.equal(som.alternar(), false);
    assert.equal(som.alternar(), true);
  }
  await new Promise((pronto) => setImmediate(pronto));
});

test("a contagem tem no máximo 15 bipes que sobem, dentro de 1 segundo", () => {
  for (const pontos of [1, 4, 15, 31, 92]) {
    const { som, audio } = somDeTeste();
    const segundos = 0.9; // o mesmo tempo da tela
    som.tocar("contagem", 0, pontos, segundos);
    assert.equal(audio.notas.length, Math.min(15, pontos), `${pontos} pontos`);
    assert.ok(audio.notas.every((n, i) => !i || n.hertz > audio.notas[i - 1].hertz));
    assert.ok(Math.max(...audio.notas.map((n) => n.fim)) <= 1, `${pontos} pontos`);
  }
});

test("a pasta pública só tem arquivos do jogo, e tudo que a página usa está nela", () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const pasta = path.join(__dirname, "../publico");
  const arquivos = fs
    .readdirSync(pasta, { recursive: true, withFileTypes: true })
    .filter((item) => item.isFile())
    .map((item) => path.relative(pasta, path.join(item.parentPath, item.name)).replaceAll("\\", "/"))
    .sort();
  assert.deepEqual(arquivos, [
    "404.html",
    "estilo.css",
    "index.html",
    "jogo.js",
    "perguntas.js",
    "recorde.js",
    "som.js",
    "tela.js",
    "vistas.js",
    "visual/Caprasimo-Regular.ttf",
    "visual/Caprasimo-licenca.txt",
    "visual/icone-180.png",
    "visual/icone-48.png",
    "visual/link.jpg",
    "visual/tv-acerto.webp",
    "visual/tv-erro.webp",
    "visual/tv-neutra.webp",
  ]);

  const site = "https://semspoiler.anajunqueiradigital.com.br/";
  const pagina = fs.readFileSync(path.join(pasta, "index.html"), "utf8");
  const usados = [...pagina.matchAll(/(?:src|href)="([^"]+)"/g)].map((achado) => achado[1]);
  usados.push(pagina.match(/og:image" content="([^"]+)"/)[1].replace(site, ""));
  for (const usado of usados) assert.ok(arquivos.includes(usado), usado);
});
