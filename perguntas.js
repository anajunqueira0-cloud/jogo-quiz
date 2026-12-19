// Perguntas de teste das etapas 1 a 3. O banco de verdade só entra na etapa 4.
// As pistas estão na ordem em que aparecem, da mais difícil à mais óbvia.
const PERGUNTAS = [
  {
    categoria: "filmes",
    pistas: ["🏙️", "📸", "🧪", "🕷️"],
    resposta: "Homem-Aranha",
    outras: ["Batman", "Homem de Ferro", "Deadpool", "Superman"],
  },
  {
    categoria: "jogos",
    pistas: ["🌙", "🐑", "🧱", "⛏️"],
    resposta: "Minecraft",
    outras: ["GTA V", "Free Fire", "Among Us", "Rocket League"],
  },
  {
    categoria: "series",
    pistas: ["☎️", "🎭", "🏦", "💶"],
    resposta: "La Casa de Papel",
    outras: ["Breaking Bad", "Stranger Things", "Wandinha", "The Walking Dead"],
  },
];

// O navegador ignora esta linha. Ela serve para os testes lerem o arquivo.
if (typeof module !== "undefined" && module.exports) module.exports = PERGUNTAS;
