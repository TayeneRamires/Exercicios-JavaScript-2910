import { Stack } from "./Stack";
import leia = require("readline-sync");
const pilha = new Stack<string>();
let opcao;

do {
  console.log(
`\n**********************************************
1 - Adicionar Livro na pilha
2 - Listar todos os Livros 
3 - Retirar Livro da pilha
0 - Sair
**********************************************\n`);

  console.log("Entre com a opção desejada: ");
  opcao = Number(leia.question());

  switch (opcao) {
    case 1:
      const nomeLivro = leia.question("\nDigite o nome de um livro: \n");
      pilha.push(nomeLivro);
      console.log("\nLivro adicionado!\n");
      break;

    case 2:
      console.log("\nLista de Livros na Pilha:\n");
      pilha.printStack();
      break;

    case 3:
      const retirado = pilha.pop(); //retira o último livro da pilha
      if (retirado) {
        console.log("\nPilha:\n");
        pilha.printStack();
        console.log("\nUm Livro foi retirado da pilha!\n");
      }
      break;

    case 0:
      console.log("\nPrograma Finalizado!\n");
      break;

    default:
      console.log("\nOpção Inválida! - Escolha uma das opções do menu:");
      break;
  }

} while (opcao !== 0);
