const express = require('express');

const PORT = 3500;

const app = express();

app.use( express.json() );

const alunos = [
        { id : 1 , nome : "joão"},
        { id : 2 , nome : "maria"},
        { id : 3 , nome : "pedro"}
    ];
const users = [
        { id : 1 , login : "felipe"},
        { id : 2 , login : "vitor"},
        { id : 3 , login : "vinicius"}
    ];


app.get( '/', (req, res) => {
    res.json({ mensagem: "Bem-vindo ao servidor!" });
});

app.get( '/alunos', (req, res) => {
    res.status(200).json(alunos);
});

app.post( '/alunos', (req, res) => {
    alunos.push( req.body );
    res.status(201).json(alunos);
});

app.put('/alunos/:id', (req, res) => {
    // Se o ID for 2, alteramos o nome. Se não, mantemos como está.
    const id = parseInt(req.params.id);
    const nome = req.body.nome;
    alunos = alunos.map(aluno => {
        if (aluno.id === id) {
            return { ...aluno, nome: nome };
        }
        return aluno;
    });
    res.status(200).json(alunos);
})

app.delete('/alunos/:id', (req, res) => {
    //alunos.pop();
    const id = parseInt(req.params.id);
    //const data = alunos.splice(req.body)
    alunos = alunos.filter(aluno => aluno.id !== id);
    //const data = alunos.slice(1,3);
    //alunos.delete(req.body);
    res.status(200).json(alunos);
})

app.get('/users', (req, res) => {
    res.status(200).json(users);
})

app.listen(PORT, () => { 
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log(`Para encerrar o servidor, pressione Ctrl + C`);
});