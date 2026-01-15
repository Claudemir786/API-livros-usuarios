# API de Usuários e Livros (Projeto de Estudo)

Este projeto é uma API REST desenvolvida em Node.js com o objetivo de estudo e prática de conceitos de back-end, como organização de pastas, autenticação, controle de rotas e uso de JWT.

O projeto não utiliza banco de dados real: os dados são simulados através de arrays em memória, representando usuários e livros.

## Objetivo do Projeto

* Praticar a estruturação de uma API REST

* Entender o fluxo de autenticação com JWT

* Trabalhar com middlewares

* Organizar o código seguindo boas práticas

* Simular operações de CRUD sem dependência de banco de dados

## Tecnologias Utilizadas

* Node.js

* Express

* JWT (JSON Web Token)

* JavaScript (ES6+)

* Nodemon (ambiente de desenvolvimento)

## Autenticação

* A autenticação da API é feita utilizando JWT:

* O usuário realiza login

* Um token JWT é gerado

* O token deve ser enviado no header das requisições protegidas:

* Authorization: Bearer token


* Um middleware de autenticação valida o token antes de permitir o acesso às rotas protegidas

## Estrutura de Pastas
```bash
API_2/
│
├── src/
│   ├── controller/
│   │   ├── bookController.js
│   │   └── userController.js
│   │
│   ├── Dao/
│   │   └── database.js
│   │
│   ├── middlewares/
│   │   └── auth.js
│   │
│   ├── routes/
│   │   └── routes.js
│   │
│   └── utils/
│       └── token.js
│
├── server.js
├── package.json

```


## Descrição das Pastas

**controller/**
Contém a lógica das rotas, como criação, listagem e validação de usuários e livros.

**Dao/**
Simula o banco de dados utilizando arrays em memória (usuários e livros).

**middlewares/**
Contém o middleware responsável por validar o token JWT nas rotas protegidas.

**routes/**
Centraliza todas as rotas da aplicação.

**utils/**
Funções utilitárias, como a geração e validação do token JWT.

## Banco de Dados (Simulado)

O projeto não utiliza banco de dados real.
Os dados são armazenados temporariamente em arrays, apenas para fins de aprendizado.

Exemplo:

* Array de usuários

* Array de livros


## Funcionalidades

* Cadastro e listagem de usuários

* Login com geração de token JWT

* Rotas protegidas por autenticação

* Cadastro e listagem de livros

* Organização modular do código
## Observações

* Projeto desenvolvido exclusivamente para fins de estudo

* Estrutura pensada para facilitar manutenção e aprendizado

* Pode ser facilmente adaptado para uso com banco de dados real futuramente

## Autor

Projeto desenvolvido para aprendizado em Node.js e APIs REST, com foco em autenticação, organização e boas práticas de código.