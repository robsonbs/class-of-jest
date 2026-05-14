// Importa a versão baseada em Promises do readline.
// Isso permite utilizar async/await.
const readline = require('node:readline/promises').createInterface({

    // Entrada de dados pelo teclado
    input: process.stdin,

    // Saída de dados no terminal
    output: process.stdout
});



/**
 * Função principal do programa.
 * 
 * A palavra async permite usar await dentro da função.
 */
async function main() {

    // Faz uma pergunta ao usuário.
    // O await pausa a execução até o usuário responder.
    const num1 = parseInt(
        await readline.question("Digite um número: ")
    );

    // Segunda pergunta ao usuário.
    const num2 = parseInt(
        await readline.question("Digite outro número: ")
    );

    // Exibe o resultado da soma.
    console.log("Resultado:", num1 + num2);

    // Fecha a interface readline.
    readline.close();
}



// Executa a função principal.
main();