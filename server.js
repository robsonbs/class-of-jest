// Importa o módulo HTTP nativo do Node.js.
// Este módulo permite criar servidores web sem instalar bibliotecas externas.
const http = require('http');


// Cria um servidor HTTP.
// O método createServer recebe uma função callback
// executada sempre que uma requisição é recebida.
const server = http.createServer((req, res) => {

    // Define o código de status HTTP da resposta.
    // 200 significa que a requisição foi processada com sucesso.
    res.statusCode = 200;

    // Define o cabeçalho da resposta.
    // Informa ao navegador que o conteúdo retornado é texto simples.
    res.setHeader('Content-Type', 'text/plain');

    // Finaliza a resposta enviando o conteúdo ao cliente.
    res.end('Ola Mundo! Servidor Nativo Funcionando.');
});


// Inicia o servidor na porta 3000
// e no endereço local 127.0.0.1 (localhost).
server.listen(3000, '127.0.0.1', () => {

    // Exibe uma mensagem no terminal quando o servidor iniciar.
    console.log('Servidor rodando em http://localhost:3000');
});