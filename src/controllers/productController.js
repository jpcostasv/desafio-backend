const ProductService = require('../services/productService')
const ProductDTO = require('../dtos/productDTO')

const ProductController = {
    create: async (req, res) => {
        try {
            const result = await ProductService.create(req.body)
            
            if (result.error) {
                return res.status(result.status).json({ error: result.error })
            }
            const productResponse = ProductDTO.toResponse(result.data)
            res.status(result.status).json(productResponse)

        } catch (err) {
            res.status(500).json({ error: err.message })
        }
    },

    get: async (req, res) => {
        try {
            const result = await ProductService.getAll()

            if (result.error) {
                return res.status(result.status).json({ error: result.error })
            }

            const productsResponse = result.data.map(ProductDTO.toResponse)
            res.status(result.status).json(productsResponse)

        } catch(err) {
            res.status(500).json({ error: err.message })
        }
    },

    getById: async (req, res) => {
        try {
            const { id } = req.params
            const result = await ProductService.getById(id)

            if (result.error) {
                return res.status(result.status).json({ error: result.error })
            }

            const productResponse = ProductDTO.toResponse(result.data)
            res.status(result.status).json(productResponse)

        } catch (err) {
            res.status(500).json({ error: err.message })
        }
    },

    update: async (req, res) => {
        try {
            const { id } = req.params
            const result = await ProductService.update(id, req.body)

            if (result.error) {
                return res.status(result.status).json({ error: result.error })
            }

            const productResponse = ProductDTO.toResponse(result.product)
            res.status(result.status).json({
                message: result.message,
                product: productResponse
            })
        
        } catch (err) {
            res.status(500).json({ error: err.message })
        }
    },

    delete: async (req, res) => {
        try {
            const { id } = req.params
            const result = await ProductService.delete(id)

            if (result.error) {
                return res.status(result.status).json({ error: result.error })
            }

            res.status(result.status).json({ 
                message: result.message 
            })
        } catch(err){
            res.status(500).json({ error: err.message })
        }
    }
}

module.exports = ProductController