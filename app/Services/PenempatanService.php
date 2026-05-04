<?php

namespace App\Services;

use App\Models\Instruktur;
use App\Models\PenempatanPeserta;
use App\Models\Peserta;
use App\Models\ProgramDiklat;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class PenempatanService
{
    public function paginateWithRelations(int $perPage = 10): LengthAwarePaginator
    {
        return PenempatanPeserta::with(['peserta', 'programDiklat', 'instruktur'])
            ->latest('id_penempatan')
            ->paginate($perPage);
    }

    /**
     * @return array{pesertas: Collection<int, Peserta>, programDiklats: Collection<int, ProgramDiklat>, instrukturs: Collection<int, Instruktur>}
     */
    public function getCreateFormData(): array
    {
        return [
            'pesertas' => $this->getAvailablePesertas(),
            'programDiklats' => ProgramDiklat::orderBy('nama_diklat')->get(),
            'instrukturs' => Instruktur::orderBy('nama_instruktur')->get(),
        ];
    }

    /**
     * @return array{pesertas: Collection<int, Peserta>, programDiklats: Collection<int, ProgramDiklat>, instrukturs: Collection<int, Instruktur>}
     */
    public function getEditFormData(PenempatanPeserta $penempatan): array
    {
        return [
            'pesertas' => $this->getAvailablePesertas($penempatan),
            'programDiklats' => ProgramDiklat::orderBy('nama_diklat')->get(),
            'instrukturs' => Instruktur::orderBy('nama_instruktur')->get(),
        ];
    }

    /**
     * @param array<string, mixed> $data
     */
    public function create(array $data): PenempatanPeserta
    {
        return PenempatanPeserta::create($data);
    }

    /**
     * @param array<string, mixed> $data
     */
    public function update(PenempatanPeserta $penempatan, array $data): void
    {
        $penempatan->update($data);
    }

    public function delete(PenempatanPeserta $penempatan): void
    {
        $penempatan->delete();
    }

    /**
     * @return Collection<int, Peserta>
     */
    private function getAvailablePesertas(?PenempatanPeserta $exceptPenempatan = null): Collection
    {
        $usedPesertaIdsQuery = PenempatanPeserta::query();

        if ($exceptPenempatan !== null) {
            $usedPesertaIdsQuery->where('id_penempatan', '!=', $exceptPenempatan->id_penempatan);
        }

        $usedPesertaIds = $usedPesertaIdsQuery->pluck('id_peserta');

        return Peserta::query()
            ->whereNotIn('id_peserta', $usedPesertaIds)
            ->orderBy('nama_peserta')
            ->get();
    }
}
