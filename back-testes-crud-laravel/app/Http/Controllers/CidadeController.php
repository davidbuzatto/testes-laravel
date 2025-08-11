<?php

namespace App\Http\Controllers;

use App\Models\Cidade;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CidadeController extends Controller
{
    public function index()
    {
        return response()->json(Cidade::with(['estado', 'clientes'])->get());
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'nome' => 'required|string|max:255',
            'estado_id' => 'required|exists:estados,id',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $cidade = Cidade::create($request->all());

        return response()->json([
            'message' => 'Cidade criada com sucesso',
            'data' => $cidade->load('estado')
        ], 201);
    }

    public function show(Cidade $cidade)
    {
        return response()->json($cidade->load(['estado', 'clientes']));
    }

    public function update(Request $request, Cidade $cidade)
    {
        $validator = Validator::make($request->all(), [
            'nome' => 'sometimes|required|string|max:255',
            'estado_id' => 'sometimes|required|exists:estados,id',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $cidade->update($request->all());

        return response()->json([
            'message' => 'Cidade atualizada com sucesso',
            'data' => $cidade->load('estado')
        ]);
    }

    public function destroy(Cidade $cidade)
    {
        $cidade->delete();
        return response()->json(['message' => 'Cidade deletada com sucesso']);
    }
}
