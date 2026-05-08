// ==================================================
// api/produtos.js — Funções para comunicar com a API
// Usamos o fetch() nativo do navegador (sem axios!)
// ==================================================

// URL base da sua API Laravel
// Usamos caminho relativo ("/api/produtos") em vez de URL absoluta.
// O Vite vai redirecionar automaticamente para http://localhost:8000/api/produtos
// graças ao proxy configurado no vite.config.js — sem problemas de CORS!
const URL_BASE = "/api/produtos";

// -------------------------------------------------------
// buscarTodosProdutos — faz GET /api/produtos
// Retorna uma lista com todos os produtos cadastrados
// -------------------------------------------------------
export async function buscarTodosProdutos() {
  // fetch() faz uma requisição HTTP. Sem opções = GET por padrão
  const resposta = await fetch(URL_BASE);

  // Se a API retornou erro (ex: 500), lançamos uma exceção
  if (!resposta.ok) {
    throw new Error("Erro ao buscar produtos");
  }

  // .json() lê o corpo da resposta e converte para objeto JS
  return resposta.json();
}

// -------------------------------------------------------
// criarProduto — faz POST /api/produtos
// Envia os dados de um novo produto para ser salvo
// -------------------------------------------------------
export async function criarProduto(dadosProduto) {
  const resposta = await fetch(URL_BASE, {
    method: "POST", // Método HTTP POST para criar
    headers: {
      "Content-Type": "application/json", // Diz para a API que estamos enviando JSON
      Accept: "application/json",
    },
    // JSON.stringify() converte o objeto JS para texto JSON
    body: JSON.stringify(dadosProduto),
  });

  if (!resposta.ok) {
    throw new Error("Erro ao criar produto");
  }

  return resposta.json();
}

// -------------------------------------------------------
// atualizarProduto — faz PUT /api/produtos/:id
// Envia os dados atualizados de um produto existente
// -------------------------------------------------------
export async function atualizarProduto(id, dadosProduto) {
  const resposta = await fetch(`${URL_BASE}/${id}`, {
    method: "PUT", // PUT substitui todos os campos do produto
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(dadosProduto),
  });

  if (!resposta.ok) {
    throw new Error("Erro ao atualizar produto");
  }

  return resposta.json();
}

// -------------------------------------------------------
// deletarProduto — faz DELETE /api/produtos/:id
// Remove o produto com o ID informado
// -------------------------------------------------------
export async function deletarProduto(id) {
  const resposta = await fetch(`${URL_BASE}/${id}`, {
    method: "DELETE", // DELETE remove o recurso
    headers: {
      Accept: "application/json",
    },
  });

  if (!resposta.ok) {
    throw new Error("Erro ao deletar produto");
  }

  // DELETE geralmente retorna 204 (sem conteúdo), então checamos antes do .json()
  const texto = await resposta.text();
  return texto ? JSON.parse(texto) : {};
}
