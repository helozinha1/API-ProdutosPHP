// ==================================================
// ListaProdutos.jsx
// Componente que exibe a tabela de produtos
// Recebe a lista de produtos e funções de editar/deletar
// ==================================================

// Props recebidas:
//   produtos    → array de objetos de produto vindo da API
//   onEditar    → função chamada ao clicar em Editar
//   onDeletar   → função chamada ao clicar em Deletar
export default function ListaProdutos({ produtos, onEditar, onDeletar }) {

  // Se a lista estiver vazia, mostra mensagem
  if (produtos.length === 0) {
    return (
      <div className="lista-vazia">
        <p>📦 Nenhum produto cadastrado ainda.</p>
      </div>
    );
  }

  return (
    <div className="tabela-container">
      <table className="tabela">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Preço</th>
            <th>Estoque</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {/* Percorremos o array de produtos com .map()
              Cada produto vira uma linha <tr> na tabela
              O "key" é obrigatório no React para identificar cada item da lista */}
          {produtos.map((produto) => (
            <tr key={produto.id}>
              <td>#{produto.id}</td>
              <td>{produto.nome}</td>

              {/* toLocaleString formata o número como moeda brasileira */}
              <td>
                {parseFloat(produto.preco).toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </td>

              <td>
                {/* Destaque visual: estoque baixo fica em vermelho */}
                <span className={produto.estoque <= 5 ? "estoque-baixo" : ""}>
                  {produto.estoque} un.
                </span>
              </td>

              <td className="acoes">
                {/* Botão Editar: passa o produto inteiro para o pai */}
                <button
                  className="btn btn-editar"
                  onClick={() => onEditar(produto)}
                >
                  ✏️ Editar
                </button>

                {/* Botão Deletar: passa só o ID do produto */}
                <button
                  className="btn btn-deletar"
                  onClick={() => onDeletar(produto.id)}
                >
                  🗑️ Deletar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
