<?php

namespace Database\Seeders;

use App\Models\Cidade;
use Illuminate\Database\Seeder;

class CidadeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $cidades = [
            ['nome' => 'Vargem Grande do Sul', 'estado_id' => 1],
            ['nome' => 'São João da Boa Vista', 'estado_id' => 1],
            ['nome' => 'Poços de Caldas', 'estado_id' => 2],
            ['nome' => 'Curitiba', 'estado_id' => 3],
        ];

        foreach( $cidades as $cidade ) {
            Cidade::create( $cidade );
        }
    }
}
