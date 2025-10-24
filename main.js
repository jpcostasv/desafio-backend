const express = require('express')
const app = express()
app.use(express.json())

const ProductController = require('./src/controllers/productController')

app.post('/api/produtos', ProductController.create)
app.get('/api/produtos', ProductController.get)
app.get('/api/produtos/:id', ProductController.getById)
app.put('/api/produtos/:id', ProductController.update)
app.delete('/api/produtos/:id', ProductController.delete)

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000')
    console.log('Endpoints disponíveis:')
    console.log('GET    http://localhost:3000/api/produtos')
    console.log('POST   http://localhost:3000/api/produtos')
    console.log('GET    http://localhost:3000/api/produtos/:id')
    console.log('PUT    http://localhost:3000/api/produtos/:id') 
    console.log('DELETE http://localhost:3000/api/produtos/:id')
})

