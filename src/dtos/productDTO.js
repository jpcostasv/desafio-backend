class ProductDTO {
    static toResponse(product) {
        return { 
            id: product.id,
            nome: product.nome_produto,
            preco:product.preco_produto,
            categoria: product.categoria_produto
        }
    }
}

module.exports = ProductDTO