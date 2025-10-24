CREATE DATABASE desafio;
USE desafio;

CREATE TABLE produtos (
	id INT AUTO_INCREMENT PRIMARY KEY, 
    nome_produto varchar(100) NOT NULL,
    preco_produto decimal(10, 2) NOT NULL,
    categoria_produto varchar(50) NOT NULL
);