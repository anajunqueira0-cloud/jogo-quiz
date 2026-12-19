// Lê e guarda o recorde de cada categoria no celular. Só o número, nada mais.
const Recorde = (function () {
  // Recebe o armazém por uma função, porque em alguns navegadores só de
  // acessar o localStorage já dá erro.
  // "tudo" é o recorde que já existia antes das categorias.
  function criar(pegarArmazem, maximo, categoria = "tudo") {
    const chave = "decifra-rapido.recorde." + categoria;
    // Se o navegador não deixar guardar, o recorde vale até fechar.
    let naMemoria = 0;

    // Devolve 0 quando não há recorde ou o valor guardado não serve.
    function ler() {
      try {
        const texto = pegarArmazem().getItem(chave);
        const numero = /^\d+$/.test(texto) ? Number(texto) : 0;
        if (numero <= maximo) return Math.max(numero, naMemoria);
      } catch {}
      return naMemoria;
    }

    function guardar(numero) {
      naMemoria = numero;
      try {
        pegarArmazem().setItem(chave, String(numero));
      } catch {}
    }

    return { ler, guardar };
  }

  return { criar };
})();

if (typeof module !== "undefined" && module.exports) module.exports = Recorde;
