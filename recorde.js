// Lê e guarda o recorde no celular. Só o número, nada mais.
const Recorde = (function () {
  const CHAVE = "decifra-rapido.recorde.tudo";

  // Recebe o armazém por uma função, porque em alguns navegadores só de
  // acessar o localStorage já dá erro.
  function criar(pegarArmazem, maximo) {
    // Se o navegador não deixar guardar, o recorde vale até fechar.
    let naMemoria = 0;

    // Devolve 0 quando não há recorde ou o valor guardado não serve.
    function ler() {
      try {
        const texto = pegarArmazem().getItem(CHAVE);
        const numero = /^\d+$/.test(texto) ? Number(texto) : 0;
        if (numero <= maximo) return Math.max(numero, naMemoria);
      } catch {}
      return naMemoria;
    }

    function guardar(numero) {
      naMemoria = numero;
      try {
        pegarArmazem().setItem(CHAVE, String(numero));
      } catch {}
    }

    return { ler, guardar };
  }

  return { criar };
})();

if (typeof module !== "undefined" && module.exports) module.exports = Recorde;
