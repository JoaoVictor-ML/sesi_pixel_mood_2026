const API_URL = "http://localhost:3000"

const lista = document.getElementById('listarProdutos')
const tabela = document.getElementById('listaProdutos')
const pesquisa = document.getElementById('pesquisa')
const btnNovoProduto = document.getElementById('btnNovoProduto')
const modal = document.getElementById('modalProduto')
const form = document.getElementById('formProduto')
const mensagem = document.getElementById('mensagem')

let produtos = []

async function carregarProdutos() {
    try {
        const resposta = await fetch(API_URL + '/listar')

        if (!resposta.ok) {
            throw new Error("Erro ao buscar produtos")
        }

        produtos = await resposta.json()

        if (lista) {
            lista.innerHTML = ''

            if (produtos.length === 0) {
                lista.innerHTML = '<p class="carregando">Nenhum produto cadastrado.</p>'
            } else {
                produtos.forEach(produto => {
                    criarCard(produto)
                })
            }
        }

        if (tabela) {
            listarTabela(produtos)
        }

    } catch (erro) {
        console.error(erro)

        if (lista) {
            lista.innerHTML = '<p class="carregando">Erro ao carregar produtos.</p>'
        }

        if (tabela) {
            tabela.innerHTML = '<tr><td colspan="8">Erro ao carregar produtos.</td></tr>'
        }
    }
}

function criarCard(produto) {
    const card = document.createElement('article')
    card.classList.add('card-produto')

    const imagem = document.createElement('img')
    imagem.src = produto.imagem_url
    imagem.alt = produto.nome

    const info = document.createElement('div')
    info.classList.add('info-produto')

    const titulo = document.createElement('h3')
    titulo.textContent = produto.nome

    const categoria = document.createElement('p')
    categoria.textContent = 'Categoria: ' + produto.categoria

    const marca = document.createElement('p')
    marca.textContent = 'Marca: ' + produto.marca

    const descricao = document.createElement('p')
    descricao.textContent = produto.descricao

    const preco = document.createElement('p')
    preco.classList.add('preco-produto')

    preco.textContent = Number(produto.preco).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    })

    info.append(titulo, categoria, marca, descricao, preco)
    card.append(imagem, info)
    lista.appendChild(card)
}

function listarTabela(dados) {
    tabela.innerHTML = ''

    if (dados.length === 0) {
        tabela.innerHTML = '<tr><td colspan="8">Nenhum produto encontrado.</td></tr>'
        return
    }

    dados.forEach(produto => {
        const linha = document.createElement('tr')

        const id = document.createElement('td')
        id.textContent = produto.id

        const imagem = document.createElement('td')
        const foto = document.createElement('img')
        foto.src = produto.imagem_url
        foto.alt = produto.nome
        foto.width = 55
        imagem.appendChild(foto)

        const nome = document.createElement('td')
        nome.textContent = produto.nome

        const categoria = document.createElement('td')
        categoria.textContent = produto.categoria

        const marca = document.createElement('td')
        marca.textContent = produto.marca

        const preco = document.createElement('td')
        preco.textContent = Number(produto.preco).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        })

        const quantidade = document.createElement('td')
        quantidade.textContent = produto.quantidade

        const acoes = document.createElement('td')

        const editar = document.createElement('button')
        editar.textContent = 'Editar'
        editar.classList.add('botao-editar')

        editar.addEventListener('click', function() {
            editarProduto(produto)
        })

        const excluir = document.createElement('button')
        excluir.textContent = 'Excluir'
        excluir.classList.add('botao-excluir')

        excluir.addEventListener('click', function() {
            const confirmar = confirm('Deseja realmente excluir este produto?')

            if (confirmar) {
                excluirProduto(produto.id)
            }
        })

        acoes.append(editar, excluir)
        linha.append(id, imagem, nome, categoria, marca, preco, quantidade, acoes)
        tabela.appendChild(linha)
    })
}

if (pesquisa) {
    pesquisa.addEventListener('input', function() {
        const nome = pesquisa.value.toLowerCase()

        const resultado = produtos.filter(produto =>
            produto.nome.toLowerCase().includes(nome)
        )

        listarTabela(resultado)
    })
}

if (btnNovoProduto) {
    btnNovoProduto.addEventListener('click', function() {
        form.reset()

        document.getElementById('produtoId').value = ''
        document.getElementById('tituloModal').textContent = 'Cadastrar produto'

        modal.showModal()
    })
}

function editarProduto(produto) {
    document.getElementById('produtoId').value = produto.id
    document.getElementById('nome').value = produto.nome
    document.getElementById('categoria').value = produto.categoria
    document.getElementById('descricao').value = produto.descricao
    document.getElementById('marca').value = produto.marca
    document.getElementById('preco').value = produto.preco
    document.getElementById('quantidade').value = produto.quantidade
    document.getElementById('imagem').value = produto.imagem_url
    document.getElementById('dataLancamento').value = produto.data_lancamento || ''

    document.querySelectorAll('input[name="condicao"]').forEach(radio => {
        radio.checked = radio.value === produto.condicao
    })

    document.getElementById('tituloModal').textContent = 'Editar produto'

    modal.showModal()
}

function fecharModal() {
    modal.close()
}

const btnFecharModal = document.getElementById('btnFecharModal')
const btnCancelar = document.getElementById('btnCancelar')

if (btnFecharModal) {
    btnFecharModal.addEventListener('click', fecharModal)
}

if (btnCancelar) {
    btnCancelar.addEventListener('click', fecharModal)
}

if (form) {
    form.addEventListener('submit', async function(event) {
        event.preventDefault()

        const id = document.getElementById('produtoId').value

        const condicao = document.querySelector('input[name="condicao"]:checked')

        const preco = Number(document.getElementById('preco').value)
        const quantidade = Number(document.getElementById('quantidade').value)

        if (preco < 0 || quantidade < 0 || !Number.isInteger(quantidade)) {
            mostrarMensagem('Informe um preço e uma quantidade válidos.', 'erro')
            return
        }

        if (!condicao) {
            mostrarMensagem('Selecione a condição do produto.', 'erro')
            return
        }

        const produto = {
            nome: document.getElementById('nome').value,
            categoria: document.getElementById('categoria').value,
            descricao: document.getElementById('descricao').value,
            marca: document.getElementById('marca').value,
            preco: preco,
            quantidade: quantidade,
            imagem_url: document.getElementById('imagem').value,
            data_lancamento: document.getElementById('dataLancamento').value || null,
            condicao: condicao.value
        }

        try {
            let resposta

            if (id) {
                resposta = await fetch(API_URL + '/atualizar/' + id, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(produto)
                })
            } else {
                resposta = await fetch(API_URL + '/cadastrar', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(produto)
                })
            }

            if (!resposta.ok) {
                throw new Error('Erro ao salvar produto')
            }

            if (id) {
                mostrarMensagem('Produto atualizado com sucesso!', 'sucesso')
            } else {
                mostrarMensagem('Produto cadastrado com sucesso!', 'sucesso')
            }

            fecharModal()
            form.reset()

            await carregarProdutos()

        } catch (erro) {
            console.error(erro)
            mostrarMensagem('Erro ao salvar produto.', 'erro')
        }
    })
}

async function excluirProduto(id) {
    try {
        const resposta = await fetch(API_URL + '/deletar/' + id, {
            method: 'DELETE'
        })

        if (!resposta.ok) {
            throw new Error('Erro ao excluir produto')
        }

        mostrarMensagem('Produto excluído com sucesso!', 'sucesso')

        await carregarProdutos()

    } catch (erro) {
        console.error(erro)
        mostrarMensagem('Erro ao excluir produto.', 'erro')
    }
}

function mostrarMensagem(texto, tipo) {
    if (mensagem) {
        mensagem.textContent = texto
        mensagem.className = 'mensagem ' + tipo
    }
}

carregarProdutos()
