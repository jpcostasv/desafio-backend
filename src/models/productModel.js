const connection = require('../config/database')

const ProductModel = {
    create: async (dados) => {
        const { nome_produto, preco_produto, categoria_produto } = dados

        const [results] = await connection.execute (
            'INSERT INTO produtos (nome_produto, categoria_produto, preco_produto) VALUES (?, ?, ?)',
            [nome_produto, categoria_produto, preco_produto]
        )

        return { id: results.insertId, nome_produto, categoria_produto, preco_produto }

    },

    get: async () => {
        const [results] = await connection.execute (
            'SELECT * FROM produtos '
        )
        return results
    },

    getById: async (id) => {
        const [result] = await connection.execute (
            'SELECT * FROM produtos WHERE id = ?',
            [id]
        )

        return result
    },

    update: async (id, dados) => {
        const { nome_produto, preco_produto, categoria_produto } = dados
        const [result] = await connection.execute (
            'UPDATE produtos SET nome_produto = ?, categoria_produto = ?, preco_produto = ? WHERE id = ?',
            [nome_produto, categoria_produto, preco_produto, id]
        )
        return result
    },

    delete: async (id) => {
        const [result] = await connection.execute(
            'DELETE FROM produtos WHERE id = ?',
            [id]
        )
        return result
    }
}

module.exports = ProductModel