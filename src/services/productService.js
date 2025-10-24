const ProductModel = require('../models/productModel')

const ProductService = {
    create: async (dados) => {
        try {
            if (!dados.nome_produto || !dados.categoria_produto || !dados.preco_produto) {
                return { error: 'Todos os campos precisam ser preenchidos!', status: 400 }
            }

            if (dados.preco_produto <= 0.0) {
                return { error: 'O valor do produto deve ser MAIOR que ZERO!', status: 400 }
            }

            const productCreated = await ProductModel.create(dados)
            return { data: productCreated, status: 200 }
        } catch (err) {
            return { error: 'Erro ao criar produto: ' + err.message, status: 500 }
        }   
    },

    getAll: async() => {
        try {
            const products = await ProductModel.get()
            return { data: products, status: 200 }
        } catch (err) {
            return { error: 'Erro ao buscar produtos: ' + err.message, status: 500 }
        }
    },

    getById: async (id) => {
        try {
            if (isNaN(id)) {
                return { error: 'ID inválido.', status: 400 }
            }

            const product = await ProductModel.getById(id)

            if (product.length === 0) {
                return { error: 'Produto não encontrado.', status: 404 }
            }

            return { data: product[0], status: 200 }
        } catch(err) {
            return { error: 'Erro ao buscar produto: ' + err.message, status: 500 }
        }
    },

    update: async (id, dados) => {
        try {
            if (isNaN(id)) {
                return { error: 'ID inválido.', status: 400 }
            }

            if (!dados.nome_produto || !dados.categoria_produto || !dados.preco_produto) {
                return { error: 'Todos os campos precisam ser preenchidos!', status: 400 }
            }

            if (dados.preco_produto <= 0.0) {
                return { error: 'O valor do produto deve ser MAIOR que ZERO!', status: 400 }
            }

            const product = await ProductModel.getById(id)
            if (product.length === 0) {
                return { error: 'Produto não encontrado.', status: 404 }
            }

            await ProductModel.update(id, dados)

            return { 
                message: 'Produto atualizado com sucesso!',
                product: { 
                    id: id,
                    nome_produto: dados.nome_produto,
                    categoria_produto: dados.categoria_produto,
                    preco_produto: dados.preco_produto
                }, 
                status: 200 
            }
        } catch (err) {
            return { error: 'Erro ao atualizar o produto: ' + err.message, status: 500 }
        }
    },

    delete: async (id) => {
        try {
            if (isNaN(id)) {
                return { error: 'ID inválido.', status: 400 }
            }

            const product = await ProductModel.getById(id)
            if (product.length === 0) {
                return { error: 'Produto não encontrado!', status: 404 }
            }

            await ProductModel.delete(id)

            return { 
                message: 'Produto excluído com sucesso!',
                status: 200
            }
        } catch(err) {
            return { 
                error: 'Erro ao excluir produto: ' + err.message, status: 500 
            }
        }
    }
}

module.exports = ProductService
