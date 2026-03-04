
app.get('/users', (req, res) => {
    res.status(200).json(users);
});


app.post( '/users', (req, res) => {
    users.push( req.body );
    res.status(201).json(users);
});

app.put('/users/:id', (req, res) => {
    // Se o ID for 2, alteramos o nome. Se não, mantemos como está.
    const id = parseInt(req.params.id);
    const login = req.body.login;
    users = users.map(user => {
        if (user.id === id) {
            return { ...user, login: login };
        }
        return user;
    });
    res.status(200).json(users);
});

app.delete('/users/:id', (req, res) => {
    //users.pop();
    const id = parseInt(req.params.id);
    //const data = alunos.splice(req.body)
    users = users.filter(user => user.id !== id);
    //const data = alunos.slice(1,3);
    //alunos.delete(req.body);
    res.status(200).json(users);
});
