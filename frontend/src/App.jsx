// ==================================================
// App.jsx — Componente principal da aplicação
// Aqui fica toda a lógica de estado e chamadas à API
// Os componentes filhos apenas exibem / recebem funções
// ==================================================

import { useState, useEffect } from "react";
import FormularioProduto from "./components/FormularioProduto";
import ListaProdutos from "./components/ListaProdutos";
import {
  buscarTodosProdutos,
  criarProduto,
  atualizarProduto,
  deletarProduto,
} from "./api/produtos";
import "./App.css";

export default function App() {
  // ---- ESTADOS DA APLICAÇÃO ----

  // Lista de produtos vinda da API
  const [produtos, setProdutos] = useState([]);

  // Produto que está sendo editado no momento (null = nenhum)
  const [produtoEditando, setProdutoEditando] = useState(null);

  // Mensagem de feedback para o usuário (sucesso ou erro)
  const [mensagem, setMensagem] = useState(null);

  // Indica se estamos carregando dados (mostra loading)
  const [carregando, setCarregando] = useState(true);

  // ---- BUSCAR PRODUTOS AO INICIAR ----

  // useEffect com array vazio [] roda UMA VEZ quando o componente monta
  // É equivalente ao "componentDidMount" das classes React
  useEffect(() => {
    carregarProdutos();
  }, []);

  // ---- FUNÇÕES ASSÍNCRONAS ----

  // Busca todos os produtos da API e salva no estado
  async function carregarProdutos() {
    try {
      setCarregando(true);
      const dados = await buscarTodosProdutos(); // chama nossa função de API
      setProdutos(dados);                         // atualiza o estado
    } catch (erro) {
      mostrarMensagem("❌ Erro ao carregar produtos: " + erro.message, "erro");
    } finally {
      setCarregando(false); // para o loading, com ou sem erro
    }
  }

  // Salva um produto: decide se cria ou atualiza dependendo de produtoEditando
  async function salvarProduto(dadosProduto) {
    try {
      if (produtoEditando) {
        // Se há produto sendo editado, atualiza (PUT)
        await atualizarProduto(produtoEditando.id, dadosProduto);
        mostrarMensagem("✅ Produto atualizado com sucesso!", "sucesso");
      } else {
        // Caso contrário, cria um novo (POST)
        await criarProduto(dadosProduto);
        mostrarMensagem("✅ Produto cadastrado com sucesso!", "sucesso");
      }

      setProdutoEditando(null); // limpa o produto sendo editado
      carregarProdutos();       // recarrega a lista atualizada
    } catch (erro) {
      mostrarMensagem("❌ Erro ao salvar produto: " + erro.message, "erro");
    }
  }

  // Deleta um produto pelo ID após confirmação do usuário
  async function handleDeletar(id) {
    // window.confirm exibe uma caixa de diálogo de confirmação nativa
    const confirmado = window.confirm("Tem certeza que deseja deletar este produto?");
    if (!confirmado) return; // se cancelar, não faz nada

    try {
      await deletarProduto(id);
      mostrarMensagem("✅ Produto deletado com sucesso!", "sucesso");
      carregarProdutos(); // atualiza a lista
    } catch (erro) {
      mostrarMensagem("❌ Erro ao deletar produto: " + erro.message, "erro");
    }
  }

  // Define qual produto está sendo editado (preenche o formulário)
  function handleEditar(produto) {
    setProdutoEditando(produto);
    // Rola a página para o topo onde fica o formulário
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Cancela a edição e limpa o formulário
  function handleCancelar() {
    setProdutoEditando(null);
  }

  // Exibe uma mensagem temporária de feedback por 3 segundos
  function mostrarMensagem(texto, tipo) {
    setMensagem({ texto, tipo });
    setTimeout(() => setMensagem(null), 3000); // some após 3s
  }

  // ---- RENDERIZAÇÃO (JSX) ----
  return (
    <div className="app">
      {/* Cabeçalho */}
      <header className="cabecalho">
        <h1>🛒 Gerenciador de Produtos</h1>
        <p>CRUD completo com React + Fetch + API Laravel</p>
      </header>

      <main className="conteudo">
        {/* Mensagem de feedback (sucesso/erro) — só aparece se existir */}
        {mensagem && (
          <div className={`mensagem mensagem-${mensagem.tipo}`}>
            {mensagem.texto}
          </div>
        )}

        {/* Formulário de criação/edição */}
        <FormularioProduto
          onSalvar={salvarProduto}
          produtoEditando={produtoEditando}
          onCancelar={handleCancelar}
        />

        {/* Seção da lista de produtos */}
        <section className="secao-lista">
          <h2>📋 Produtos Cadastrados ({produtos.length})</h2>

          {/* Mostra loading enquanto carrega */}
          {carregando ? (
            <p className="carregando">⏳ Carregando...</p>
          ) : (
            <ListaProdutos
              produtos={produtos}
              onEditar={handleEditar}
              onDeletar={handleDeletar}
            />
          )}
        </section>
      </main>
    </div>
  );
}
