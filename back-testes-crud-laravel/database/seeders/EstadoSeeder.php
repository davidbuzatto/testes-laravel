<?php

namespace Database\Seeders;

use App\Models\Estado;
use Illuminate\Database\Seeder;

class EstadoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $estados = [
            ['nome' => 'São Paulo', 'sigla' => 'SP'],
            ['nome' => 'Minas Gerais', 'sigla' => 'MG'],
            ['nome' => 'Paraná', 'sigla' => 'PR'],
        ];

        foreach( $estados as $estado ) {
            Estado::create( $estado );
        }
    }
}
