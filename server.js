const express = require('express')
const cors = require('cors')
const mysql = require('mysql2')

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db_geekstore'
})

db.connect((erro) => {
    if(erro){
        console.error('Erro ao conectar o mysql:', erro)
    }else{
        console.log('Conectado ao BD com sucesso')
    }
})

const mostrarProdutos = (req,res) => {
    const sql = "SELECT id, nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque FROM produtos"

    db.query(sql,(erro, resultados) => {
        if(erro){
            return res.status(500).send("Erro ao consultar o BD")
        }
        res.send(resultados)
    })
}

const novoProduto = (req, res) => {
    const {nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque} = req.body

    if(nome && preco !== undefined && preco !== null && preco !== ''){
        const sql = "INSERT INTO produtos (nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
        const valores = [nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque]

        db.query(sql, valores, (erro, resultado) => {
            if(erro){
                return res.status(500).send("Erro ao inserir produto")
            }
            res.send("Produto cadastrado com sucesso")
        })
    }else{
        res.status(400).send("Erro: Preencha o nome e o preço")
    }
}

const atualizarProduto = (req, res) => {
    const {id} = req.params
    const {nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque} = req.body

    const sql = "UPDATE produtos SET nome = ?, categoria = ?, descricao = ?, marca = ?, preco = ?, quantidade = ?, imagem_url = ?, data_lancamento = ?, condicao = ?, destaque = ? WHERE id = ?"
    const valores = [nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque, id]

    db.query(sql, valores, (erro, resultado) => {
        if(erro){
            return res.status(500).send("Erro ao atualizar produto")
        }
        if(resultado.affectedRows === 0){
            return res.status(404).send("Produto não encontrado")
        }
        res.send("Produto atualizado com sucesso")
    })
}

const deletarProduto = (req, res) => {
    const {id} = req.params
    const sql = "DELETE FROM produtos WHERE id = ?"

    db.query(sql,[id],(erro, resultado) => {
        if(erro){
            return res.status(500).send("Erro ao deletar o produto")
        }
        if(resultado.affectedRows === 0){
            return res.status(404).send("Produto não encontrado")
        }
        res.send("Produto deletado com sucesso")
    })
}

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: true}))

const porta = 3000

app.get("/listar", mostrarProdutos)
app.post("/cadastrar", novoProduto)
app.put("/atualizar/:id", atualizarProduto)
app.delete("/deletar/:id", deletarProduto)

app.listen(porta, () => {
    console.log(`Servidor rodando (felicidades) porta ${porta}`)
})

app.get("/teste", (req, res) => {
    res.send("Servidor funcionando!");
})
