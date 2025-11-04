import { Queue } from "./Queue";
import leia = require("readline-sync");
const fila = new Queue<string>()
let opcao; 

do { 
console.log(
`\n**********************************************
1 - Adicionar Cliente na fila
2 - Listar todos os Clientes 
3 - Retirar Cliente da fila
0 - Sair
**********************************************\n`)

console.log("Escolha uma opção:");
opcao = leia.questionInt();
switch (opcao) {
    case 1: 
        const nome = leia.question("Digite seu nome: ") //Digitar o nome do usuário
        fila.enqueue(nome)   // alocar 
        fila.printQueue() //armazenar e printar na tela
        console.log("\nCliente adicionado!") // Cliente vizualiza que houve notificação
        break;

    case 2: 
        console.log("\nLista de Clientes") // Cliente vizualiza que houve notificação
        fila.printQueue() //armazenar e printar na tela
        break;

    case 3: 
        const retirar = fila.dequeue() // remove o primeiro da fila
        if (retirar) {
            console.log("\nCliente foi chamado!") // Cliente vizualiza que houve notificação
            fila.printQueue() // mostrar a linha atualizada
        } 
        break;

    case 0:
    console.log("\nPrograma Finalizado!")
    break;

    default:
    console.log("\nOpção Inválida! - Escolha uma das opções do menu:")
        break;
}
  } while(opcao !== 0) //ele executa enquanto o zero não for inserido no terminal