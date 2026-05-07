# 🚀 Projeto CRUD API - Laravel (Produtos)

Este projeto consiste em uma API REST desenvolvida em Laravel para o gerenciamento completo de produtos. A estrutura foi construída utilizando as melhores práticas de arquitetura MVC do framework.

## 📌 Funcionalidades Principais

- **Listar:** Exibição de todos os produtos cadastrados.
- **Criar:** Cadastro de novos itens com validação de campos.
- **Visualizar:** Consulta detalhada de um produto específico.
- **Atualizar:** Edição de dados via método HTTP PUT.
- **Deletar:** Remoção definitiva de registros.

## 🛠️ Arquitetura e Comandos Artisan

Para a construção deste projeto, utilizamos os seguintes componentes do ecossistema Laravel:

### 1. Models & Migrations
O coração da base de dados. O Model representa a tabela e a Migration define a estrutura.
- **Comando utilizado:** `php artisan make:model Produto -m`
- **O que foi feito:** Criamos a tabela `produtos` com campos como `nome`, `preco` e `quantidade`.

### 2. Controllers
Responsáveis pela lógica de negócio e por intermediar as requisições.
- **Comando utilizado:** `php artisan make:controller ProdutoController --api`
- **O que foi feito:** Implementamos os métodos `index`, `store`, `show`, `update` e `destroy`.

### 3. Roteamento (Routes)
Definição de como a API responde aos chamados externos no arquivo `routes/api.php`.
- **O que foi feito:** Configuração de rotas tipo `Route::apiResource` ou rotas manuais para garantir que o método `PUT` exija o parâmetro `{id}`.

### 4. Database Seeding (Opcional)
- **Comando utilizado:** `php artisan db:seed`
- **O que foi feito:** Povoamento inicial do banco para testes rápidos.

## 📡 Documentação da API (Endpoints)

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| **GET** | `/api/produtos` | Retorna todos os produtos |
| **POST** | `/api/produtos` | Cadastra um novo produto |
| **GET** | `/api/produtos/{id}` | Detalhes de um produto |
| **PUT** | `/api/produtos/{id}` | Atualiza um produto (Necessário ID) |
| **DELETE** | `/api/produtos/{id}` | Remove um produto |

## ⚙️ Configurações de Instalação

1. **Dependências:** `composer install`
2. **Ambiente:** `cp .env.example .env` (Configure seu banco aqui)
3. **Chave:** `php artisan key:generate`
4. **Banco:** `php artisan migrate`
5. **Servidor:** `php artisan serve`

## 🛡️ Segurança e Estabilidade

- **Totalmente Seguro:** O código foi estruturado para evitar SQL Injection através do Eloquent ORM.
- **Tratamento de Erros:** Implementado para capturar `MethodNotAllowedHttpException` (quando o método errado é usado no Postman) e `ModelNotFoundException` (quando o ID não existe).

---
*Desenvolvido como parte do treinamento*