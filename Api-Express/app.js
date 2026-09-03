import express from 'express';

const app = express();
const PORT = 3000;

const usuarios = [
    {id: 1, nome: "Kauã"},
    {id: 2, nome: "Fábio"},
    {id: 3, nome: "João"}
]
const produtos = [
    {id: 1, nome: "celular", categoria: "eletronico"},
    {id: 2, nome: "notebook", categoria: "eletronico"},
    {id: 3, nome: "livros", categoria: "entretenimento"},
    {id: 4, nome: "DVD", categoria: "software"}
]

app.get('/', (req, res) =>{
    res.send('Bem-vindo ao Express!');
});

app.get('/usuarios', (req, res) => {
    res.json(usuarios);
});

app.post('/usuarios', (req,res) =>{
    const novoUsuario = {
        id: usuarios.length + 1,
        nome: 'Miguel'
    }
    usuarios.push(novoUsuario);
    res.status(201).json(novoUsuario);
});

app.get('/usuario/:id', (req,res) =>{
    const id = req.params.id;
    const usuario = usuarios.find(
        u => u.id === parseInt(id)
    );
    if (!usuario){
        return res.status(404).json({error: 'Usuário não encontrado!'})
    }
    res.status(200).json(usuario);
});

app.get('/produtos', (req, res) =>{
    const categoria = req.query.categoria.toLocaleLowerCase()
    const resultado = produtos.filter(p => p.categoria == categoria.toLocaleLowerCase())
    if(!resultado){
        res.status(404).json({error: 'Produto nao encontrado'})
    }
    res.status(200).json(resultado)
});

app.listen(PORT, () => {
    console.log(
        `Servidor rodando em http://localhost:${PORT}`
    );
});