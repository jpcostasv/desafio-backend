const mysql = require('mysql2/promise')

const connection = mysql.createPool({
    host: 'localhost',
    user: 'SEU_USUARIO',
    password: 'SUA SENHA',
    database: 'desafio'
})

module.exports = connection