// Importa o módulo HTTP nativo do Node.js, que permite criar servidores
const http = require('node:http');

// Define o endereço do servidor (localhost)
const hostname = '127.0.0.1';

// Define a porta onde o servidor vai rodar
const port = 3000;

// Cria o servidor
const server = http.createServer((req, res) => {
    // Define o status da resposta (200 = tudo certo)
    res.statusCode = 200;

    // Define o tipo de conteúdo que será enviado (texto simples)
    res.setHeader('Content-Type', 'text/plain');

    // Envia a resposta e finaliza a conexão
    res.end('Hello, World!\n');
});

// Coloca o servidor para “escutar” na porta e hostname definidos
server.listen(port, hostname, () => {
    // Mensagem no terminal confirmando que o servidor está rodando
    console.log(`Servidor rodando em http://${hostname}:${port}/`);
});
