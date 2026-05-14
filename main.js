// Importa o módulo readline do Node.js
// responsável por leitura e escrita no terminal.
const readLine = require('node:readline').createInterface({

    // Define a entrada de dados.
    // process.stdin representa o teclado.
    input: process.stdin,

    // Define a saída de dados.
    // process.stdout representa o terminal/console.
    output: process.stdout,
});



/**
 * Função responsável por somar dois números.
 * 
 * @param {number} num1 - Primeiro número
 * @param {number} num2 - Segundo número
 * @returns {number} Resultado da soma
 */
function soma(num1, num2) {

    // Retorna a soma dos valores
    return num1 + num2;
}



// Exibe uma pergunta no terminal
// e aguarda o usuário digitar um valor.
readLine.question("Digite um número: ", (num1) => {

    // Após o usuário responder a primeira pergunta,
    // faz uma segunda pergunta.
    readLine.question("Digite outro número: ", (num2) => {

        // Converte o texto digitado para número inteiro.
        num1 = parseInt(num1);
        num2 = parseInt(num2);

        // Exibe o resultado da soma.
        console.log("Resultado:", soma(num1, num2));

        // Fecha a interface readline
        // encerrando o programa.
        readLine.close();
    });
});