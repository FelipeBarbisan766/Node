const express = require('express');

const PORT = 3500;

const app = express();

app.use( express.json() );



app.get( '/', (req, res) => {
    res.json({ mensagem: "Bem-vindo ao servidor!" });
});


app.listen(PORT, () => { 
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log(`Para encerrar o servidor, pressione Ctrl + C`);
});