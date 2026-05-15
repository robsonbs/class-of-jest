const express = require('express');

const app = express();
app.use(express.json()) // for parsing application/json

let usuarios = [];
let userId = 1;

app.get("/usuarios", (req, res) => {
    res.json(usuarios);
});

app.post("/usuarios", (req, res) => {
    res.statusCode = 201;
    usuarios.push({ name: req.body.nome, id: userId++ });
    res.end();
});

app.get("/usuarios/:id", (req, res) => {
    const { id } = req.params;

    res.json(usuarios.filter(usuario => usuario.id == id));
})









// GET: Buscar informações
app.get("/", (req, res) => {
    res.send("Olá Mundo!");
});

// POST: Criar dados
app.post('/', (req, res) => {

    const { nome } = req.body;

    res.send("Olá, " + nome)
});

// PUT: Atualiza dados (Completa)
app.put("/", (req, res) => {

});

// PATCH: Atualiza dados (Parcial)
app.patch("/", (req, res) => {

})

// DELETE: Excluir 
app.delete("/", (req, res) => {

})


// Inicia o servidor na porta 3000
// e no endereço local 127.0.0.1 (localhost).
app.listen(3000, '127.0.0.1', () => {

    // Exibe uma mensagem no terminal quando o servidor iniciar.
    console.log('Servidor rodando em http://localhost:3000');
});