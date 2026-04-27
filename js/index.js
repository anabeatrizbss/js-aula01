let frases = [
    "Luke, eu sou seu pai! - Star Wars",
    "Vingadores, Avante! - Vingadores Ultimato",
    "O que fazemos na vida, ecoa na eternidade - Gladiador",
    "Apenas por que não funciona, não quer dizer que ela não possa ser aprimorada - Pantera negra",
    "A felicidade pode ser encontrada mesmo nas horas mais dificeis, se você lembrar de acender a luz. - Harry Potter",
    "As pessoas que são loucas o suficiente para pensar que podem mudar o mundo são as que o fazem - Jobs",
    "Às vezes, são pessoas das quais ninguém imagina nada que fazem as coisas que ninguém pode imaginar - O Jogo da imitação"
];

let cliques = 0;

function gerarFrases(){

    let indice = Math.floor(Math.random() * frases.lenght);

    let fraseEscolhida = frase[indice];

    cliques = cliques + 1;

    document.getElementById("frase").innerText = fraseEscolhida;

    document.getElementById("contador").innerText = "Frases Geradas: " + cliques;
}