// Lê e guarda no celular a lista das perguntas já vistas, da mais antiga para a
// mais recente. Cada pergunta é marcada pela resposta, que não se repete no banco.
const Vistas = (function () {
  const CHAVE = "decifra-rapido.vistas";

  // Recebe o armazém por uma função, como o recorde.js.
  function criar(pegarArmazem) {
    // Se o navegador não deixar guardar, vale a lista da memória, até fechar.
    let lista = [];
    let soNaMemoria = false;

    // Lê de novo a cada vez, para não apagar o que outra aba marcou.
    function ler() {
      if (!soNaMemoria) {
        try {
          const guardada = JSON.parse(pegarArmazem().getItem(CHAVE));
          lista = Array.isArray(guardada) ? guardada.filter((item) => typeof item === "string") : [];
        } catch {}
      }
      return [...lista];
    }

    // Vista de novo, a pergunta vai para o fim da fila.
    function marcar(resposta) {
      lista = [...ler().filter((item) => item !== resposta), resposta];
      try {
        pegarArmazem().setItem(CHAVE, JSON.stringify(lista));
        soNaMemoria = false;
      } catch {
        soNaMemoria = true;
      }
    }

    return { ler, marcar };
  }

  return { criar };
})();

if (typeof module !== "undefined" && module.exports) module.exports = Vistas;
