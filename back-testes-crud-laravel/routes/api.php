<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CidadeController;
use App\Http\Controllers\ClienteController;
use App\Http\Controllers\EstadoController;

// Rotas públicas de autenticação
Route::post('register', [AuthController::class, 'register']);
Route::post('login', [AuthController::class, 'login']);

// Rotas protegidas por JWT
Route::middleware('jwt.auth')->group(function () {

    // auth
    Route::get('me', [AuthController::class, 'me']);
    Route::post('logout', [AuthController::class, 'logout']);

    // CRUDs
    Route::apiResource( 'estados', EstadoController::class );
    Route::apiResource( 'cidades', CidadeController::class );
    Route::apiResource( 'clientes', ClienteController::class );
    
});
