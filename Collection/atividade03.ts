import rosa = require("readline-sync");

const valoresInteiros: Set<number> = new Set<number>(); // cria o Set
let valor: number;

for (let indice = 1; indice <= 10; indice++) {
    console.log(`Digite o ${indice}º número: `);
  valor = rosa.questionInt();
  valoresInteiros.add(valor); // adiciona o número ao Set
}

console.log("\nListar dados do Set: ");
for (let numero of valoresInteiros) {
  console.log(numero);
}

