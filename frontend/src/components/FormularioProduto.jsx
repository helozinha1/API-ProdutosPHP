// ==================================================
// FormularioProduto.jsx
// Componente de formulário para criar ou editar produto
// Recebe props do componente pai (App)
// ==================================================

import { useState, useEffect } from "react";

// Props recebidas:
//   onSalvar       → função chamada ao submeter o formulário
//   produtoEditando → objeto do produto que está sendo editado (ou null)
//   onCancelar     → função chamada ao clicar em Cancelar
export default function FormularioProduto({ onSalvar, produtoEditando, onCancelar }) {

  // Estado local do formulário — cada campo é um estado separado
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [estoque, setEstoque] = useState("");

  // useEffect roda toda vez que "produtoEditando" mudar
  // Se estamos editando, preenche o formulário com os dados do produto
  useEffect(() => {
    if (produtoEditando) {
      setNome(produtoEditando.nome);
      setPreco(produtoEditando.preco);
      setEstoque(produtoEditando.estoque);
    } else {
      // Se não há produto sendo editado, limpa o formulário
      setNome("");
      setPreco("");
      setEstoque("");
    }
  }, [produtoEditando]); // dependência: roda quando produtoEditando mudar

  // Função chamada ao submeter o formulário (clicar em Salvar)
  function handleSubmit(evento) {
    // Previne o comportamento padrão do form (recarregar a página)
    evento.preventDefault();

    // Monta o objeto com os dados do formulário
    const dadosProduto = {
      nome,
      preco: parseFloat(preco),    // converte string para número decimal
      estoque: parseInt(estoque),  // converte string para número inteiro
    };

    // Chama a função do pai passando os dados
    onSalvar(dadosProduto);
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <h2>{produtoEditando ? "✏️ Editar Produto" : "➕ Novo Produto"}</h2>

      {/* Campo: Nome do produto */}
      <div className="campo">
        <label htmlFor="nome">Nome</label>
        <input
          id="nome"
          type="text"
          placeholder="Ex: Camiseta Azul"
          value={nome}
          onChange={(e) => setNome(e.target.value)} // atualiza estado ao digitar
          required
        />
      </div>

      {/* Campo: Preço */}
      <div className="campo">
        <label htmlFor="preco">Preço (R$)</label>
        <input
          id="preco"
          type="number"
          step="0.01"
          min="0"
          placeholder="Ex: 49.90"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
          required
        />
      </div>

      {/* Campo: Estoque */}
      <div className="campo">
        <label htmlFor="estoque">Estoque</label>
        <input
          id="estoque"
          type="number"
          min="0"
          placeholder="Ex: 100"
          value={estoque}
          onChange={(e) => setEstoque(e.target.value)}
          required
        />
      </div>

      {/* Botões de ação */}
      <div className="botoes">
        <button type="submit" className="btn btn-salvar">
          {produtoEditando ? "Salvar Alterações" : "Cadastrar"}
        </button>

        {/* Botão cancelar aparece só quando está editando */}
        {produtoEditando && (
          <button type="button" className="btn btn-cancelar" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
