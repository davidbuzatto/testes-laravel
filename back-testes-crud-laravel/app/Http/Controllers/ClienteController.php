<?php

namespace App\Http\Controllers;

use App\Models\Cliente;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ClienteController extends Controller
{
    public function index()
    {
        return response()->json(Cliente::with('cidade.estado')->get());
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'nome' => 'required|string|max:255',
            'sobrenome' => 'required|string|max:255',
            'data_nascimento' => 'required|date',
            'rua' => 'required|string|max:255',
            'numero' => 'required|string|max:10',
            'bairro' => 'required|string|max:255',
            'cep' => 'required|string|size:9',
            'cidade_id' => 'required|exists:cidades,id',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $cliente = Cliente::create($request->all());

        return response()->json([
            'message' => 'Cliente criado com sucesso',
            'data' => $cliente->load('cidade.estado')
        ], 201);
    }

    public function show(Cliente $cliente)
    {
        return response()->json($cliente->load('cidade.estado'));
    }

    public function update(Request $request, Cliente $cliente)
    {
        $validator = Validator::make($request->all(), [
            'nome' => 'sometimes|required|string|max:255',
            'sobrenome' => 'sometimes|required|string|max:255',
            'data_nascimento' => 'sometimes|required|date',
            'rua' => 'sometimes|required|string|max:255',
            'numero' => 'sometimes|required|string|max:10',
            'bairro' => 'sometimes|required|string|max:255',
            'cep' => 'sometimes|required|string|size:9',
            'cidade_id' => 'sometimes|required|exists:cidades,id',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $cliente->update($request->all());

        return response()->json([
            'message' => 'Cliente atualizado com sucesso',
            'data' => $cliente->load('cidade.estado')
        ]);
    }

    public function destroy(Cliente $cliente)
    {
        $cliente->delete();
        return response()->json(['message' => 'Cliente deletado com sucesso']);
    }
}
