<?php

namespace App\Http\Controllers;

use App\Models\Estado;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class EstadoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json( Estado::with('cidades')->get() );
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make( $request->all(), [
            'nome' => 'required|string|max:255',
            'sigla' => 'required|string|size:2|unique:estados',
        ]);

        if ( $validator->fails() ) {
            return response()->json( $validator->errors(), 400 );
        }

        $estado = Estado::create( $request->all() );

        return response()->json([
            'message' => 'Estado criado com sucesso',
            'data' => $estado
        ], 201 );

    }

    /**
     * Display the specified resource.
     */
    public function show(Estado $estado)
    {
        return response()->json($estado->load('cidades'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Estado $estado)
    {
        $validator = Validator::make($request->all(), [
            'nome' => 'sometimes|required|string|max:255',
            'sigla' => 'sometimes|required|string|size:2|unique:estados,sigla,' . $estado->id,
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $estado->update($request->all());

        return response()->json([
            'message' => 'Estado atualizado com sucesso',
            'data' => $estado
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Estado $estado)
    {
        $estado->delete();
        return response()->json(['message' => 'Estado deletado com sucesso']);
    }
}
