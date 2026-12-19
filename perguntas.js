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
  {
    categoria: "filmes",
    pistas: ["🍻", "👪", "🌃", "🏎️"],
    resposta: "Velozes e Furiosos",
    outras: ["Mad Max", "Transformers", "Top Gun", "Missão Impossível"],
  },
  {
    categoria: "filmes",
    pistas: ["🧬", "🏝️", "🚙", "🦖"],
    resposta: "Jurassic World",
    outras: ["King Kong", "Godzilla", "Avatar", "Indiana Jones"],
  },
  {
    categoria: "filmes",
    pistas: ["🚇", "🕺", "🤡", "🃏"],
    resposta: "Coringa",
    outras: ["Batman", "It: A Coisa", "Clube da Luta", "O Máskara"],
  },
  {
    categoria: "jogos",
    pistas: ["🔌", "🚀", "🗳️", "🔪"],
    resposta: "Among Us",
    outras: ["Fall Guys", "Dead by Daylight", "Roblox", "Free Fire"],
  },
  {
    categoria: "jogos",
    pistas: ["🌴", "💰", "🚁", "🚔"],
    resposta: "GTA V",
    outras: ["Watch Dogs", "Call of Duty", "Fortnite", "Cyberpunk 2077"],
  },
  {
    categoria: "series",
    pistas: ["🎲", "💡", "🚲", "🙃"],
    resposta: "Stranger Things",
    outras: ["Wandinha", "Round 6", "The Boys", "Supernatural"],
  },
  {
    categoria: "series",
    pistas: ["🐷", "☂️", "🚦", "🦑"],
    resposta: "Round 6",
    outras: ["Black Mirror", "Dark", "Breaking Bad", "Peaky Blinders"],
  },
];

// O navegador ignora esta linha. Ela serve para os testes lerem o arquivo.
if (typeof module !== "undefined" && module.exports) module.exports = PERGUNTAS;
