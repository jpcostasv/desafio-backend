# DESAFIO ASCII - API de Controle de Produtos

Uma API REST para gerenciar produtos de um sistema de controle de vendas, desenvolvida em Node.js com arquitetura em camadas. O sistema permite criar, editar, deletar e consultar produtos.

## Tecnologias utilizadas
- Node.js
- Express
- MySQL
- JavaScript

## Pré-requisitos
- Node.js instalado;
- MySQL instalado;


## Como Usar
- Primeira vez: npm install
1. Edite 'src/config/database.js' com as suas credenciais do MySQL;
2. Execute "node main.js"

- Usando a API:
3. Deixe o terminal aberto (servidor rodando)
4. Abra outro terminal ou use Thunder Client - utilizado durante o desenvolvimento
5. Entre na pasta do projeto salvo e teste os endpoints disponíveis;
ex: (em outro terminal) *Listar produtos*
"curl http://localhost:3000/api/produtos"
6. Para sair: Ctrl + C no terminal do servidor

## Exemplo de criação de produto (POST): 
{
  "nome_produto": "Notebook",
  "preco_produto": 2500.00,
  "categoria_produto": "Eletrônicos"
}

## Desenvolvedor 
João Pedro Costa da Silva - joaopedro.silva@ufu.br