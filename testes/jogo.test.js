const { test } = require("node:test");
const assert = require("node:assert/strict");
const Jogo = require("../jogo.js");
const PERGUNTAS = require("../perguntas.js");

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
