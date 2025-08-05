let nameHero = "Batman";
let quantityXp = 6750.00;
let levelHero = "";

if (quantityXp <= 1000) {
    levelHero = "Ferro";
} else if (quantityXp >= 1001 && quantityXp <= 2000) {
    levelHero = "Bronze";
} else if (quantityXp >= 2001 && quantityXp <= 5000) {
    levelHero = "Prata";
} else if (quantityXp >= 6001 && quantityXp <= 7000) {
    levelHero = "Ouro";
} else if (quantityXp >= 7001 && quantityXp <= 8000) {
    levelHero = "Platina";
} else if (quantityXp >= 8001 && quantityXp <= 9000) {
    levelHero = "Ascendente";
} else if (quantityXp >= 9001 && quantityXp <= 10000) {
    levelHero = "Imortal";
} else {
    levelHero = "Radiante";
}

console.log(`O Herói de nome ${nameHero} está no nível de ${levelHero}`);