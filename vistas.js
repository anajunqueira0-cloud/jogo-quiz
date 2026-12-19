// Lê e guarda no celular a lista das perguntas já vistas, da mais antiga para a
// mais recente. Cada pergunta é marcada pela resposta, que não se repete no banco.
const Vistas = (function () {
  const CHAVE = "decifra-rapido.vistas";

  // Recebe o armazém por uma função, como o recorde.js.
  function criar(pegarArmazem) {
    // A lista fica na memória: se o navegador não deixar guardar, vale até fechar.
    let lista;

    function ler() {
      if (!lista) {
        lista = [];
        try {
          const guardada = JSON.parse(pegarArmazem().getItem(CHAVE));
          if (Array.isArray(guardada)) lista = guardada.filter((item) => typeof item === "string");
        } catch {}
      }
      return [...lista];
    }

    // Vista de novo, a pergunta vai para o fim da fila.
    function marcar(resposta) {
      lista = [...ler().filter((item) => item !== resposta), resposta];
      try {
        pegarArmazem().setItem(CHAVE, JSON.stringify(lista));
      } catch {}
    }

    return { ler, marcar };
  }

  return { criar };
})();

if (typeof module !== "undefined" && module.exports) module.exports = Vistas;
