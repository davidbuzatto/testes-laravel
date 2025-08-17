<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Tymon\JWTAuth\Exceptions\JWTException;
use Tymon\JWTAuth\Facades\JWTAuth;

class AuthController extends Controller
{
    public function register( Request $request )
    {
        $validator = Validator::make( $request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:6',
        ]);

        if ( $validator->fails() ) {
            return response()->json( $validator->errors(), 400 );
        }

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make( $request->password ),
        ]);

        $token = JWTAuth::fromUser( $user );

        return response()->json([
            'message' => 'Usuário criado com sucesso',
            'user' => $user,
            'token' => $token
        ], 201 );

    }

    public function login( Request $request )
    {
        $credentials = $request->only('email', 'password');

        if ( !$token = JWTAuth::attempt( $credentials ) ) {
            return response()->json( ['error' => 'Credenciais inválidas'], 401 );
        }

        // Buscar o usuário autenticado através do JWT
        $user = JWTAuth::user();

        return response()->json([
            'message' => 'Login realizado com sucesso',
            'user' => $user,
            'token' => $token
        ]);
    }

    public function me()
    {
        try {
            $user = JWTAuth::parseToken()->authenticate();
            return response()->json($user);
        } catch ( JWTException $e ) {
            return response()->json(['error' => 'Token inválido'], 401);
        }
    }

    public function logout()
    {
        try {

            JWTAuth::invalidate(JWTAuth::getToken());

            //error_log( "logout" );

            return response()->json([
                'message' => 'Logout realizado com sucesso'
            ], 200 );

        } catch ( JWTException $e ) {
            return response()->json([
                'error' => 'Erro ao fazer logout'
            ], 500 );
        }
    }
}
