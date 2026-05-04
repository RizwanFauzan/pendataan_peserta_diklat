<?php

namespace Database\Seeders;

use App\Models\Instruktur;
use App\Models\PenempatanPeserta;
use App\Models\Peserta;
use App\Models\ProgramDiklat;
use Illuminate\Database\Seeder;

class PenempatanPesertaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $pesertas = Peserta::orderBy('id_peserta')->get();
        $programs = ProgramDiklat::orderBy('id_diklat')->get();
        $instrukturs = Instruktur::orderBy('id_instruktur')->get();

        if ($pesertas->isEmpty() || $programs->isEmpty() || $instrukturs->isEmpty()) {
            return;
        }

        $map = [
            [$pesertas[0]->id_peserta, $programs[0]->id_diklat, $instrukturs[0]->id_instruktur],
            [$pesertas[1]->id_peserta, $programs[0]->id_diklat, $instrukturs[0]->id_instruktur],
            [$pesertas[2]->id_peserta, $programs[1]->id_diklat, $instrukturs[1]->id_instruktur],
            [$pesertas[3]->id_peserta, $programs[2]->id_diklat, $instrukturs[1]->id_instruktur],
        ];

        foreach ($map as [$idPeserta, $idDiklat, $idInstruktur]) {
            PenempatanPeserta::updateOrCreate(
                [
                    'id_peserta' => $idPeserta,
                    'id_diklat' => $idDiklat,
                ],
                [
                    'id_instruktur' => $idInstruktur,
                ]
            );
        }
    }
}
