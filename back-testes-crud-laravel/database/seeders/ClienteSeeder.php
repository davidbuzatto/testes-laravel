<?php

namespace Database\Seeders;

use App\Models\Cliente;
use Illuminate\Database\Seeder;

class ClienteSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $clientes = [
             [
                'nome' => 'João',
                'sobrenome' => 'Silva',
                'data_nascimento' => '1990-05-15',
                'rua' => 'Rua das Flores',
                'numero' => '123',
                'bairro' => 'Centro',
                'cep' => '01234-567',
                'cidade_id' => 1,
            ],
        ];

        foreach( $clientes as $cliente ) {
            Cliente::create( $cliente );
        }
    }
}
