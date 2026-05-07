<?php

namespace App\Http\Controllers;

use App\Models\Produto;
use Illuminate\Http\Request;
use Exception;

class ProdutoController extends Controller
{
    public function index()
    {
       try{
        $produto = Produto::all();
        return response()->json($produto, 200);
       }
       catch(Exception $e){
           return response()->json([
            'message' => 'Erro ao Buscar Produtos',
            'error'=> $e->getMessage()
           ],500);
       }
    
    }

    
    public function store(Request $request)
    {
         try{
        $request->validate([
            'nome' => 'required|string|max:255',
            'preco' => 'required|numeric',
            'estoque' => 'required|integer'
        ]);
        $produto = Produto::create($request->all());
        return response()->json([
            'message' => 'Produto criado com sucesso',
            'data' => $produto
        ],201);
       }
       catch(Exception $e){
           return response()->json([
            'message' => 'Erro ao Criar Produtos',
            'error'=> $e->getMessage()
           ],500);
       }
    }

   
    public function show(string $id)
    {
        try{
        $produto = Produto::find($id);

        if(!$produto){
            return response()->json([
                'message' => 'Produto não encontrado'
            ],404);
          }

        return response()->json([
            'message' => 'Produto Buscar com sucesso',
            'data' => $produto
        ],200);
       }

       catch(Exception $e){
           return response()->json([
            'message' => 'Erro ao Buscar Produtos',
            'error'=> $e->getMessage()
           ],500);
       }
        }

   
    public function update(Request $request, string $id)
    {
       try{
        $request->validate([
           'nome' => 'required|string|max:255',
            'preco' => 'required|numeric',
            'estoque' => 'required|integer'
        ]);
       $produto = Produto::find($id);
        if(!$produto){
            return response()->json([
                'message' => 'Produto não encontrado',
            ],404);
        }
        $produto->update($request->all());
        return response()->json([
            'message' => 'Produto atualizado com sucesso',
            'data' => $produto
        ],200);
       }
       catch(Exception $e){
           return response()->json([
            'message' => 'Erro ao atualizar Produto',
            'error'=> $e->getMessage()
           ],500);
       }
    }


    public function destroy(string $id)
    {
        try{
            $produto = Produto::find($id);
            if(!$produto){
                return response()->json([
                    'message' => 'Produto nao encontrado'
                ]);
            }
            $produto->delete();
            return response()->json([
                'message' => 'Produto deletado com sucesso',
                'data' => $produto
            ],200);
        }
         catch(Exception $e){
           return response()->json([
            'message' => 'Erro ao Buscar Produtos',
            'error'=> $e->getMessage()
           ],500);
       }
    }
}
