import rosa = require("readline-sync");
let cor, indice;
const cores: string[] = [];
for(indice = 1; indice <= 5; indice++){
    console.log(`Digite a ${indice}ª cor: `);
     cor = rosa.question();
  cores.push(cor);
}
console.log("\nListar todas as cores: ");
for(let cor of cores){
    console.log(cor);
}
cores.sort();
console.log("\nOrdenar as cores (A-Z): ");
for(cor of cores){
    console.log(cor);
}

